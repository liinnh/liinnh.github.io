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
      voicings: [
        { section: "First half" },
        { chord: "Gadd9", left: "G D G", right: "A B D G" },
        { chord: "Bm7", left: "B", right: "A B D G (doesn’t move)" },
        { chord: "F6/9", left: "F C F", right: "A C D F G" },
        { chord: "C6", left: "C G", right: "A C E G" },
        { section: "Walk down" },
        { chord: "Bm7", left: "B octave", right: "A B D G" },
        { chord: "B♭m7", left: "B♭ octave", right: "A♭ B♭ D♭ F" },
        { chord: "A9", left: "A octave", right: "A B C♯ E G" },
        { chord: "Cm6", left: "C octave", right: "G A C E♭ G" },
        { section: "Second half" },
        { chord: "Am7", left: "A octave", right: "G A C E G" },
        { chord: "Bm7", left: "B octave", right: "A B D A" },
        { chord: "Em7", left: "E", right: "B D E G" },
        { chord: "Dm7", left: "D octave", right: "A C D F" },
        { chord: "Cmaj9", left: "C G C", right: "D G B D" },
      ],
      notes: [
        "Every chord in the first half except B♭m7 has an A in it. That’s the “flowery” sound he talks about.",
        "He runs through the first line quickly, about one chord per beat. The score uses two beats, as he does in the second half, and one each for the walk down from Bm7 to B♭m7. He stops to talk on the second Bm7, A9 and Cm6, and the score closes those gaps.",
        "He names the second half as 2, 3, 6, 5, then the 4. Bm7 has A on top there, not G.",
      ],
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
      voicings: [
        { chord: "G pentatonic", left: "rest", right: "two notes at a time: G A B D E, high up" },
      ],
      notes: [
        "This is the lick after the first line of the verse. It’s all G pentatonic: two notes at a time, with the lower one often sliding up a step.",
        "The small note lands together with the top note, then slips up. D goes to E, A to B, G to A, D to E.",
        "He only shows it slowly and on its own, twice, one move per beat. Before the second try he also runs quickly down the same scale, which isn’t written out.",
      ],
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
      voicings: [
        { chord: "Dm7", left: "D octave", right: "A C D F" },
        { chord: "Cmaj9", left: "C G C", right: "D G B D" },
        { chord: "C♯m7♭5", left: "C♯ E G B", right: "E G B" },
        { chord: "Gadd9", left: "G D G", right: "A B D G" },
        { chord: "Bm7", left: "B", right: "A B D G" },
      ],
      notes: [
        "The bass goes from C up to C♯ above middle C, and both hands move up with it. Roll the C♯m7♭5 from the bottom and let it hang.",
        "He calls it an extension of a two dominant: it’s A9 without the A.",
        "The chorus starts on G and Bm7, the first two chords of the verse again.",
      ],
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
      voicings: [
        { chord: "Am7", left: "A", right: "G A C E G" },
        { chord: "D7", left: "D", right: "A C D F♯" },
        { chord: "Gmaj9", left: "G D G", right: "A B D G, then add F♯" },
        { chord: "Em7", left: "E", right: "B D E G" },
        { chord: "Bm7", left: "B", right: "A B D G" },
        { chord: "Cmaj9", left: "C G C", right: "D G B D" },
        { section: "Ending" },
        { chord: "C♯m7♭5", left: "C♯ E G B", right: "E G B" },
        { chord: "Cm6", left: "C E♭ G A", right: "E♭ G A" },
        { chord: "Gadd9", left: "G D G", right: "A B D G" },
        { section: "Tune in octaves" },
        { chord: "C♯m7♭5", left: "C♯ E G B", right: "B octave" },
        { chord: "Cm6", left: "C E♭ G A", right: "A octave" },
        { chord: "G/B", left: "B D G", right: "G octave" },
        { section: "Inside line in octaves" },
        { chord: "C♯m7♭5", left: "C♯ E G B", right: "E octave" },
        { chord: "Cm6", left: "C E♭ G A", right: "E♭ octave" },
        { chord: "Gadd9/B", left: "B D G A", right: "D octave" },
      ],
      notes: [
        "One chord per bar until the ending. He stops to talk after most of them, and the score closes those gaps.",
        "The ending is the chord from before the chorus with Cm6 squeezed in before G. The top notes, B A G, are the tune.",
        "He plays the ending three times: with full chords, then with the tune in octaves, then with the inside line, E E♭ D, in octaves. The last two times the left hand moves C♯ C B.",
      ],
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
