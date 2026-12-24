import { piano } from "../../lib/abc";
import type { Tune } from "../tune";

// Right-hand voicings
const abmaj7 = "[E,G,A,C]";
const bbm7 = "[F,A,D]";
const cm7 = "[G,B,E]";
const f7 = "[E,=A,CE]";
const f7Again = "[E,A,CE]"; // where the natural is already clear
const eb7s9 = "[G,D^F]";
const eb7s9Again = "[G,DF]";

// Verse, one bar each. C minor comes in an eighth early.
const grooveOne = {
  rh: `"Abmaj7"z2 ${abmaj7}z "Bbm7"${bbm7}${bbm7} z"Cm7"${cm7}-`,
  lh: `A,,A,,,- A,,,A,, B,,,B,,, =B,,,C,,-`,
};
const grooveTwoRh = `${cm7}z ${cm7}2 "Bbm7"${bbm7}${bbm7}- ${bbm7}z`;
const pickup = `B,,,B,,,- B,,,E,,/F,,/`;

// The hook, in octaves in both hands
const walkUp = {
  rh: `[B,B]2 [Cc]2 [Dd]2 [=D=d]2`,
  lh: `[B,,,B,,]2 [C,,C,]2 [D,,D,]2 [=D,,=D,]2`,
};

export const washAway: Tune = {
  id: "wash-away",
  title: "Wash Away",
  artist: "Lawrence",
  bpm: 120,
  video: {
    youtubeId: "YiZAZcqyDss",
    credit: "Lawrence Piano Tutorial Breakfast Part One",
  },
  parts: [
    {
      id: "verse",
      title: "Verse",
      start: 153,
      end: 179,
      notes: [
        "Where the guitar notes fall in the bar is a guess.",
      ],
      abc: piano(
        120,
        `[V:RH] z | [P:Groove] ${grooveOne.rh} | ${grooveTwoRh} |
[V:LH] E,,/F,,/ | ${grooveOne.lh} | C,,C,- C,z ${pickup} |
[V:RH] ${grooveOne.rh} | ${grooveTwoRh} |
[V:LH] ${grooveOne.lh} | C,,C,,- C,,C,, ${pickup} |
[V:RH] [P:Guitar line] A2 A2 AA z2 |]
[V:LH] z8 |]
`,
        "",
        "Ab",
      ),
    },
    {
      id: "chorus",
      title: "Chorus",
      start: 275,
      end: 287,
      abc: piano(
        120,
        `[V:RH] "Abmaj7"${abmaj7}4 "Bbm7"${bbm7}4 | "Cm7"${cm7}3${cm7}- ${cm7}${cm7} z2 |
[V:LH] A,,,2 A,,2 B,,,2 B,,,=B,,, | C,,2 C,2 C,,2 E,,=E,, |
[V:RH] "F7"${f7}3${f7Again}- ${f7Again}2 z${f7Again}- | ${f7Again}4 ${f7}2 z2 |
[V:LH] F,,2 F,,,2 F,,2 F,,,2 | F,,2 F,,,2 F,,2 z2 |
[V:RH] [P:Walk-up] ${walkUp.rh} | [Ee]2 z"Eb7#9"${eb7s9}- ${eb7s9Again}4 |]
[V:LH] ${walkUp.lh} | [E,,E,]2 z[E,,,E,,]- [E,,,E,,]4 |]
`,
        "",
        "Ab",
      ),
    },
    {
      id: "walk-up-chords",
      title: "Walk-up with chords",
      start: 223,
      end: 256,
      notes: [
        "The middle of D♭add9 is a guess.",
      ],
      abc: piano(
        120,
        `[V:RH] "Bbm7"[A,B,DFA]2 "Ab/C"[A,CEA]2 "Dbadd9"[A,DEFA]2 "Ddim"[=DFA]2 | "Db/Eb"[A,B,DFA]2 z"Eb7#9"${eb7s9}- ${eb7s9Again}4 |]
[V:LH] ${walkUp.lh} | [E,,E,]2 z[E,,,E,,]- [E,,,E,,]4 |]
`,
        "",
        "Ab",
      ),
    },
    {
      id: "tag",
      title: "Tag",
      start: 303,
      end: 316,
      abc: piano(
        120,
        `[V:RH] ${walkUp.rh} | [Ee]2 z"Eb7#9"${eb7s9}- ${eb7s9Again}2 z2 |
[V:LH] ${walkUp.lh} | [E,,E,]2 z[E,,,E,,]- [E,,,E,,]2 [B,,,B,,][=B,,,=B,,] |
[V:RH] [P:Up a step] [Cc]2 [=D=d]2 [Ee]2 [=E=e]2 | [Ff]2 z"F7#9"[=A,E^G]- [A,EG]4 |
[V:LH] [C,,C,]2 [=D,,=D,]2 [E,,E,]2 [=E,,=E,]2 | [F,,F,]2 C,,[F,,,F,,]- [F,,,F,,]4 |
[V:RH] [P:Back down] ${walkUp.rh} | [Ee]2 z"Eb7#9"${eb7s9}- ${eb7s9Again}4 | "Abmaj7"${abmaj7}2 z2 z4 |]
[V:LH] ${walkUp.lh} | [E,,E,]2 z[E,,,E,,]- [E,,,E,,]4 | z8 |]
`,
        "",
        "Ab",
      ),
    },
  ],
};
