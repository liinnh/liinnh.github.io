// Tunes on /practice/comping. The ABC score drives both the sheet music and the
// player, so fixing a note here fixes it in both places.
export interface Tune {
  id: string;
  title: string;
  artist: string;
  section: string;
  bpm: number;
  video: { youtubeId: string; start: number; end: number; credit: string };
  voicings: { chord: string; left: string; right: string }[];
  notes: string[];
  abc: string;
}

const chorusCm = `"Cm7"[Bd]2 [Bd]2 [Bd]2 [Bd]2`;
const chorusFsus = `"Fsus"[Bd]2 [Bd]2 [Bc]2 [Bc]2`;
const rockCm = `[EG][EG] [EG][EG] [EG][EG] [EG][EG]`;

export const tunes: Tune[] = [
  {
    id: "probably-up",
    title: "Probably Up",
    artist: "Lawrence",
    section: "Chorus",
    bpm: 95,
    video: {
      youtubeId: "SeWL7tO2AJA",
      start: 203,
      end: 219,
      credit: "Lawrence Piano Tutorial Living Room Part One",
    },
    voicings: [
      { chord: "Cm7", left: "C octave", right: "E♭ G B♭ D" },
      { chord: "Fsus", left: "F", right: "E♭ G B♭ D, then D drops to C" },
      { chord: "B♭maj9", left: "low B♭", right: "F A C D" },
      { chord: "G7♭9", left: "low G", right: "F A♭ B D (F diminished)" },
    ],
    notes: [
      "The bottom of each right-hand chord repeats softly on the off-beats while the top rings.",
      "The left hand walks up from B into C. The B before beat 1 sits somewhere between “4 e” and “4 and”.",
    ],
    abc: `X:1
M:4/4
L:1/8
Q:1/4=95
%%MIDI beat 105 95 60 1
%%score {(RU RL) LH}
V:RU clef=treble stem=up
V:RL clef=treble stem=down
V:LH clef=bass
K:Bb
[V:RU] z | ${chorusCm} | ${chorusFsus} |
[V:RL] x | ${rockCm} | ${rockCm} |
[V:LH] [=B,,,=B,,] | [C,,C,]2 z2 z2 z/[=B,,,=B,,]/[C,,C,] | F,,2 z2 z2 z F,, |
[V:RU] "Bbmaj9"[Acd]2 [Acd]2 [Acd]2 [Acd]2 | "G7b9"[_A=Bd]2 [ABd]2 [ABd]2 [ABd]2 |
[V:RL] FF FF FF FF | F[F_A] F[FA] F[FA] F[FA] |
[V:LH] B,,,2 z2 z4 | G,,,2 z2 z2 z [=B,,,=B,,] |
[V:RU] ${chorusCm} | ${chorusFsus} | "Bb"z8 |]
[V:RL] ${rockCm} | ${rockCm} | x8 |]
[V:LH] [C,,C,]2 z2 z2 z/[=B,,,=B,,]/[C,,C,] | F,,2 z2 z2 z F,, | B,,,2 z2 z4 |]
`,
  },
];
