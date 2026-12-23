import { piano } from "../../lib/abc";
import type { Tune } from "../tune";

// Right-hand voicings that keep coming back
const dbmaj7 = "[CFA]";
const abOverC = "[B,EA]";
const bbm7 = "[DFA]";
const bbm7Wide = "[A,DFA]"; // final chorus: A♭ added underneath
const fm7 = "[A,CEA]";

const two = (chord: string) => `${chord}${chord} ${chord}${chord}`; // two beats of eighths
const hammer = (chord: string) => `{E}${chord}`; // E♭ slips up to F

// Chorus groove
const half = `"Abadd9/C"${abOverC}${abOverC} ${abOverC}2`;
const fullHalf = `"Abadd9/C"${two(abOverC)}`;
const chorusPair = {
  rh: `"Dbmaj7"${two(hammer(dbmaj7))} ${half} | "Bbm7"${two(hammer(bbm7))} ${half} |`,
  lh: `D,4 C,4 | B,,4 C,4 |`,
};

// Final chorus
const dbBar = `"Dbmaj7"${two(hammer(dbmaj7))} ${fullHalf}`;
const pushBar = `"Bbm7"${two(bbm7Wide)} ${fullHalf}`;
const walkDown = `z2 "Dbmaj7"${hammer(dbmaj7)}2 "Abadd9/C"${abOverC}2 "Fm7"${fm7}2`;
const lowPush = "[B,,,B,,]4 [C,,C,]4";
const reprise = `"Dbmaj7"${hammer(dbmaj7)}4 "Abadd9/C"${abOverC}4 | "Bbm7"${bbm7}4 "Abadd9/C"${abOverC}4 |`;

export const tryTune: Tune = {
  id: "try",
  title: "Try",
  artist: "Lawrence",
  bpm: 68,
  video: {
    youtubeId: "isPraSi1A3A",
    credit: "Lawrence Piano Tutorial Living Room Part Two",
  },
  parts: [
    {
      id: "intro",
      title: "Intro",
      start: 331,
      end: 341,
      voicings: [
        { chord: "Amaj9", left: "A", right: "B C♯ E G♯" },
        { chord: "Emaj9", left: "E", right: "F♯ G♯ B D♯" },
        { chord: "Bmaj9", left: "B", right: "C♯ D♯ F♯ A♯" },
        { chord: "F♯maj9", left: "F♯", right: "G♯ A♯ C♯ E♯" },
        { chord: "D♭maj9", left: "D♭", right: "E♭ F A♭ C" },
        { chord: "A♭maj9", left: "A♭", right: "B♭ C E♭ G" },
      ],
      notes: [
        "Every chord is the same shape: root in the left hand, then 9, 3, 5, 7 in the right. Roll each one from the bottom up.",
        "The run is A♭ major pentatonic (A♭ B♭ C E♭ F), falling almost three octaves. It’s too fast to count, so aim for landing on beat 1.",
        "In the video he stops to talk after the D♭ chord and again after the run. The score closes the gaps. The last chord is the A♭maj9 he shows at 4:41.",
      ],
      abc: piano(
        68,
        `[V:RH] "Amaj9"!arpeggio![=B,^C=E^G]2 "Emaj9"!arpeggio![^F,^G,B,^D]2 "Bmaj9"!arpeggio![CD^F^A]2 "F#maj9"!arpeggio![G,^A,C^E]2 |
[V:LH] =A,,2 =E,,2 =B,,2 ^F,,2 |
[V:RH] "Dbmaj9"!arpeggio![EFAc]4 c'/4b/4a/4f/4e/4c/4B/4A/4 F/4E/4C/4B,/4A,/4F,/4E,/ | "Abmaj9"!arpeggio![B,CEG]8 |]
[V:LH] D,8 | A,,8 |]
`,
        "",
        "Ab",
      ),
    },
    {
      id: "guitar-lines",
      title: "Guitar lines",
      start: 403,
      end: 430,
      voicings: [
        { chord: "B♭m", left: "rest", right: "F B♭ D♭" },
        { chord: "A♭", left: "rest", right: "E♭ A♭ C" },
        { chord: "B♭m", left: "rest", right: "D♭ F B♭" },
        { chord: "A♭", left: "rest", right: "C E♭ A♭" },
      ],
      notes: [
        "Three guitar parts from the record, squeezed into one hand. Bar 1 is all three together, then each one alone: top, middle, bottom.",
        "The small notes are slides into the note, like a guitar would do.",
        "He talks between the lines. The score closes the gaps.",
      ],
      abc: piano(
        74,
        `[V:RH] [P:All three] "Bbm"{A}[FBd]2 "Ab"[EAc]2 "Bbm"{E}[DFB]2 "Ab"[CEA]2 | [P:Top] d2 {B}c2 {A}B2 A2 |
[V:LH] z8 | z8 |
[V:RH] [P:Middle] {A}B2 A2 {E}F2 E2 | [P:Bottom] {E}F2 E2 D2 {B,}C2 |]
[V:LH] z8 | z8 |]
`,
        "",
        "Ab",
      ),
    },
    {
      id: "chorus-and-verse",
      title: "Chorus and verse",
      start: 759,
      end: 819,
      voicings: [
        { section: "Chorus" },
        { chord: "D♭maj7", left: "D♭", right: "C F A♭" },
        { chord: "A♭add9/C", left: "C", right: "B♭ E♭ A♭" },
        { chord: "B♭m7", left: "B♭", right: "D♭ F A♭" },
        { section: "Verse" },
        { chord: "A♭", left: "A♭ octave, or A♭ E♭", right: "A♭ C E♭" },
        { chord: "Gm7", left: "G F, or low G octave", right: "B♭ D F" },
        { chord: "C7♯5", left: "C", right: "B♭ E A♭" },
        { chord: "Fm7", left: "F", right: "A♭ C E♭ A♭, then without the top A♭" },
        { chord: "A♭/E♭", left: "E♭", right: "A♭ C E♭" },
        { chord: "D♭add9", left: "D♭", right: "F A♭ D♭ E♭" },
        { chord: "A♭maj7", left: "A♭ octave", right: "G C E♭" },
        { chord: "Fm7, A♭/E♭, D♭add9", left: "F A♭ C E♭, then E♭ A♭ C, then D♭ E♭ F A♭", right: "octaves" },
        { chord: "B♭m7", left: "B♭ octave", right: "D♭ F A♭" },
        { chord: "A♭add9/C", left: "C octave", right: "B♭ E♭ A♭" },
      ],
      notes: [
        "Play the full chord on every eighth, straight but a little behind the beat. The small E♭ is a hammer-on: it slips up to F inside each chord while the top A♭ stays put.",
        "In bar 4 of the verse both hands play the guitar lines, an octave apart.",
        "The fill in bar 5 of the verse is soft and he sings over it. The falling line at the end is clear, but the chords before it are a best guess.",
      ],
      abc: piano(
        68,
        `[V:RH] [P:Chorus] ${chorusPair.rh}
[V:LH] ${chorusPair.lh}
[V:RH] ${chorusPair.rh}
[V:LH] ${chorusPair.lh}
[V:RH] ${chorusPair.rh}
[V:LH] ${chorusPair.lh}
[V:RH] "Dbmaj7"${two(hammer(dbmaj7))} ${half} | "Bbm7"${bbm7}${bbm7} ${bbm7}2 "Ab"[CEA]2 "Dbadd9"[F,A,DE]2 |
[V:LH] D,4 C,4 | B,,4 A,,2 z2 |
[V:RH] [P:Verse] "Ab"[A,CE]2 z2 z4 | "Ab"[A,CE]4 "Gm7"[B,=DF][B,DF] "C7#5"[B,=EA]2 |
[V:LH] [A,,,A,,]2 z2 z4 | [A,,E,]4 [G,,F,]2 C,2 |
[V:RH] "Fm7"${fm7}4 [A,CE]2 "Ab/Eb"[A,CE]2 | "Dbadd9"[F,A,DE]2 "Bbm"{A}[FBd]2 "Ab"[EAc]2 "Bbm"{E}[DFB]2 |
[V:LH] F,,6 E,,2 | D,,2 [F,B,D]2 [E,A,C]2 zE,, |
[V:RH] "Ab"[CEA]/"Bbm"[DFB]/"Ab"[CEA] z"Bbm"[DF]/"Ab"[CE]/ [A,CE]/D/C/B,/ A,2 | "Abmaj7"[G,CE]4 "Gm7"[B,=DF]2 "C7#5"[B,=EA]2 |
[V:LH] A,,,2 zB,/A,/ z/F,/E,/D,/ C,2 | [A,,,A,,]4 [G,,,G,,]2 C,,2 |
[V:RH] "Fm7"[Bb]2 [Aa]2 "Ab/Eb"[Gg]2 [Ff]2 | "Dbadd9"[Ee]2 [Dd]2 "Bbm7"${bbm7}2 "Abadd9/C"${abOverC}2 |
[V:LH] [F,A,CE]4 [E,A,C]4 | [D,E,F,A,]4 [B,,,B,,]2 [C,,C,]2 |
[V:RH] [P:Next chorus] "Dbmaj7"${two(hammer(dbmaj7))} ${half} |]
[V:LH] D,4 C,4 |]
`,
        "Behind the beat",
        "Ab",
      ),
    },
    {
      id: "hammer-ons",
      title: "Feel: hammer-ons",
      start: 671,
      end: 701,
      voicings: [
        { chord: "A♭maj7", left: "A♭ octave", right: "G C E♭, with B♭ rolling up to C" },
        { chord: "D♭maj7", left: "D♭", right: "C F A♭, with E♭ rolling up to F" },
        { chord: "B♭m7", left: "B♭", right: "D♭ F A♭, with E♭ rolling up to F" },
      ],
      notes: [
        "A hammer-on is a guitar move. On piano, play the chord with the note below, then slip up to the real note almost at once. The rest of the chord stays down.",
        "The second example is the chorus groove. Nearly every eighth is a full chord, and each D♭maj7 and B♭m7 gets its own hammer-on. He stops halfway through the last bar.",
      ],
      abc: piano(
        68,
        `[V:RH] [P:On the I chord] "Abmaj7"z2 {B,}[G,CE]2 z{B,}[G,CE] z{B,}[G,CE] | z{B,}[G,CE] z{B,}[G,CE] "Gm7"[B,=DF]2 "C7#5"[B,=EA]2 | "Fm7"${fm7}8 |
[V:LH] z2 [A,,,A,,]6- | [A,,,A,,]4 [G,,,G,,]2 C,,2 | [F,,,F,,]8 |
[V:RH] [P:In the chorus] "Dbmaj7"${hammer(dbmaj7)}2 ${hammer(dbmaj7)}${hammer(dbmaj7)} ${fullHalf} | "Bbm7"${two(hammer(bbm7))} ${fullHalf} |
[V:LH] ${chorusPair.lh}
[V:RH] ${dbBar} | "Bbm7"${two(hammer(bbm7))} z4 |]
[V:LH] D,4 C,4 | B,,4 z4 |]
`,
        "Behind the beat",
        "Ab",
      ),
    },
    {
      id: "rocking",
      title: "Feel: rocking I to IV",
      start: 747,
      end: 752,
      voicings: [
        { chord: "A♭ (I)", left: "A♭ E♭", right: "A♭ C E♭" },
        { chord: "D♭/A♭ (IV)", left: "A♭ F", right: "A♭ D♭ E♭" },
      ],
      notes: [
        "Keep the low A♭ held with the little finger, and hold the outside notes of the right hand. Only two notes move: E♭ to F in the left hand (index finger, then thumb) and C to D♭ in the right hand.",
        "He uses it to fill space on the I chord in the verse. He plays it faster here than in the song.",
      ],
      abc: piano(
        89,
        `[V:RH] "Ab"[A,CE]2 "Db/Ab"[A,DE]"Ab"[A,CE] "Db/Ab"[A,DE]"Ab"[A,CE] "Db/Ab"[A,DE]"Ab"[A,CE] |]
[V:LH] [A,,E,]2 F,E, F,E, F,E, |]
`,
        "",
        "Ab",
      ),
    },
    {
      id: "breakdown",
      title: "Breakdown",
      start: 877,
      end: 910,
      voicings: [
        { chord: "A♭/C", left: "C E♭", right: "A♭ C E♭" },
        { chord: "B♭m/D♭", left: "D♭", right: "B♭ D♭ F" },
        { chord: "A♭/E♭", left: "E♭", right: "C E♭ A♭" },
        { chord: "D♭maj7", left: "D♭ A♭", right: "C F A♭" },
        { chord: "A♭add9/C", left: "C A♭", right: "B♭ E♭ A♭" },
        { chord: "B♭m7", left: "B♭ A♭, adding F the second time", right: "D♭ F A♭" },
      ],
      notes: [
        "The pickup walks the bass up C, D♭, E♭. Then beat 1 is empty and the chorus comes in on 2. The same thing happens at bar 5.",
        "Same chorus chords, but sparse and held. The left thumb keeps A♭ going in the middle.",
        "He stops to talk after bar 4. The score closes that gap.",
      ],
      abc: piano(
        66,
        `[V:RH] "Ab/C"[A,CE]"Bbm/Db"[B,DF]"Ab/Eb"[CEA] | z2 "Dbmaj7"${hammer(dbmaj7)}2 "Abadd9/C"${abOverC}4 | "Bbm7"${bbm7}2 ${bbm7}2 "Abadd9/C"${abOverC}2 ${abOverC}2 |
[V:LH] [C,E,]D,E, | z2 [D,A,]2 [C,A,]4 | [B,,A,]4 [C,A,]4 |
[V:RH] "Dbmaj7"${hammer(dbmaj7)}2 ${hammer(dbmaj7)}2 "Abadd9/C"${abOverC}2 ${abOverC}2 | "Bbm7"${bbm7}2 [Gg][Ee] "Ab/C"[Cc][B,B] G,2 |
[V:LH] [D,A,]4 [C,A,]4 | [B,,A,]4 [C,A,]4 |
[V:RH] z2 "Dbmaj7"${hammer(dbmaj7)}2 "Abadd9/C"${abOverC}4 | "Bbm7"${bbm7}2 ${bbm7}2 "Abadd9/C"${abOverC}4 |
[V:LH] z2 [D,A,]2 [C,A,]4 | [B,,F,A,]4 [C,A,]4 |
[V:RH] "Dbmaj7"${hammer(dbmaj7)}2 ${hammer(dbmaj7)}2 "Abadd9/C"${abOverC}2 ${abOverC}2 | "Bbm7"${bbm7}2 ${bbm7}2 "Abadd9/C"${abOverC}2 ${abOverC}2 |]
[V:LH] [D,A,]4 [C,A,]4 | [B,,F,A,]4 [C,A,]2 [C,A,]2 |]
`,
        "",
        "Ab",
      ),
    },
    {
      id: "final-chorus",
      title: "Final chorus and reprise",
      start: 1399,
      end: 1485,
      voicings: [
        { section: "Chorus chords" },
        { chord: "D♭maj7", left: "D♭ octave", right: "C F A♭" },
        { chord: "A♭add9/C", left: "C octave, or just low C", right: "B♭ E♭ A♭" },
        { chord: "Fm7", left: "F, or F octave", right: "A♭ C E♭ A♭" },
        { chord: "B♭m7", left: "B♭ octave", right: "A♭ D♭ F A♭" },
        { section: "New chords" },
        { chord: "C7♯5", left: "C octave", right: "B♭ E A♭" },
        { chord: "A♭/G♭", left: "G♭ octave", right: "A♭ C E♭ A♭ (same as Fm7)" },
        { chord: "Adim7", left: "A octave", right: "A C E♭ G♭" },
        { chord: "Eaug", left: "E", right: "E A♭ C" },
        { chord: "E♭m7", left: "E♭", right: "D♭ G♭ B♭" },
        { chord: "Dm7♭5", left: "D", right: "C F A♭ (same as D♭maj7)" },
        { chord: "D♭/E♭", left: "E♭ octave", right: "D♭ F A♭" },
        { section: "Reprise" },
        { chord: "D♭maj7, A♭add9/C, B♭m7", left: "root and A♭", right: "as in the chorus" },
      ],
      notes: [
        "Straight eighths, full chords. The first bar of each phrase leaves beat 1 empty, then lands on 2.",
        "Watch the bass. It climbs F, G♭, A, B♭ in bars 9 and 10, then steps down E, E♭, D, D♭ in bars 13 and 14, while the right hand barely moves. He calls the E♭m7 “E♭7”, but he plays G♭.",
        "He stops to talk before the reprise and plays it loosely, one chord at a time. It’s shortened here and written in steady time.",
      ],
      abc: piano(
        68,
        `[V:RH] [P:Final chorus] ${walkDown} | ${pushBar} |
[V:LH] z2 [D,,D,]2 C,,2 F,,2 | ${lowPush} |
[V:RH] ${dbBar} | "Bbm7"${two(bbm7Wide)} "Ab/C"[CEA]/[DFB]/[EAc] [FBd]/[EAc]/[DFB]/[CEA]/ |
[V:LH] [D,,D,]4 [C,,C,]4 | [B,,,B,,]4 C,4 |
[V:RH] ${walkDown} | ${pushBar} |
[V:LH] z2 [D,,D,]2 C,,2 F,,2 | ${lowPush} |
[V:RH] ${dbBar} | "Bbm7"${two(bbm7Wide)} "Abadd9/C"${abOverC}${abOverC} "C7#5"[B,=EA]2 |
[V:LH] [D,,D,]4 [C,,C,]4 | [B,,,B,,]4 [C,,C,]2 [C,,C,]2 |
[V:RH] z2 "Fm7"${fm7}2 "Ab/Gb"${fm7}2 "Adim7"[=A,CE_G]2 | ${pushBar} |
[V:LH] z2 [F,,,F,,]2 [_G,,,_G,,]2 [=A,,,=A,,]2 | ${lowPush} |
[V:RH] ${dbBar} | "Bbm7"${two(bbm7Wide)} z4 |
[V:LH] [D,,D,]4 [C,,C,]4 | [B,,,B,,]4 [B,,,B,,]/[C,,C,]/[D,,D,]/[=D,,=D,]/ [E,,E,]/[=E,,=E,]3/ |
[V:RH] z2 "Eaug"[=EAc]2 "Ebm7"[D_GB]2 "Dm7b5"[CFA]2 | "Dbmaj7"${two(hammer(dbmaj7))} "Abadd9/C"${abOverC}2 "Fm7"${fm7}2 |
[V:LH] (3F,,C,,F,,, =E,,2 _E,,2 =D,,2 | [D,,D,]4 C,,2 F,,2 |
[V:RH] z2 "Bbm7"${bbm7Wide}2 "Abadd9/C"${abOverC}2 ${abOverC}${abOverC} | "Dbmaj7"${dbmaj7}2 "Dm7b5"${dbmaj7}2 "Db/Eb"[DFA]2 [DFA]2 |
[V:LH] z2 [B,,,B,,]2 [C,,C,]4 | [D,,D,]2 [=D,,=D,]2 [E,,,E,,]4 |
[V:RH] [P:Reprise] ${reprise}
[V:LH] [D,A,]4 [C,A,]4 | [B,,A,]4 [C,A,]4 |
[V:RH] ${reprise}
[V:LH] [D,A,]4 [C,A,]4 | [B,,,B,,]4 [C,A,]4 |
[V:RH] "Dbmaj7"{E}${dbmaj7}2 z2 z4 |]
[V:LH] [D,A,]2 z2 z4 |]
`,
        "Behind the beat",
        "Ab",
      ),
    },
  ],
};
