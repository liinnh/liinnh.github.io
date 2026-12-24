import { piano } from "../../lib/abc";
import type { Tune } from "../tune";

// Right-hand voicings that keep coming back
const g = "[B,DG]";
const gAug = "[B,^DG]";
const g6 = "[B,EG]";
const b7 = "[A,B,^DFA]";
const c = "[G,CEG]";
const f9 = "[G,A,C_EG]";
const g7 = "[B,D=FG]";
const c7 = "[G,_B,EG]";
const em7 = "[B,DEG]";
const gm7 = "[_B,D=FG]";
const am7 = "[G,CEG]"; // same keys as C, over A

// Middle section: chord on 1, bass alone just before 4, short chord on 4.
const fromB7 = {
  rh: `"B7/D#"${b7}6 ${b7}z | "Em7"${em7}6 ${em7}z | "G7/D"${g7}8 |`,
  lh: `[^D,,^D,]4- [^D,,^D,][^D,,^D,] z2 | [E,,E,]4- [E,,E,][E,,E,] z2 | D,8 |`,
};
const lowAm7 = "[A,,C,E,G,]";

export const playAround: Tune = {
  id: "play-around",
  title: "Play Around",
  artist: "Lawrence",
  bpm: 104,
  video: {
    youtubeId: "h3zpEvRVqpc",
    credit: "Lawrence Piano Tutorial Breakfast Part Two",
  },
  parts: [
    {
      id: "verse",
      title: "Verse",
      start: 343,
      end: 396,
      voicings: [
        { chord: "G", left: "G D G", right: "B D G" },
        { chord: "Gaug", left: "G octave", right: "B D♯ G" },
        { chord: "G6", left: "G octave", right: "B E G" },
        { chord: "B7", left: "B octave", right: "A B D♯ F♯ A" },
        { chord: "C", left: "C octave", right: "G C E G" },
        { chord: "F9", left: "F octave", right: "G A C E♭ G" },
        { chord: "G7", left: "low G octave", right: "B D F G" },
      ],
      notes: [
        "One inside note climbs D, D♯, E while B and G stay put. Some verses go straight to B7. Others climb once more to F (G7) and touch B7 on beat 4.",
        "In B7 the thumb covers A and B together. After C, people often play C minor, but he plays F9.",
        "The lick in bar 8 is triplets until the last beat, and the left hand sets it up with a G octave. He stops to talk between chords in the second verse, and the score closes the gaps.",
      ],
      abc: piano(
        104,
        `[V:RH] [P:First verse] "G"${g}8 | "Gaug"${gAug}8 | "G6"${g6}8 | "B7"${b7}8 |
[V:LH] [G,,D,G,]8 | [G,,G,]8 | [G,,G,]8 | [B,,,B,,]8 |
[V:RH] "C"${c}8 | "F9"${f9}8 | "G"${g}8 | [EGc]2 (3:2:4{_B}=BG/D/[CG] (3_B,=B,[G,D] [E,G,C]/A,/z |
[V:LH] [C,,C,]8 | [=F,,=F,]8 | [G,,D,G,]6 (3:2:2z2[G,,G,] | z4 z3D, |
[V:RH] [P:Verse with G7] "G"${g}8 | "Gaug"${gAug}8 | "G6"${g6}8 | "G7"${g7}4 ${g7}2 "B7"${b7}2 |
[V:LH] [G,,D,G,]8 | [G,,G,]8 | [G,,G,]8 | [G,,,G,,]4 [G,,,G,,]2 [B,,,B,,]2 |
[V:RH] "C"${c}6 ${c}z | "F9"${f9}8 | "G"${g}8- | ${g}8 |]
[V:LH] [C,,C,]4- [C,,C,]3/[C,,C,]/ z2 | [=F,,=F,]8 | [G,,D,G,]8- | [G,,D,G,]8 |]
`,
        "",
        "G",
      ),
    },
    {
      id: "middle",
      title: "Middle section",
      start: 403,
      end: 446,
      voicings: [
        { chord: "G7", left: "low G octave", right: "B D F G" },
        { chord: "G7♯9/B", left: "B octave", right: "B F G B♭" },
        { chord: "C7", left: "C octave", right: "G B♭ E G" },
        { chord: "C, second time", left: "C octave", right: "G E G, then C7" },
        { chord: "B7/D♯", left: "D♯ octave", right: "A B D♯ F♯ A" },
        { chord: "Em7", left: "E octave", right: "B D E G" },
        { chord: "G7/D", left: "D", right: "B D F G" },
      ],
      notes: [
        "Straight eighths. The left hand taps the bass alone just before beat 4, then lets go as the right hand lands a short chord.",
        "The C chords come in on beat 2, not beat 1. The bass note he calls E♭ is the D♯.",
        "He goes through the chords one by one first. The in-time version starts at 7:10. He plays each part of the song at its own speed, this one faster than the verse.",
      ],
      abc: piano(
        135,
        `[V:RH] "G7"${g7}2 "G7#9/B"[B,=FG_B]2 | "C7"z2 ${c7}6 | ${fromB7.rh}
[V:LH] [G,,,G,,]2 [B,,,B,,]2 | z2 [C,,C,]4- [C,,C,][C,,C,] | ${fromB7.lh}
[V:RH] "C"z2 [G,EG]4 "C7"${c7}z | ${fromB7.rh}]
[V:LH] z2 [C,,C,]3[C,,C,] z2 | ${fromB7.lh}]
`,
        "",
        "G",
      ),
    },
    {
      id: "bridge",
      title: "Bridge",
      start: 454,
      end: 493,
      voicings: [
        { chord: "E♭maj7", left: "E♭ G B♭ D", right: "G B♭, then the melody" },
        { chord: "E♭maj7, second time", left: "E♭ G B♭", right: "D G B♭" },
        { chord: "Gm7", left: "G octave, an octave lower on beat 4", right: "B♭ D F G" },
        { chord: "Am7", left: "low A octave", right: "G C E G" },
        { chord: "D7", left: "D", right: "C F♯ A" },
      ],
      notes: [
        "E♭maj7 to Gm7 pulls the song toward G minor. Am7 to D7 snaps it back to G major.",
        "The small F slides up to F♯ inside the D7.",
        "He plays the melody over E♭maj7 freely, so where it sits in the bar is a best guess.",
      ],
      abc: piano(
        112,
        `[V:RH] [P:With the melody] "Ebmaj7"[G_B]4 g/=f/d/c/ c/B3/ | z3 c/_B/- B4 |
[V:LH] [_E,G,_B,D]8 | [_E,G,_B,D]8 |
[V:RH] [P:In time] "Ebmaj7"[DG_B]8 | "Gm7"${gm7}8- | ${gm7}6 ${gm7}2 |
[V:LH] [_E,G,_B,]8 | [G,,G,]8- | [G,,G,]6 [G,,,G,,]2 |
[V:RH] "Am7"${am7}8- | ${am7}8 | "D7"{=F}[C^FA]8 |]
[V:LH] [A,,,A,,]8- | [A,,,A,,]8 | D,8 |]
`,
        "",
        "G",
      ),
    },
    {
      id: "riff",
      title: "High riff and back to G",
      start: 557,
      end: 593,
      voicings: [
        { chord: "Am7", left: "A C E G", right: "melody" },
        { chord: "D7", left: "D F♯ A C", right: "riff, ending on C F♯ C" },
        { chord: "Daug", left: "D F♯ A♯", right: "D F♯ A♯ D" },
        { chord: "G", left: "G D G", right: "D G B D" },
      ],
      notes: [
        "The first line falls to B♭, from G minor. The answer falls to B, back in G major.",
        "The D7 riff is straight eighths. The fifth note is A only the first time. After that he plays D.",
        "The horns swell on the Daug. The score closes the gaps where he stops. He plays the riff through to G without stopping at 9:48.",
      ],
      abc: piano(
        106,
        `[V:RH] [P:Freely] "Am7"z d'c'_b- b4 | "Am7"z d'c'c' [Bb][Bb]/[Bb]/ [Bb]2 | z4 z2 "Am7"[Aa][Aa] |
[V:LH] ${lowAm7}8 | ${lowAm7}8- | ${lowAm7}6 ${lowAm7}2 |
[V:RH] [P:Riff] "D7"=F^FdF A[CFc]3 | "D7"=F^FdF D[CFc]3 |
[V:LH] [D,F,A,C]4 z4 | [D,F,A,C]4 z4 |
[V:RH] "Daug"!arpeggio![DF^Ad]8 | "G"{^A}[DGBd]8- | [DGBd]8 |]
[V:LH] !arpeggio![D,F,^A,]8 | [G,,D,G,]8- | [G,,D,G,]8 |]
`,
        "",
        "G",
      ),
    },
  ],
};
