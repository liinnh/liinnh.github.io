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
      voicings: [
        { chord: "G", left: "G octave", right: "B D G (G B D G the first time)" },
        { chord: "B7", left: "B octave", right: "A B D♯ F♯ A" },
        { chord: "C", left: "C octave", right: "G C E G" },
        { chord: "C/E", left: "E", right: "G C E G" },
        { chord: "G/D", left: "D octave", right: "B D G" },
      ],
      notes: [
        "Four chords over two bars, three times. The chords on 1 are short. The ones on the “and” of 2 come early and hold.",
        "This is about the speed of the record, which goes at about 73.",
        "On the C/E pickup, his left hand lands just before his right.",
      ],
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
      voicings: [
        { section: "Verse" },
        { chord: "G", left: "G octave", right: "B D G" },
        { chord: "Bm7", left: "B", right: "A B D G" },
        { chord: "C", left: "C (C G the second time)", right: "G C E G (C E G the second time)" },
        { chord: "C/E", left: "E", right: "G C G" },
        { chord: "B7/F♯", left: "F♯", right: "A B D♯ F♯ A" },
        { chord: "Em7", left: "E octave", right: "B D G" },
        { chord: "A7", left: "A octave", right: "B C♯ E G" },
        { section: "Turnaround" },
        { chord: "G/D", left: "D", right: "D G B" },
        { chord: "D♯dim", left: "D♯", right: "D♯ F♯ A" },
        { chord: "Em7", left: "E", right: "D G" },
        { chord: "G♯m7♭5", left: "G♯", right: "B D F♯" },
        { chord: "Am7", left: "A E", right: "G C E G" },
        { chord: "C/D", left: "D octave", right: "E G C D" },
      ],
      notes: [
        "The same rhythm as the chorus, with B minor instead of B7. He stops to talk after the first Em7 and again before the turnaround. Those gaps are closed here.",
        "The verse is at about the speed of the record. He plays the turnaround about twice as fast, quicker than it goes on the record.",
        "He calls the passing chords E♭ diminished and A♭ half diminished. They’re written as D♯ and G♯ because the bass climbs D, D♯, E, then G♯, A.",
      ],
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
      voicings: [
        { chord: "G", left: "G octave", right: "B D G, G B D G or D G B" },
        { chord: "B7", left: "B octave", right: "A B D♯ F♯ A" },
        { chord: "C", left: "C", right: "G C E G" },
        { chord: "Bm7", left: "B", right: "A B D F♯ A" },
        { chord: "B7/D♯", left: "D♯", right: "A B D♯ F♯ A" },
        { chord: "Em7", left: "E octave", right: "B D G" },
        { chord: "A7", left: "A E", right: "B C♯ E G" },
      ],
      notes: [
        "Half a chorus, half a verse, and the turnaround in one go while he hums the tune. The turnaround is the same as above, except the G♯ in the bass is an octave.",
        "He goes about twice as fast as the record, and rushes. The score keeps one steady tempo.",
        "This time B minor has the F♯ and A on top, and the B7 before Em7 has D♯ in the bass.",
      ],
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
      voicings: [
        { section: "With the melody" },
        { chord: "G", left: "G B D", right: "melody" },
        { chord: "B7", left: "F♯ A B D♯", right: "melody, D♯ on top" },
        { chord: "Em7", left: "G D E", right: "melody" },
        { chord: "G7", left: "F G B D", right: "melody" },
        { chord: "C", left: "C G", right: "C, then melody" },
        { section: "Just the chords" },
        { chord: "G", left: "G octave", right: "G B D G" },
        { chord: "B7", left: "B octave", right: "A B D♯ F♯ A" },
        { chord: "Em7", left: "E octave", right: "G D E G" },
        { chord: "G7/D", left: "D octave", right: "G D F G" },
        { chord: "C", left: "C octave", right: "G C E G" },
        { chord: "G/B", left: "B octave", right: "G B D G" },
        { chord: "B♭dim", left: "B♭ octave", right: "G B♭ D♭ G" },
        { chord: "Am7", left: "A octave", right: "G C G" },
      ],
      notes: [
        "Two chords per bar, with the bass walking down to G. He speeds up a little from the C chord on.",
        "Then he names the chords and, at the end of the clip, plays them plain, faster than the fill, with a pause after Em7. That pause is closed here.",
      ],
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
      voicings: [
        { chord: "G", left: "G B D", right: "melody" },
        { chord: "B7", left: "F♯ A B D♯", right: "melody, D♯ on top" },
        { chord: "Em7", left: "G B E", right: "melody" },
        { chord: "G7", left: "F G B D", right: "melody" },
        { chord: "C", left: "C G", right: "C, then melody" },
        { chord: "G/B", left: "B", right: "G B D G" },
        { chord: "B♭dim", left: "B♭", right: "G B♭ D♭ G" },
        { chord: "Am7", left: "A", right: "G C G" },
      ],
      notes: [
        "What he tends to do live: the same fill with more slides, then a right-hand run down to low G. After talking, he plays it again a bit faster.",
        "The run is fast and even, about three notes to a beat. Don’t count the groups too strictly.",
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
