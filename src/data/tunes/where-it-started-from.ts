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
      voicings: [
        { section: "Home chord and walk" },
        { chord: "Gmaj7", left: "G F♯", right: "A rolling up to B, with D" },
        { chord: "Am7", left: "A", right: "G C" },
        { chord: "Bm7", left: "B", right: "A D" },
        { chord: "B♭maj7", left: "B♭", right: "F A D" },
        { chord: "D7sus", left: "D", right: "G A C" },
        { section: "Second half" },
        { chord: "Cmaj9", left: "C", right: "G B D (a G chord over C)" },
        { chord: "Cm6", left: "C", right: "G A C E♭" },
        { chord: "Em9", left: "E octave", right: "G B D F♯" },
        { chord: "Dm9", left: "D octave", right: "F A C E" },
        { chord: "E7♭9", left: "E octave", right: "G♯ B D F" },
        { chord: "Am7", left: "A", right: "G A C E" },
        { chord: "Am7/D", left: "D octave", right: "G A C E, often with G on top" },
      ],
      notes: [
        "The home chord is the sound of the song. Play A and D together, then slip from A up to B while D and the left hand stay down. The B comes about a tenth of a second later.",
        "The walk is 1, 2, 3, ♭3, 5, and back to 1. The second time it stops on 4 instead of ♭3. At the end the left hand moves down an octave, and the right thumb takes the F♯.",
        "He stops to explain almost every chord in the second half, so the score is in steady time and the clip is not.",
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
      voicings: [
        { section: "Chords" },
        { chord: "A♭dim", left: "A♭ octave", right: "A♭ B D" },
        { chord: "Am7", left: "A octave", right: "G A C E G" },
        { chord: "Bm7", left: "B octave", right: "A B D G A, or A B D G when it’s quick" },
        { chord: "Cmaj9", left: "C octave", right: "B D G B, or B D G when it’s quick" },
        { section: "Horns over the bass" },
        { chord: "A♭dim", left: "A♭ octave", right: "D" },
        { chord: "Am7", left: "A octave", right: "D G" },
        { chord: "Bm7", left: "B octave", right: "D G A" },
        { chord: "Cmaj9", left: "C octave", right: "D G B" },
      ],
      notes: [
        "The bass goes ♭2, 2, 3, 4. G stays on top or inside every chord after the first, which is where the suspensions come from.",
        "He plays the horn lines one at a time, then together, then over the bass.",
        "He plays most of this out of time, so the score puts it in one steady rhythm: a short first chord or note, then longer ones.",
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
      voicings: [
        { chord: "E♭maj9", left: "E♭ octave", right: "B♭ D F G" },
        { chord: "B♭maj9", left: "B♭", right: "A C D F" },
        { chord: "Fmaj9", left: "F octave", right: "G A C E" },
        { chord: "Gmaj7", left: "low G octave", right: "F♯ and D, with A rolling up to B" },
        { chord: "G", left: "low G octave", right: "high G octave" },
      ],
      notes: [
        "Each chord is a fourth below the last: E♭, B♭, F. The next one would be C, but he skips it and lands on G, which is why it jolts.",
        "The home chord comes back every beat and a half. Here the left hand is an octave lower, so the right thumb plays the F♯. The last hit is just G, low and high, cut short.",
        "At 20:56 he shows E♭maj9 in the same shape as the home chord: E♭ and D in the left hand, F G B♭ in the right.",
      ],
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
