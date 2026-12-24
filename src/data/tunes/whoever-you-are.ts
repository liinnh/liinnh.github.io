import { piano } from "../../lib/abc";
import type { Tune } from "../tune";

// Chorus, one bar each. The second chord of the bar comes a sixteenth before beat 3.
const chorusOne = {
  rh: `"Eb"{F}[EGB]3/2B/- B/B"Bbadd9/D"[CFB]/- [CFB]2- [CFB]/BG/`,
  lh: `E,3/2B,/- B,/B,D,/- D,2- D,3/2G,/`,
};
const chorusTwo = {
  rh: `"Cm7"[EGB]2- [EGB]/G"Ebmaj7/Bb"[DEGB]/- [DEGB]3/2[EB]/- [EB]2`,
  lh: `C,3/2B,/- B,3/2B,,/- B,,2- B,,3/2B,,/`,
};
const turnaround = {
  rh: `"Cm7"[EGB]2- [EGB]/"Bm7"[D^F=A]"Bbm7"[_D=F_A]/- [DFA]3/2"Eb7"[DGc]/- [DGc]/B3/2`,
  lh: `C,3/2B,/- B,/[=B,,=A,][_B,,_A,]/- [B,,A,]3/2[E,G,B,]/- [E,G,B,]2`,
};
const chorusThree = {
  rh: `"Ab"[CE]2- [CE]/E"Ebmaj7/G"[G,B,DE]/- [G,B,DE]3/2E/- E2`,
  lh: `A,,E,/A,/- A,E,/G,,/- G,,/E,3/2- E,/G,E,/`,
};
const chorusFour = {
  rh: `"Ab"[A,CE]2- [A,CE]/A,"Bbsus"[A,CEG]/- [A,CEG]3/2[A,CF]/- [A,CF]2`,
  lh: `A,,3/2E,/- E,3/2B,,/- B,,2- B,,/B,,B,,/`,
};
// Bar 7 is bar 3 with a different chord over G.
const chorusSevenRh = `"Ab"[CE]2- [CE]/E"Ebadd9/G"[F,B,E]/- [F,B,E]3/2E/- E2`;
const chorusStart = (label: string) => `[V:RH] ${label}${chorusOne.rh} | ${chorusTwo.rh} |
[V:LH] ${chorusOne.lh} | ${chorusTwo.lh} |
[V:RH] ${chorusThree.rh} | ${chorusFour.rh} |
[V:LH] ${chorusThree.lh} | ${chorusFour.lh} |`;
const chorusEnd = `[V:RH] ${chorusOne.rh} | ${turnaround.rh} |
[V:LH] ${chorusOne.lh} | ${turnaround.lh} |
[V:RH] ${chorusSevenRh} | ${chorusFour.rh} |]
[V:LH] ${chorusThree.lh} | ${chorusFour.lh} |]`;
// Last chorus, bars 5 to 8: the bass as he plays it, and only the right-hand notes that can be read.
const lastChorusEnd = `[V:RH] "Eb"z3z/"Bb/D"z/ z4 | "Cm7"[EGB]2- [EGB]/"Bm7"z"Bbm7"z/ z3/2"Eb7"z/ z2 |
[V:LH] [E,G,B,]3- [E,G,B,]/D,/- D,4 | C,3/2B,/- B,/[=B,,=A,][_B,,_A,]/- [B,,A,]3/2[E,B,]/- [E,B,]2 |
[V:RH] "Ab"z3/2g/- g3/2"Eb/G"f/- f3 d | "Ab"z3z/"Bbsus"z/ z4 |]
[V:LH] [A,,A,]3- [A,,A,]/G,,/- G,,3 G, | [A,,A,]3- [A,,A,]/B,,/- B,,4 |]`;

const verseRh = `"Eb"{F}[EGB]4 "Bbadd9/D"[CFB]4 | "Cm7"[EGB]4 "Ebmaj7/Bb"[DEGB]4 |`;
const verseLh = `[E,B,]4 D,4 | [C,B,]4 B,,4 |`;

export const whoeverYouAre: Tune = {
  id: "whoever-you-are",
  title: "Whoever You Are",
  artist: "Lawrence",
  bpm: 87,
  video: {
    youtubeId: "isPraSi1A3A",
    credit: "Lawrence Piano Tutorial Living Room Part Two",
  },
  parts: [
    {
      id: "verse",
      title: "Verse and pre-chorus",
      start: 2021,
      end: 2080,
      abc: piano(
        87,
        `[V:RH] [P:Verse] ${verseRh}
[V:LH] ${verseLh}
[V:RH] "Ab"[A,CE]4 "Ebadd9/G"[F,B,E]4 | "Ab"[A,CE]4 "Bb7sus"[A,CE]2 "Bb9"[A,CDF]2 |
[V:LH] A,,4 G,,4 | A,,4 B,,4 |
[V:RH] "Eb"{F}[EGB]4 "Bbadd9/D"[CFB]4 | "Cm7"[EGB]4 "Ebmaj7/Bb"[DEGB]3 c/B/ |
[V:LH] ${verseLh}
[V:RH] "Ab"[A,CE]4 "Eb/G"[G,B,E]4 | "Ab"[A,CE]4 "Bb7sus"[A,CEF]2 "Edim7"[G,B,_D=E]2 |
[V:LH] A,,4 G,,4 | A,,4 B,,2 =E,2 |
[V:RH] [P:Pre-chorus] "Fm7"[A,CE]8 | "Ebadd9/G"[F,B,E]8 | "Abadd9"[A,B,CE]8 | "Bb7sus"[A,CE]8 | "Eb"{F}[EGB]8 |]
[V:LH] F,,8 | G,,8 | A,,8 | B,,8 | E,8 |]
`,
        "",
        "Eb",
      ),
    },
    {
      id: "chorus",
      title: "Chorus",
      start: 2104,
      end: 2127,
      notes: [
        "The small notes between chords can change every time. Keep the bass notes and the pushed chords the same.",
      ],
      abc: piano(87, `${chorusStart("")}\n${chorusEnd}\n`, "", "Eb"),
    },
    {
      id: "solo-chords",
      title: "Solo section, chords",
      start: 2403,
      end: 2428,
      notes: [
        "The left-hand rhythm is approximate.",
      ],
      abc: piano(
        87,
        `[V:RH] z/B,/C/D/ E/F/_G/A/ | "Dbsus"[_CE_GB]2- [CEGB]3/2[CEGA]/- [CEGA]4 |
[V:LH] z4 | _D,,3/2_D,/- D,3/2D,,/- D,,3/2D,/- D,/D,,D,/ |
[V:RH] {A}[_CE_GB]2- [CEGB]/B[CEGA]/- [CEGA]3/2[CEGA]/- [CEGA]/[CEGA]3/2 | "Gbsus"[_FA_ce]2- [FAce]3/2[FAc_d]/- [FAcd]4 |
[V:LH] _D,,3/2_D,/- D,3/2D,,/- D,,3/2D,/- D,=E,,/F,,/ | _G,,3/2G,,/- G,,3/2[_G,,,G,,]/- [G,,,G,,]3/2G,,/- G,,G,, |
[V:RH] [_FA_ce]2- [FAce]/e[FAc_d]/- [FAcd]3/2[FAce]/- [FAce]/[FAcd]3/2 | "Cbmaj9"!arpeggio![_DE_GB]2- [DEGB]3/2[DEGA]/- [DEGA]4 |
[V:LH] [_G,,,_G,,]3/2G,,/- G,,3/2[G,,,G,,]/- [G,,,G,,]3/2_D,/- D,3/2G,,/ | _C,,3/2_C,/- C,2- C,3/2C,/- C,2 |
[V:RH] [_DE_GB]2- [DEGB]/_c[DEGA]/- [DEGA]3/2[DEGB]/- [DEGB]/[DEGA]3/2 | "Eb/Bb"[B,EG]2- [B,EG]/[B,EG]"Fm/Bb"[A,CF]/- [A,CF]2- [A,CF]/[A,CF]3/2 |
[V:LH] [_C,,_C,]4- [C,,C,]2- [C,,C,]/C,F,,/ | [B,,,B,,]3/2[B,,,B,,]/- [B,,,B,,]3/2[B,,,B,,]/- [B,,,B,,]2- [B,,,B,,]3/2F,,/ |
[V:RH] "Eb/Bb"[B,EG]3/2"Fm/Bb"[CFA]/- [CFA]3/2"Eb/Bb"[B,EGB]/- [B,EGB]3/2"Edim7"[_D=EGB]/- [DEGB]2 | "Fm7"[A,CEA]8 |]
[V:LH] [B,,,B,,]3/2[B,,,B,,]/- [B,,,B,,]3/2[B,,,B,,]/- [B,,,B,,]3/2=E,,/- E,,2 | F,,8 |]
`,
        "",
        "Eb",
      ),
    },
    {
      id: "solo-melody",
      title: "Solo section, melody",
      start: 2482,
      end: 2510,
      notes: [
        "The rhythm of the last two bars is approximate.",
      ],
      abc: piano(
        87,
        `[V:RH] z/B,/C/D/ E/F/_G/A/ | "Dbsus"{=A}B3- B/_A/- A4 | {=A}B3/2B/ B_d/_A/- A4 |
[V:LH] z4 | [_D,,_D,]8 | [_D,,_D,]6 =E,,F,, |
[V:RH] "Gbsus"{=d}e3/2_d/- d2- d4 | e_d {=d}e{=A}B/_A/ _G/A/E/G/- G/AG/ |
[V:LH] [_G,,,_G,,]8 | [_G,,,_G,,]8 |
[V:RH] "Cbmaj9"{=A}B2 _c/B/_A- A4 | (5:4:5_G/E/_D/_C/B,/ CE/G/ =A/B/_d/B/ _c/B/_A/G/ |
[V:LH] [_C,,_C,]8 | [_C,,_C,]8 |
[V:RH] "Eb/Bb"=GA/B/ {_G}=GE/B,/- B,2 {=E}F/_E/z | "Fm/Bb"A{_G}=G "Eb/Bb"{=B}c/_Bc/- c/e/f/"Edim7"[B_d=eg]/- [Bdeg]2 |]
[V:LH] [B,,,B,,]8 | [B,,,B,,]4- [B,,,B,,]3/2=E,,/- E,,2 |]
`,
        "",
        "Eb",
      ),
    },
    {
      id: "bridge",
      title: "Bridge and last chorus",
      start: 2570,
      end: 2618,
      notes: [
        "In the last four bars some notes couldn’t be read, so a rest doesn’t mean silence. For full chords, use the chorus.",
      ],
      abc: piano(
        87,
        `[V:RH] [P:Bridge] "Fm7"[A,CEA]8 | "Ebadd9/G"[F,B,E]4- [F,B,E]2- [F,B,E]/[F,B,E]3/2 |
[V:LH] F,,4- F,,3C, | G,,4- G,,3/2G,,,/- G,,,3/2E,,/ |
[V:RH] "Abadd9"[A,B,CE]4- [A,B,CE]3/2[A,B,CE]/- [A,B,CE]/[A,B,CE]3/2 | "Cm7"[G,B,E]2 "Bb/D"[F,B,DF]2 "Eb"[G,B,E]2 "Edim7"[G,B,_D=E]2 |
[V:LH] A,,,4- A,,,3/2A,,/- A,,A,,/C,/ | [C,,C,]2 [D,,D,]2 [E,,E,]2 =E,,2 |
[V:RH] "Fm7"[A,CE]4- [A,CE]/[A,CE]3/2- [A,CE]2 | "Gm7b5"[F,B,_DF]4 "C7b9"[B,D=EG]4 |
[V:LH] F,,3- F,,/C,/- C,3F,, | G,,3 B,,/=B,,/ C,3 E,,/=E,,/ |
[V:RH] "F9"[G,=A,CEG]4 !arpeggio![=Aceg]4 | "Bb7sus"[A,B,CE]4 "Bb7"[A,CDF]2 C/D/E/G/ |
[V:LH] F,,4 F,4 | B,,4 B,,,4 |
${chorusStart("[P:Last chorus] ")}
${lastChorusEnd}
`,
        "",
        "Eb",
      ),
    },
  ],
};
