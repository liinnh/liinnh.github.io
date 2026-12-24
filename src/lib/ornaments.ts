// Playing styles that abcjs can't notate or doesn't play.
//
// Two-note tremolos: in the data, tremolo("G", "g")
// marks one beat of rocking between two notes. On the page it is drawn as two
// notes with three short bars between them, and played as fast alternation.

type Spot = { start: number; end: number };

const TOKEN = /<<(\S+) (\S+)>>/g;
const STROKES = 8; // per beat
const GRACE_SECONDS = 0.09;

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

// A note's own range can start earlier, at its chord symbol, so check for overlap.
const find = (spots: Spot[], note: { startChar: number; endChar: number }) =>
  spots.findIndex((s) => note.startChar < s.end && note.endChar > s.start);

/** Marks a score as swung: put it at the start of `bars`. `late` is where the
 *  second of two sixteenths falls, as a share of the pair (0.5 straight, 0.67 triplet). */
export const swing16 = (late: number) => `%swing16 ${late}\n`;

/** Sets the speed of rolled chords: put it at the start of `bars`. `gap` is the
 *  time between notes, in whole notes. Without it, rolls are quick (0.02). */
export const rollSpeed = (gap: number) => `%rollspeed ${gap}\n`;

/** Holds the pedal for the whole score: put it at the start of `bars`. */
export const pedal = "%pedal\n";

type Note = {
  cmd: string;
  pitch: number;
  start: number; // whole notes, like duration
  duration: number;
  volume: number;
  startChar: number;
  endChar: number;
  style?: string;
};

/** Teach a tune the things abcjs draws but plays plainly or not at all. Both the
 *  player and the MIDI file get their notes from setUpAudio. */
export function addPlaying(tune: any, abc: string, spots: Spot[]) {
  const setUpAudio = tune.setUpAudio;
  tune.setUpAudio = (options: any) => {
    const sequence = setUpAudio.call(tune, options);
    const late = Number(abc.match(/^%swing16 ([\d.]+)/m)?.[1] ?? 0);
    const rollGap = Number(abc.match(/^%rollspeed ([\d.]+)/m)?.[1] ?? 0.02);
    const graceLength = (GRACE_SECONDS * sequence.tempo * tune.getBeatLength()) / 60;

    const isNote = (event: any) => event.cmd === "note";
    const tracks: Note[][] = sequence.tracks.map((t: any[]) => t.filter(isNote));
    const runs = late ? fastRuns(tracks.flat()) : new Set<number>();
    tracks.forEach((track) => {
      playTremolos(spots, track);
      playGlisses(abc, track);
      if (late) playSwing(late, tune.getPickupLength(), runs, track);
      playGraces(graceLength, track);
    });
    playRolls(abc, rollGap, tracks);
    if (/^%pedal/m.test(abc)) holdPedal(tracks.flat());

    sequence.tracks = sequence.tracks.map((t: any[], i: number) => [
      ...t.filter((event) => !isNote(event)),
      ...tracks[i].sort((a, b) => a.start - b.start),
    ]);
    return sequence;
  };
  followTempo(tune);
}

/** The moving highlight has its own clock, and abcjs gives each bar one tempo
 *  there. Where the tempo changes inside a bar, move it back to the sound. */
function followTempo(tune: any) {
  const setTiming = tune.setTiming;
  tune.setTiming = (bpm?: number, ...rest: any[]) => {
    const events: { milliseconds: number }[] = setTiming.call(tune, bpm, ...rest);
    const scale = bpm ? tune.getBpm() / bpm : 1;
    const clock = readClock(tune).map((point) => point.map((ms) => ms * scale));
    for (const event of events) {
      const next = clock.findIndex(([drawn]) => drawn >= event.milliseconds);
      const [toDrawn, toHeard] = clock.at(next)!;
      const [fromDrawn, fromHeard] = clock[next - 1] ?? [0, 0];
      const share = next < 1 ? 1 : (event.milliseconds - fromDrawn) / (toDrawn - fromDrawn);
      event.milliseconds = next < 0 ? toHeard : fromHeard + share * (toHeard - fromHeard);
    }
    if (events.length) tune.totalTime = events[events.length - 1].milliseconds / 1000;
    return events;
  };
}

/** The end of each note in the top staff, in ms: as highlighted, and as heard. */
function readClock(tune: any) {
  const clock = [[0, 0]];
  let bpm = tune.getBpm();
  let stretch = 1; // triplets
  let bar: { beats: number; bpm: number }[] = [];
  for (const el of tune.lines.flatMap((line: any) => line.staff?.[0]?.voices[0] ?? [])) {
    if (el.el_type === "tempo") bpm = tune.getBpm(el);
    if (el.el_type === "note") {
      if (el.startTriplet) stretch = el.tripletMultiplier;
      bar.push({ beats: (el.duration * stretch) / tune.getBeatLength(), bpm });
      if (el.endTriplet) stretch = 1;
    }
    if (el.el_type !== "bar") continue;
    for (const note of bar) {
      const [drawn, heard] = clock[clock.length - 1];
      clock.push([drawn + (note.beats * 60000) / bpm, heard + (note.beats * 60000) / note.bpm]);
    }
    bar = [];
  }
  return clock;
}

/** Every note rings until the last one ends. */
function holdPedal(notes: Note[]) {
  const end = Math.max(...notes.map((note) => note.start + note.duration));
  for (const note of notes) note.duration = end - note.start;
}

/** Grace notes are quick. abcjs gives them half of the note they lead into, and
 *  gets that half wrong after a tempo change, so take the time from the note. */
function playGraces(length: number, track: Note[]) {
  for (let i = 0; i < track.length; i++) {
    if (track[i].style !== "grace") continue;
    const graces = [track[i]];
    while (track[i + 1]?.style === "grace") graces.push(track[++i]);
    const chord = track[i + 1];
    if (!chord) continue;
    const start = graces[0].start;
    const each = Math.min(length, (chord.start - start) / graces.length);
    const newStart = start + each * graces.length;
    graces.forEach((grace, n) => Object.assign(grace, { start: start + n * each, duration: each }));
    for (let n = i + 1; track[n]?.startChar === chord.startChar; n++) {
      track[n].duration += track[n].start - newStart;
      track[n].start = newStart;
    }
  }
}

const tick = (time: number) => Math.round(time * 960);

/** Times inside a run of thirty-seconds, which can pass between the hands. */
function fastRuns(notes: Note[]) {
  const starts = new Set(notes.filter((n) => n.style !== "grace").map((n) => tick(n.start)));
  return new Set([...starts].filter((t) => starts.has(t - 30) && starts.has(t + 30)));
}

/** Move the in-between sixteenths later. Triplets, shorter notes and fast runs stay put. */
function playSwing(late: number, pickup: number, runs: Set<number>, track: Note[]) {
  const pair = 1 / 8;
  const swing = (time: number) => {
    if (runs.has(tick(time))) return time;
    const at = (time - pickup) / pair;
    const whole = Math.floor(at + 0.01);
    return Math.abs(at - whole - 0.5) < 0.01 ? pickup + (whole + late) * pair : time;
  };
  for (const note of track) {
    const end = swing(note.start + note.duration);
    note.start = swing(note.start);
    note.duration = end - note.start;
  }
}

/** Fill !glissando(! ... !glissando)! with every key between the two notes: the
 *  black keys if it starts and ends on black keys, otherwise the white ones. */
function playGlisses(abc: string, track: Note[]) {
  const isBlack = (pitch: number) => [1, 3, 6, 8, 10].includes(pitch % 12);
  for (let i = track.length - 2; i >= 0; i--) {
    const [from, to] = [track[i], track[i + 1]];
    if (!abc.slice(from.startChar, from.endChar).includes("!glissando(!")) continue;
    const black = isBlack(from.pitch) && isBlack(to.pitch);
    const step = Math.sign(to.pitch - from.pitch);
    const keys: number[] = [];
    for (let p = from.pitch; step && p !== to.pitch; p += step)
      if (p === from.pitch || isBlack(p) === black) keys.push(p);
    const duration = (to.start - from.start) / keys.length;
    const run = keys.map((pitch, n) => ({ ...from, pitch, start: from.start + n * duration, duration }));
    if (run.length) track.splice(i, 1, ...run);
  }
}

/** Spread each !arpeggio! chord from the bottom up, across both hands. */
function playRolls(abc: string, gap: number, tracks: Note[][]) {
  const chords = new Map<number, Note[]>();
  for (const note of tracks.flat())
    if (note.style !== "grace" && abc.slice(note.startChar, note.endChar).includes("!arpeggio!"))
      chords.set(note.start, [...(chords.get(note.start) ?? []), note]);
  for (const [start, notes] of chords) {
    notes
      .sort((a, b) => a.pitch - b.pitch)
      .forEach((note, i) => {
        note.start += i * gap;
        note.duration -= i * gap;
      });
    for (const track of tracks) delayGraces(track, start, notes.length * gap);
  }
}

/** A grace note over the other hand's roll waits for the roll, and so does its chord. */
function delayGraces(track: Note[], start: number, wait: number) {
  let i = track.findIndex((note) => note.style === "grace" && note.start === start);
  if (i < 0) return;
  for (; track[i].style === "grace"; i++) track[i].start += wait;
  const { startChar } = track[i];
  for (; track[i]?.startChar === startChar; i++) {
    track[i].start += wait;
    track[i].duration -= wait;
  }
}

/** Swap each drawn pair for the fast alternation. */
function playTremolos(spots: Spot[], track: Note[]) {
  for (let i = track.length - 2; i >= 0; i--) {
    const [low, high] = [track[i], track[i + 1]];
    const spot = find(spots, low);
    if (spot < 0 || find(spots, high) !== spot) continue;
    const duration = (high.start - low.start) / (STROKES / 2);
    const strokes = Array.from({ length: STROKES }, (_, n) => ({
      ...(n % 2 ? high : low),
      start: low.start + n * duration,
      duration,
      volume: low.volume,
    }));
    track.splice(i, 2, ...strokes);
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
