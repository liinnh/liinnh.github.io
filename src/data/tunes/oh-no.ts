import { piano, quietTempo } from "../../lib/abc";
import type { Tune } from "../tune";

// Right-hand shapes
const g = "[B,DG]";
const c = "[G,CEG]";
const b7 = "[A,B,^DFA]";
const bm = "[A,B,DG]"; // the little finger stays on G
const a7 = "[B,^CEG]";

// One chord on 1 and the next on the "and" of 2, held to the bar line
const push = (one: string, two: string) => `${one}2 z${two}- ${two}4`;

// The two bars after the walk-up. Only the G♯ in the bass changes.
const turnaround = {
  rh: `"G/D"[DGB]3"D#dim"[^DFA]- [DFA]"Em7"[=DG]3 | "G#m7b5"[B,DF]2 "Am7"${c}3 "C/D"[EGcd]3 |]`,
  lh: (gSharp: string) => `D,3^D,- D,E,3 | ${gSharp}2 [A,,E,]3[D,D]3 |]`,
};

// The fill: two chords per bar. G, B7, Em7, G7, then C, G, B♭dim, Am7
const fill = {
  em: `"Em7"[GA]2 B2 "G7/F"G2{G}A2`,
  c: `"C"[C-D]{^D}[C-E][CG]2 "G/B"[G,B,DG]4`,
  dim: `"Bbdim"[G,_B,_DG]4`,
  lhC: `[C,G,]4 B,,4`,
  lhDim: `_B,,4 A,,4`,
};

export const ohNo: Tune = {
  id: "oh-no",
  title: "Oh No",
  artist: "Lawrence",
  bpm: 73,
  video: {
    youtubeId: "YiZAZcqyDss",
    credit: "Lawrence Piano Tutorial Breakfast Part One",
  },
  parts: [
    {
      id: "chorus",
      title: "Chorus",
      start: 1661,
      end: 1681,
      abc: piano(
        72,
        `[V:RH] "G"[G,B,DG]2 z"B7"${b7}- ${b7}4 | "C"${c}2 z"G"${g}- ${g}3"C/E"${c} |
[V:LH] ${push("[G,,,G,,]", "[B,,,B,,]")} | [C,,C,]2 z[G,,,G,,]- [G,,,G,,]3E, |
[V:RH] "G"${g}2 z"B7"${b7}- ${b7}4 | "C"${c}2 z"G"${g}- ${g}3"C/E"${c} |
[V:LH] ${push("[G,,,G,,]", "[B,,,B,,]")} | [C,,C,]2 z[G,,,G,,]- [G,,,G,,]3E, |
[V:RH] "G/D"${g}2 z"B7"${b7}- ${b7}4 | "C"${c}2 z"G"${g}- ${g}4 |]
[V:LH] ${push("[D,,D,]", "[B,,,B,,]")} | ${push("[C,,C,]", "[G,,,G,,]")} |]
`,
        "",
        "G",
      ),
    },
    {
      id: "verse",
      title: "Verse and turnaround",
      start: 1682,
      end: 1724,
      abc: piano(
        70,
        `[V:RH] [P:Verse] "G"${g}2 z"Bm7"${bm}- ${bm}4 | "C"${c}2 z"G"${g}- ${g}3"C/E"[G,CG] |
[V:LH] ${push("[G,,G,]", "B,,")} | C,2 z[G,,G,]- [G,,G,]3E, |
[V:RH] "G"${g}2 z"Bm7"${bm}- ${bm}4 | "C"[CEG]2 z"G"${g}- ${g}2 "B7/F#"${b7}2 |
[V:LH] ${push("[G,,G,]", "B,,")} | [C,G,]2 z[G,,G,]- [G,,G,]2 F,2 |
[V:RH] "Em7"${g}2 z"A7"${a7}- ${a7}4 | "C"${c}2 z"G"${g}- [Q:"Faster" 1/4=145] ${g}B,C^C |
[V:LH] ${push("[E,,E,]", "[A,,,A,,]")} | [C,,C,]2 z[G,,G,]- ${quietTempo(145)} [G,,G,]D,3 |
[V:RH] [P:Turnaround] ${turnaround.rh}
[V:LH] ${turnaround.lh("^G,,")}
`,
        "",
        "G",
      ),
    },
    {
      id: "run-through",
      title: "All together, fast",
      start: 1772,
      end: 1786,
      abc: piano(
        160,
        `[V:RH] "C/E"${c} | [P:Chorus] "G"${g}2 z"B7"${b7}- ${b7}4 | "C"${c}2 z"G"[G,B,DG]- [G,B,DG]4 |
[V:LH] E, | ${push("[G,,,G,,]", "[B,,,B,,]")} | ${push("[C,,C,]", "[G,,,G,,]")} |
[V:RH] [P:Verse] "G"[DGB]2 z"Bm7"[A,B,DFA]- [A,B,DFA]4 | "C"${c}2 z"G"${g}- ${g}2 "B7/D#"${b7}2 |
[V:LH] ${push("[G,,,G,,]", "B,,,")} | C,,2 z[G,,,G,,]- [G,,,G,,]2 ^D,2 |
[V:RH] "Em7"${g}2 z"A7"${a7}- ${a7}4 | "C"${c}2 z"G"${g}- ${g}B,C^C |
[V:LH] ${push("[E,,E,]", "[A,,E,]")} | C,2 z[G,,G,]- [G,,G,]D,3 |
[V:RH] [P:Turnaround] ${turnaround.rh}
[V:LH] ${turnaround.lh("[^G,,^G,]")}
`,
        "Rushing",
        "G",
      ),
    },
    {
      id: "piano-fill",
      title: "Piano fill",
      start: 1790,
      end: 1832,
      abc: piano(
        152,
        `[V:RH] [P:With the melody] "G"[G-A]{_B}[G=B]cd "B7"[A^d-][Bd-](3[_Bd]AG | ${fill.em} |
[V:LH] [G,B,D]2z2 [F,A,B,^D]4 | [G,DE]4 [=F,G,B,D]4 |
[V:RH] ${fill.c} | ${fill.dim} "Am7"[G,CG]4 | "G/D"{_B,}[G,=B,DG]8 ||
[V:LH] ${fill.lhC} | ${fill.lhDim} | D,8 ||
[V:RH] [Q:"Quicker" 1/2=130] [P:Just the chords] "G"{_B,}[G,=B,DG]4 "B7"${b7}4 | "Em7"[G,DEG]4 "G7/D"[G,D=FG]4 |
[V:LH] ${quietTempo(260)}[G,,,G,,]4 [B,,,B,,]4 | [E,,E,]4 [D,,D,]4 |
[V:RH] "C"${c}4 "G/B"[G,B,DG]4 | ${fill.dim} "Am7"[G,CG]4 | "G"{_B,}[G,=B,DG]8 |]
[V:LH] [C,,C,]4 [B,,,B,,]4 | [_B,,,_B,,]4 [A,,,A,,]4 | [G,,,G,,]8 |]
`,
        "",
        "G",
      ),
    },
    {
      id: "live-licks",
      title: "Bluesy live version",
      start: 1843,
      end: 1865,
      notes: [
        "The run is fast and even. Don’t count the groups too strictly.",
      ],
      abc: piano(
        158,
        `[V:RH] [P:First time] "G"[G-A]{_B}[G=B]c{d}e/d/ "B7"[A^d-]{_B}[=Bd-](3[_Bd]AG | ${fill.em} |
[V:LH] [G,B,D]4 [F,A,B,^D]4 | [G,B,E]4 [=F,G,B,D]4 |
[V:RH] ${fill.c} | ${fill.dim} "Am7"[G,CG]4 |
[V:LH] ${fill.lhC} | ${fill.lhDim} |
[V:RH] "G/D"{_B,}[G,=B,DG]4 (3cBd (3:2:2c2A | (3{_B}=BAG (3EDG (3B,=FD [^CG]/=C/_B,/G,/ | [CE]{_B,}[=B,D]2 z z4 ||
[V:LH] D,4 z4 | z8 | z8 ||
[V:RH] [Q:"A bit faster" 1/4=190] [P:Second time] "G"[G-A]{_B}[G=B]cd "B7"[A^d-]{_B}[=Bd-](3[_Bd]AG | ${fill.em} |
[V:LH] ${quietTempo(190)}[G,B,D]4 [F,A,B,^D]4 | [G,B,E]4 [=F,G,B,D]4 |
[V:RH] ${fill.c} | ${fill.dim} "Am7"[G,CG]3A, | "G"[A,B,DG]8 |]
[V:LH] ${fill.lhC} | ${fill.lhDim} | [G,,,G,,]8 |]
`,
        "",
        "G",
      ),
    },
  ],
};
