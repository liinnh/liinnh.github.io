import { piano } from "../../lib/abc";
import { rollSpeed } from "../../lib/ornaments";
import type { Tune } from "../tune";

// Right-hand shapes that keep coming back
const g = "[A,B,DG]"; // also his Bm7
const am7 = "[G,A,CEG]";
const cmaj9 = "[DGBd]";

// The left hand climbs above middle C for these chords
const high = "[K:G clef=treble]";
const csharp = { rh: "!arpeggio![egb]", lh: "!arpeggio![^CEGB]" };

export const mistyMorning: Tune = {
  id: "misty-morning",
  title: "Misty Morning",
  artist: "Lawrence",
  bpm: 78,
  video: {
    youtubeId: "YiZAZcqyDss",
    credit: "Lawrence Piano Tutorial Breakfast Part One",
  },
  parts: [
    {
      id: "verse",
      title: "Verse",
      start: 792,
      end: 831,
      abc: piano(
        78,
        `[V:RH] [P:First half]"Gadd9"${g}4 "Bm7"${g}4 | "F69"[A,CD=FG]4 "C6"[A,CEG]4 | "Gadd9"${g}4 "Bm7"${g}2 "Bbm7"[_A,_B,_D=F]2 | "A9"[A,B,^CEG]4 "Cm6"[G,A,=C_EG]4 |
[V:LH] [G,,D,G,]4 B,,4 | [=F,,C,=F,]4 [C,G,]4 | [G,,D,G,]4 [B,,,B,,]2 [_B,,,_B,,]2 | [A,,,A,,]4 [C,,C,]4 |
[V:RH] [P:Second half]"Am7"${am7}4 "Bm7"[A,B,DA]4 | "Em7"[B,DEG]4 "Dm7"[A,CD=F]4 | "Cmaj9"${cmaj9}8- | ${cmaj9}8 |]
[V:LH] [A,,,A,,]4 [B,,,B,,]4 | E,,4 [D,,D,]4 | [C,G,C]8- | [C,G,C]8 |]
`,
        "Freely",
        "G",
      ),
    },
    {
      id: "piano-lick",
      title: "Piano lick",
      start: 838,
      end: 857,
      abc: piano(
        78,
        `[V:RH] {d'}[e'g']2 .{a}[bd']2 {g}[ad']2 .[gd']2 | .{d}[eg]2 [dg]2 .[ea]2 z2 |]
[V:LH] z8 | z8 |]
`,
        "Freely",
        "G",
      ),
    },
    {
      id: "into-the-chorus",
      title: "Into the chorus",
      start: 885,
      end: 896,
      abc: piano(
        78,
        `${rollSpeed(0.01)}[V:RH] "Dm7"[A,CD=F]2 "Cmaj9"${cmaj9}4 | "C#m7b5"${csharp.rh}8 | "Gadd9"${g}4 "Bm7"${g}4 |]
[V:LH] [D,,D,]2 [C,G,C]4 | ${high}${csharp.lh}8 | [K:G clef=bass][G,,D,G,]4 B,,4 |]
`,
        "Freely",
        "G",
      ),
    },
    {
      id: "bridge",
      title: "Bridge",
      start: 902,
      end: 971,
      abc: piano(
        78,
        `${rollSpeed(0.01)}[V:RH] "Am7"${am7}8 | "D7"[A,CDF]8 | "Gmaj9"[A,-B,-D-G-]2 [A,B,DFG]6 | "Em7"[B,DEG]8 |
[V:LH] A,,8 | D,8 | [G,,D,G,]8 | E,8 |
[V:RH] "Am7"${am7}8 | "Bm7"${g}8 | "Cmaj9"${cmaj9}8 | [P:Ending] "C#m7b5"${csharp.rh}4 "Cm6"!arpeggio![_ega]4 |
[V:LH] A,,8 | B,,8 | [C,G,C]8 | ${high}${csharp.lh}4 !arpeggio![=C_EGA]4 |
[V:RH] "Gadd9"[ABdg]8 | [P:Tune in octaves] "C#m7b5"!arpeggio![bb']4 "Cm6"!arpeggio![aa']4 | "G/B"!arpeggio![gg']8 | [P:Inside line in octaves] "C#m7b5"!arpeggio![ee']4 "Cm6"!arpeggio![_e_e']4 | "Gadd9/B"!arpeggio![dd']8 |]
[V:LH] [G,DG]8 | ${high}${csharp.lh}4 !arpeggio![=C_EGA]4 | !arpeggio![B,DG]8 | ${csharp.lh}4 !arpeggio![=C_EGA]4 | !arpeggio![B,DGA]8 |]
`,
        "Freely",
        "G",
      ),
    },
  ],
};
