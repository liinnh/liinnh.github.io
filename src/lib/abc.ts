// Helpers for writing the scores in src/data/tunes.

/** Two-stave piano score: `bars` holds the [V:RH] and [V:LH] lines.
 *  Pass "bass-8" as `bass` for a left hand that sounds an octave lower than written. */
export const piano = (bpm: number, bars: string, feel = "", key = "Bb", bass = "bass") => `X:1
M:4/4
L:1/8
Q:${feel && `"${feel}" `}1/4=${bpm}
%%MIDI beat 105 95 60 1
%%score {RH LH}
V:RH clef=treble
V:LH clef=${bass}
K:${key}
${bars}`;

/** Unprinted tempo change for the left hand. abcjs can lose the right hand's
 *  mark to rounding after a tuplet, which lets the hands drift apart. */
export const quietTempo = (bpm: number) => `[I:printtempo 0][Q:1/4=${bpm}][I:printtempo 1]`;

/** `n` repeated eighth-note chords, beamed in pairs. Accidentals show once. */
export const eighths = (chord: string, n: number) =>
  Array(n / 2)
    .fill(chord + chord)
    .join(" ")
    .replace(/[_=]/g, (sign, at) => (at < chord.length ? sign : ""));
