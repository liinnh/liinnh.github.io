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
      voicings: [
        { section: "Verse" },
        { chord: "E♭", left: "E♭ B♭", right: "E♭ G B♭" },
        { chord: "B♭add9/D", left: "D", right: "C F B♭" },
        { chord: "Cm7", left: "C B♭", right: "E♭ G B♭" },
        { chord: "E♭maj7/B♭", left: "B♭", right: "D E♭ G B♭" },
        { chord: "A♭", left: "A♭", right: "A♭ C E♭" },
        { chord: "E♭add9/G", left: "G", right: "F B♭ E♭" },
        { chord: "E♭/G", left: "G", right: "G B♭ E♭" },
        { chord: "B♭7sus", left: "B♭", right: "A♭ C E♭, with F on top the second time" },
        { chord: "B♭9", left: "B♭", right: "A♭ C D F" },
        { chord: "Edim7", left: "E", right: "G B♭ D♭ E" },
        { section: "Pre-chorus" },
        { chord: "Fm7", left: "F", right: "A♭ C E♭" },
        { chord: "E♭add9/G", left: "G", right: "F B♭ E♭" },
        { chord: "A♭add9", left: "A♭", right: "A♭ B♭ C E♭" },
        { chord: "B♭7sus", left: "B♭", right: "A♭ C E♭" },
      ],
      notes: [
        "The bass walks down the scale from E♭ to G, then goes A♭ to B♭. The chorus uses the same bass line.",
        "He holds plain chords here and stops to talk, so the score is in steady time and the clip is not.",
        "Edim7 is a passing chord that leads up to Fm7.",
      ],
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
      voicings: [
        { chord: "E♭", left: "E♭, then B♭", right: "E♭ G B♭" },
        { chord: "B♭add9/D", left: "D", right: "C F B♭" },
        { chord: "Cm7", left: "C, then B♭", right: "E♭ G B♭" },
        { chord: "E♭maj7/B♭", left: "B♭", right: "D E♭ G B♭" },
        { chord: "A♭ (bars 3 and 7)", left: "A♭, then E♭ and A♭", right: "C E♭" },
        { chord: "E♭maj7/G (bar 3)", left: "G, then E♭ and G", right: "G B♭ D E♭" },
        { chord: "E♭add9/G (bar 7)", left: "G, then E♭ and G", right: "F B♭ E♭" },
        { chord: "A♭ (bars 4 and 8)", left: "A♭, then E♭", right: "A♭ C E♭" },
        { chord: "B♭sus", left: "B♭", right: "A♭ C E♭ G, then A♭ C F" },
        { section: "Turnaround (bar 6)" },
        { chord: "Bm7", left: "B A", right: "D F♯ A" },
        { chord: "B♭m7", left: "B♭ A♭", right: "D♭ F A♭" },
        { chord: "E♭7", left: "E♭ G B♭", right: "D♭ G C, then B♭ on top" },
      ],
      notes: [
        "The second chord of each bar comes a sixteenth early, just before beat 3. The sixteenths are straight.",
        "He varies the small notes between chords every time. The bass notes and the pushed chords stay the same.",
        "The turnaround slides Cm7 down by half steps to B♭m7, then E♭7 leads to A♭.",
      ],
      abc: piano(87, `${chorusStart("")}\n${chorusEnd}\n`, "", "Eb"),
    },
    {
      id: "solo-chords",
      title: "Solo section, chords",
      start: 2403,
      end: 2428,
      voicings: [
        { chord: "D♭sus", left: "D♭", right: "C♭ E♭ G♭ B♭, then A♭ on top" },
        { chord: "G♭sus", left: "G♭", right: "F♭ A♭ C♭ E♭, then D♭ on top" },
        { chord: "C♭maj9 (B)", left: "C♭", right: "D♭ E♭ G♭ B♭, then A♭ on top" },
        { chord: "E♭/B♭", left: "B♭", right: "B♭ E♭ G, the last time with B♭ on top" },
        { chord: "Fm/B♭", left: "B♭", right: "A♭ C F, then C F A♭" },
        { chord: "Edim7", left: "E", right: "D♭ E G B♭" },
      ],
      notes: [
        "Each sus chord is a major seventh chord a whole step below the bass: Bmaj7 over D♭, then Emaj7 over G♭.",
        "The top note of the right hand steps down on the push before beat 3, and back up again.",
        "The left-hand rhythm is approximate. The last bar is the start of the next section.",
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
      voicings: [
        { chord: "D♭sus", left: "D♭ octave", right: "melody" },
        { chord: "G♭sus", left: "G♭ octave", right: "melody" },
        { chord: "C♭maj9 (B)", left: "C♭ octave", right: "melody" },
        { chord: "E♭/B♭", left: "B♭ octave", right: "melody" },
        { chord: "Edim7", left: "E", right: "B♭ D♭ E G" },
      ],
      notes: [
        "He plays this melody over the solo chords, here with the right hand alone. The left hand is from the time before (40:54), simplified to long notes.",
        "The small notes are quick slides from the half step below.",
        "He repeats bar 4 and pauses between phrases. The score closes those gaps, so the rhythm of the last two bars is approximate.",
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
      voicings: [
        { chord: "Fm7", left: "F", right: "A♭ C E♭ A♭, then A♭ C E♭ in bar 5" },
        { chord: "E♭add9/G", left: "G", right: "F B♭ E♭" },
        { chord: "A♭add9", left: "low A♭", right: "A♭ B♭ C E♭" },
        { chord: "Cm7", left: "C octave", right: "G B♭ E♭" },
        { chord: "B♭/D", left: "D octave", right: "F B♭ D F" },
        { chord: "E♭", left: "E♭ octave", right: "G B♭ E♭" },
        { chord: "Edim7", left: "E", right: "G B♭ D♭ E" },
        { chord: "Gm7♭5", left: "G", right: "F B♭ D♭ F" },
        { chord: "C7♭9", left: "C", right: "B♭ D♭ E G" },
        { chord: "F9", left: "F", right: "G A C E♭ G, then A C E♭ G an octave up" },
        { chord: "B♭7sus", left: "B♭", right: "A♭ B♭ C E♭" },
        { chord: "B♭7", left: "low B♭", right: "A♭ C D F" },
      ],
      notes: [
        "It starts like the pre-chorus. In bar 4 the bass walks up C D E♭ E, one chord per beat, back to Fm7.",
        "In the last four bars he sings the synth line and his right hand moves up the keyboard. Only the right-hand notes that can be read are written there, so a rest doesn’t mean he stops. For full chords, use the chorus.",
        "In those bars G5 and F5 are clear and D5 is likely.",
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
