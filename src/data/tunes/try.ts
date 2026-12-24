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
      notes: [
        "The run is too fast to count, so aim for landing on beat 1.",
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
      notes: [
        "Play it straight but a little behind the beat.",
        "The chords before the falling line at the end of the verse are a guess.",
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
      notes: [
        "Play the chord with the small note, then slip up to the real note almost at once. The rest of the chord stays down.",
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
      notes: [
        "In the left hand, play E♭ with the index finger and F with the thumb.",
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
