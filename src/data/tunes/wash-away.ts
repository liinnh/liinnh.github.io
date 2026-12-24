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
      voicings: [
        { chord: "A♭maj7", left: "A♭, high then low", right: "E♭ G A♭ C" },
        { chord: "B♭m7", left: "low B♭", right: "F A♭ D♭" },
        { chord: "Cm7", left: "low C", right: "G B♭ E♭" },
      ],
      notes: [
        "The whole verse is these two bars. Cm7 comes in early, on the “and” of 4. When he sings, B♭m7 in the second bar is on 3 and 4.",
        "The left hand is the Motown bass line, in straight eighths. He drifts between about 115 and 130, so all the scores here are at 120.",
        "The guitar plays only high A♭s. He shows them alone, so their place in the bar is a best guess.",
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
      voicings: [
        { chord: "A♭maj7", left: "A♭, low then high", right: "E♭ G A♭ C" },
        { chord: "B♭m7", left: "low B♭", right: "F A♭ D♭" },
        { chord: "Cm7", left: "C, low and high", right: "G B♭ E♭" },
        { chord: "F7", left: "F, then the F below", right: "E♭ A C E♭" },
        { chord: "Walk-up", left: "octaves: B♭ C D♭ D E♭", right: "the same in octaves" },
        { chord: "E♭7♯9", left: "low E♭ octave", right: "G D♭ F♯" },
      ],
      notes: [
        "It starts like the verse. F7, the six dominant, is the first new chord, and E♭–E in the bass leads up to it.",
        "The walk-up is the hook of the song, and the whole band plays it. The E♭7♯9 hits on the “and” of 2.",
        "In this take he doesn’t play the first right-hand chord. It’s from 3:03, where he plays the same chords slower.",
      ],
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
      voicings: [
        { chord: "B♭m7", left: "B♭ octave", right: "A♭ B♭ D♭ F A♭" },
        { chord: "A♭/C", left: "C octave", right: "A♭ C E♭ A♭" },
        { chord: "D♭add9", left: "D♭ octave", right: "A♭ D♭ E♭ F A♭" },
        { chord: "Ddim", left: "D octave", right: "D F A♭" },
        { chord: "D♭/E♭", left: "E♭ octave", right: "A♭ B♭ D♭ F A♭ (same as B♭m7)" },
        { chord: "E♭7♯9", left: "low E♭ octave", right: "G D♭ F♯" },
      ],
      notes: [
        "This is what the piano plays while the band plays the walk-up. A♭ stays on top the whole way.",
        "The voicings are from his slow version; the middle of D♭add9 is hard to see. He plays the five chords in time at 4:02. The last chord’s place is from the chorus.",
        "In E♭7♯9, F♯ (the sharp 9) rubs against G (the 3rd). The horns play that voicing too.",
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
      voicings: [
        { chord: "Walk-up", left: "octaves: B♭ C D♭ D E♭", right: "the same in octaves" },
        { chord: "E♭7♯9", left: "low E♭ octave", right: "G D♭ F♯" },
        { chord: "Walk-up, a step higher", left: "octaves: C D E♭ E F", right: "the same in octaves" },
        { chord: "F7♯9", left: "low F octave", right: "A E♭ G♯" },
        { chord: "A♭maj7", left: "not clear (A♭ would fit)", right: "E♭ G A♭ C" },
      ],
      notes: [
        "The walk-up three times: as in the chorus, a whole step higher, then back down.",
        "He stretches the time while he sings, so the score is steadier than the clip.",
        "He sometimes drops in the fifth just before the big chord: C before F7♯9 here, B♭ before E♭7♯9 at 3:30.",
      ],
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
