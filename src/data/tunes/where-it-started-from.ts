import { piano } from "../../lib/abc";
import type { Tune } from "../tune";

// Home chord: A slips up to B while D stays down.
const home = "{A,}[B,D]";
const homeBass = "[G,,F,]";
// Low version: left hand an octave down, right thumb on F♯.
const homeLow = "{A,}[F,B,D]";
const lowG = "[G,,,G,,]";
const am = "[G,C]";
const bm = "[A,D]";
const bb = "[=F,A,D]";

// The walk: 1 2 3 ♭3 5. 
const walk = {
  rh: `"Gmaj7"${home}"Am7"${am} "Bm7"${bm}"Bbmaj7"${bb}- [F,A,D]"D7sus"[G,A,C]3`,
  lh: `${homeBass}A,, B,,_B,,- B,,D,3`,
};

// Bridge, right hand
const dim = "[_A,B,D]";
const amBig = "[G,A,CEG]";

export const whereItStartedFrom: Tune = {
  id: "where-it-started-from",
  title: "Where It Started From",
  artist: "Lawrence",
  bpm: 100,
  video: {
    youtubeId: "YiZAZcqyDss",
    credit: "Lawrence Piano Tutorial Breakfast Part One",
  },
  parts: [
    {
      id: "main-section",
      title: "Home chord and main section",
      start: 1106,
      end: 1181,
      notes: [
        "Play A and D together, then slip from A up to B about a tenth of a second later. Everything else stays down.",
      ],
      abc: piano(
        100,
        `[V:RH] zB (3zDE | [P:Home chord] "Gmaj7"G${home}2${home} ${home}4 | [P:Main section] ${walk.rh} |
[V:LH] z4 | z${homeBass}2${homeBass} ${homeBass}4 | ${walk.lh} |
[V:RH] "Gmaj7"${home}"Am7"${am} "Bm7"${bm}"Cmaj9"[G,B,D]- [G,B,D]4 | "Cm6"[G,A,C_E]4 [G,A,CE]4 | "Em9"[G,B,DF]4 "Dm9"[=F,A,CE]4 |
[V:LH] ${homeBass}A,, B,,C,- C,4 | C,4 C,4 | [E,,E,]4 [D,,D,]4 |
[V:RH] "E7b9"[^G,B,D=F]8- | [G,B,DF]8 | "Am7"[G,A,CE]8 |
[V:LH] [E,,E,]8- | [E,,E,]8 | A,,8 |
[V:RH] "Am7/D"[G,A,CEG]8 | [P:Back to the top] "Gmaj7"${home}"Am7"${am} "Bm7"${bm}"Bbmaj7"${bb}- [F,A,D]"D7sus"[G,A,C]2"Gmaj7"{A,}[^F,B,D] |
[V:LH] [D,,D,]8 | ${homeBass}A,, [B,,,B,,][_B,,,_B,,]- [B,,,B,,]D,,2${lowG} |
[V:RH] "Gmaj7"${homeLow}"Am7"${am} "Bm7"${bm}"Bbmaj7"${bb}- [F,A,D]"D7sus"[G,A,C]3 |]
[V:LH] ${lowG}A,,, B,,,_B,,,- B,,,D,,3 |]
`,
        "",
        "G",
      ),
    },
    {
      id: "bridge",
      title: "Bridge and horn lines",
      start: 1182,
      end: 1245,
      notes: [
        "The rhythm is approximate.",
      ],
      abc: piano(
        100,
        `[V:RH] [P:Chords, slowly]"Abdim"${dim}2 | "Am7"${amBig}4 "Bm7"[A,B,DGA]4 | "Cmaj9"[B,DGB]4 z2 [P:Horn 1]D2 | G4 G4 |
[V:LH] [_A,,,_A,,]2 | [=A,,,=A,,]4 [B,,,B,,]4 | [C,,C,]4 z4 | z8 |
[V:RH] G4 z2 [P:Horn 2]D2 | G4 A4 | B4 z2 [P:Horn 3]B,2 | C4 D4 |
[V:LH] z8 | z8 | z8 | z8 |
[V:RH] D4 z2 [P:Together][B,D]2 | [CG]4 [DGA]4 | [DGB]4 z2 [P:Over the bass]"Abdim"D2 | "Am7"[DG]4 "Bm7"[DGA]4 | "Cmaj9"[DGB]8 |
[V:LH] z8 | z8 | z6 [_A,,,_A,,]2 | [=A,,,=A,,]4 [B,,,B,,]4 | [C,,C,]8 |
[V:RH] [P:High line]z6 z(3[ad']/b/g/ | (3[ad'][ad']g [ad'](3[dg]/e/d/ (3[eg][eg]d e2 |
[V:LH] z8 | z8 |
[V:RH] [P:Chords, quick] "Abdim"(3:2:3${dim}2"Am7"${amBig}2"Bm7"[A,B,DG]2 "Cmaj9"[B,DG]4 | "Abdim"(3:2:3${dim}2"Am7"${amBig}2"Bm7"[A,B,DG]2 "Cmaj9"[B,DG]4 |]
[V:LH] (3:2:3[_A,,,_A,,]2[=A,,,=A,,]2[B,,,B,,]2 [C,,C,]4 | (3:2:3[_A,,,_A,,]2[=A,,,=A,,]2[B,,,B,,]2 [C,,C,]4 |]
`,
        "",
        "G",
      ),
    },
    {
      id: "ending",
      title: "Ending",
      start: 1294,
      end: 1305,
      abc: piano(
        103,
        `[V:RH] "Ebmaj9"!arpeggio![_B,D=FG]4 "Bbmaj9"[A,CDF]4 | "Fmaj9"[G,A,CE]6 "Gmaj7"${homeLow}2- |
[V:LH] [_E,,_E,]4 _B,,4 | [=F,,=F,]6 ${lowG}2- |
[V:RH] [F,B,D]${homeLow}3 ${homeLow}3${homeLow}- | [F,B,D]2 "G"[gg']2 z4 |]
[V:LH] ${lowG}${lowG}3 ${lowG}3${lowG}- | ${lowG}2 ${lowG}2 z4 |]
`,
        "",
        "G",
      ),
    },
  ],
};
