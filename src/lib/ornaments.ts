// Two-note tremolos, which abcjs can't notate. In the data, tremolo("G", "g")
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

/** abcjs sequenceCallback: abcjs draws tremolos and rolled chords but doesn't play them. */
export const playOrnaments = (abc: string, spots: Spot[]) => (tracks: any[][]) => {
  playTremolos(spots, tracks);
  playRolls(abc, tracks);
};

/** Spread each !arpeggio! chord from the bottom up, across both hands. */
function playRolls(abc: string, tracks: any[][]) {
  const gap = 0.02; // of a whole note, per chord tone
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
