// Playing styles that abcjs can't notate or doesn't play.
//
// Two-note tremolos: in the data, tremolo("G", "g")
// marks one beat of rocking between two notes. On the page it is drawn as two
// notes with three short bars between them, and played as fast alternation.

type Spot = { start: number; end: number };

const TOKEN = /<<(\S+) (\S+)>>/g;
const STROKES = 8; // per beat

export const tremolo = (low: string, high: string) => `<<${low} ${high}>>`;

/** ABC to draw: each tremolo is a beamed pair. `spots` are their positions. */
export function toDisplay(source: string) {
  const spots: Spot[] = [];
  let shift = 0;
  const abc = source.replace(TOKEN, (token, low, high, at) => {
    const pair = `${low}${high}`;
    const start = at + shift;
    spots.push({ start, end: start + pair.length });
    shift += pair.length - token.length;
    return pair;
  });
  return { abc, spots };
}

/** ABC for the MIDI file: each tremolo is written out. */
export const toPlayback = (source: string) =>
  source.replace(TOKEN, (_, low, high) => `${low}//${high}//`.repeat(STROKES / 2));

// A note's own range can start earlier, at its chord symbol, so check for overlap.
const find = (spots: Spot[], note: { startChar: number; endChar: number }) =>
  spots.findIndex((s) => note.startChar < s.end && note.endChar > s.start);

/** Marks a score as swung: put it at the start of `bars`. `late` is where the
 *  second of two sixteenths falls, as a share of the pair (0.5 straight, 0.67 triplet). */
export const swing16 = (late: number) => `%swing16 ${late}\n`;

/** Sets the speed of rolled chords: put it at the start of `bars`. `gap` is the
 *  time between notes, in whole notes. Without it, rolls are quick (0.02). */
export const rollSpeed = (gap: number) => `%rollspeed ${gap}\n`;

/** abcjs sequenceCallback, for things abcjs draws but plays plainly or not at all.
 *  `pickup` is the length of an opening part-bar, in whole notes. `loadNotes` is
 *  called with any notes abcjs doesn't know it needs. */
export const playOrnaments =
  (abc: string, spots: Spot[], pickup: number, loadNotes: (notes: any[]) => void) =>
  (tracks: any[][]) => {
    playTremolos(spots, tracks);
    const added = playGlisses(abc, tracks);
    if (added.length) loadNotes(added);
    const late = abc.match(/^%swing16 ([\d.]+)/m);
    if (late) playSwing(Number(late[1]), pickup, tracks);
    playRolls(abc, tracks);
  };

/** Move the in-between sixteenths later. Triplets and shorter notes stay put. */
function playSwing(late: number, pickup: number, tracks: any[][]) {
  const pair = 1 / 8; // of a whole note
  const swing = (time: number) => {
    const at = (time - pickup) / pair;
    const whole = Math.floor(at + 0.01);
    return Math.abs(at - whole - 0.5) < 0.01 ? pickup + (whole + late) * pair : time;
  };
  for (const note of tracks.flat()) {
    note.start = swing(note.start);
    note.end = swing(note.end);
  }
}

/** Fill !glissando(! ... !glissando)! with every key between the two notes: the
 *  black keys if it starts and ends on black keys, otherwise the white ones. */
function playGlisses(abc: string, tracks: any[][]) {
  const isBlack = (pitch: number) => [1, 3, 6, 8, 10].includes(pitch % 12);
  const added: any[] = [];
  for (const track of tracks)
    for (let i = track.length - 2; i >= 0; i--) {
      const from = track[i];
      const to = track[i + 1];
      if (!abc.slice(from.startChar, from.endChar).includes("!glissando(!")) continue;
      const black = isBlack(from.pitch) && isBlack(to.pitch);
      const step = Math.sign(to.pitch - from.pitch);
      const keys = [];
      for (let p = from.pitch; step && p !== to.pitch; p += step)
        if (p === from.pitch || isBlack(p) === black) keys.push(p);
      const length = (to.start - from.start) / keys.length;
      const run = keys.map((pitch, n) => {
        const start = from.start + n * length;
        return { ...from, pitch, start, end: start + length };
      });
      if (run.length) track.splice(i, 1, ...run);
      added.push(...run);
    }
  return added;
}

/** Spread each !arpeggio! chord from the bottom up, across both hands. */
function playRolls(abc: string, tracks: any[][]) {
  const gap = Number(abc.match(/^%rollspeed ([\d.]+)/m)?.[1] ?? 0.02);
  const chords = new Map<number, any[]>();
  for (const note of tracks.flat())
    if (abc.slice(note.startChar, note.endChar).includes("!arpeggio!"))
      chords.set(note.start, [...(chords.get(note.start) ?? []), note]);
  for (const notes of chords.values())
    notes
      .sort((a, b) => a.pitch - b.pitch)
      .forEach((note, i) => (note.start += i * gap));
}

/** Swap each drawn pair for the fast alternation, in place. */
function playTremolos(spots: Spot[], tracks: any[][]) {
  for (const track of tracks) {
    const out: any[] = [];
    for (let i = 0; i < track.length; i++) {
      const low = track[i];
      const high = track[i + 1];
      const spot = find(spots, low);
      if (spot < 0 || !high || find(spots, high) !== spot) {
        out.push(low);
        continue;
      }
      const step = (high.start - low.start) / (STROKES / 2);
      for (let n = 0; n < STROKES; n++) {
        const start = low.start + n * step;
        out.push({ ...(n % 2 ? high : low), start, end: start + step, volume: low.volume });
      }
      i++;
    }
    track.splice(0, track.length, ...out);
  }
}

/** Turn the beam over each pair into three short bars that float between the stems. */
export function drawTremolos(paper: HTMLElement, tune: any, spots: Spot[]) {
  const pairs: SVGGraphicsElement[][] = spots.map(() => []);
  for (const line of tune.lines)
    for (const staff of line.staff ?? [])
      for (const el of staff.voices.flat()) {
        const spot = el.el_type === "note" ? find(spots, el) : -1;
        if (spot >= 0) pairs[spot].push(el.abselem.elemset[0]);
      }

  const beams = [...paper.querySelectorAll<SVGPathElement>(".abcjs-beam-elem")];
  for (const pair of pairs) {
    const [low, high] = pair.map((el) => el.getBBox());
    const middle = (low.y + high.y + high.height) / 2;
    const beam = beams
      .map((el) => ({ el, box: el.getBBox() }))
      .filter(({ box }) => box.x < low.x + low.width + 1 && box.x + box.width > high.x - 1)
      .sort((a, b) => Math.abs(a.box.y - middle) - Math.abs(b.box.y - middle))[0]?.el;
    if (!beam) continue;

    const [x1, y1, x2, y2, , y3] = beam.getAttribute("d")!.match(/-?[\d.]+/g)!.map(Number);
    const thick = y3 - y2;
    const slope = (y2 - y1) / (x2 - x1);
    const inset = (x2 - x1) * 0.2;
    const [left, right] = [x1 + inset, x2 - inset];
    const bars = [0, 1, 2].map((n) => {
      const top = y1 + slope * inset + (n * 1.7 + 0.8) * thick;
      const end = top + slope * (right - left);
      return `M${left} ${top}L${right} ${end}L${right} ${end + thick}L${left} ${top + thick}z`;
    });
    beam.setAttribute("d", bars.join(""));
  }
}
