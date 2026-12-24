import { piano } from "../../lib/abc";
import { rollSpeed, swing16 } from "../../lib/ornaments";
import type { Tune } from "../tune";

// Measured: the late sixteenths fall about two thirds of the way through each pair.
const swing = swing16(0.68);

// One bar of the bass line: a root note, then the last two notes, on beat 4.
const bass = (n: string, beat4: string) => `${n}${n}- ${n} z/ ${n}/- ${n}/${n}${n}/ ${beat4}`;
const D = bass("D,,", "D,,C,,");
const G = bass("G,,,", "G,,,_A,,,");

// Pre-chorus figure, one bar. Counted from his two claps at 10:31, A♭7 is on the beat. `g7` is his right hand on G7, which changes a little each time.
const walkUp = (g7: string) => `z"G7"${g7} "Ab7"[_G,C_E_G]/"A7"[=G,^C=EA]z/ z4`;
const walkUpBass = `z[G,,,G,,] [_A,,,_A,,]/[=A,,,=A,,]z/ z4`;

export const alibi: Tune = {
  id: "alibi",
  title: "Alibi",
  artist: "Lawrence",
  bpm: 86,
  video: {
    youtubeId: "YiZAZcqyDss",
    credit: "Lawrence Piano Tutorial Breakfast Part One",
  },
  parts: [
    {
      id: "groove",
      title: "Bass line and chords",
      start: 585,
      end: 622,
      notes: [
        "Swing the sixteenths.",
      ],
      abc: piano(
        86,
        `${swing}${rollSpeed(0.03)}[V:RH] [P:Bass line] "Dm"z8 | "Bb"z8 |
[V:LH] ${D} | ${bass("B,,,", "B,,,A,,,")} |
[V:RH] "Gm"z8 | "A"z8 |
[V:LH] ${G} | ${bass("A,,,", "C,,^C,,")} |
[V:RH] "Dm"z8 | "Bb"z8 |
[V:LH] ${D} | B,,,B,,,- B,,, z/ B,,,/- B,,,/B,,, z/ B,,,A,,, |
[V:RH] "Gm"z8 | "A"z8 |
[V:LH] ${G} | A,,,A,,,- A,,,z z4 |
[V:RH] [P:Chords on top] "Dm7"!arpeggio![CDFA]8 | "Bbmaj9"!arpeggio![B,CDFA]8 |
[V:LH] D,,8 | !arpeggio![B,,,B,,]8 |
[V:RH] "Gm9"!arpeggio![F,B,DFA]8 | "A7"!arpeggio![G,^CEA]8 |]
[V:LH] !arpeggio![G,,,G,,]8 | !arpeggio![A,,,A,,]8 |]
`,
        "Swung 16ths",
        "Dm",
      ),
    },
    {
      id: "pre-chorus",
      title: "Pre-chorus",
      start: 661,
      end: 681,
      abc: piano(
        86,
        `${swing}[V:RH] ${walkUp("{B,}[F,=B,DF]")} | ${walkUp("{B,}[F,=B,DG]")} |
[V:LH] ${walkUpBass} | ${walkUpBass} |
[V:RH] ${walkUp("[F,=B,DG]")} | "Ebmaj7"[GBd]8 | "Dm7"[CFAc]2 z2 z4 |]
[V:LH] ${walkUpBass} | _E8 | D,2 z2 z4 |]
`,
        "Swung 16ths",
        "Dm",
      ),
    },
    {
      id: "e-flat-chord",
      title: "The E♭maj7 chord",
      start: 654,
      end: 662,
      notes: [
        "The left hand crosses over the right on the way up.",
      ],
      abc: piano(
        115,
        `%pedal
[V:RH] "Ebmaj9"z2 (5:4:5F,/G,/B,/D/_E/ (5:4:5F/G/B/d/_e/ (5:4:5f/g/b/d'/_e'/ | g'8 |]
[V:LH] (3_E,,B,,_E, z2 z4 | z8 |]
`,
        "Freely",
        "Dm",
      ),
    },
  ],
};
