import { piano, quietTempo } from "../../lib/abc";
import type { Tune } from "../tune";

// Right-hand voicings. The `held` ones are tied over a bar line, so they show no accidental.
const eb = "[G,B,E]";
const bbm7 = "[A,_DF]";
const bbm7Held = "[A,DF]";
const eb9 = "[F,G,B,_DE]";
const eb9Again = "[F,G,B,DE]";
const ab9 = "[G,B,CE]";
const abm6 = "[F,A,_CE]";
const abm6Held = "[F,A,CE]";
const dm7b5 = "[F,A,CD]";
const g7 = "[F,=B,DF]";
const g7Again = "[F,B,DF]";
const cm7 = "[B,EG]";
const cm7Low = "[G,B,E]"; // the E♭ triad, over C
const am7b5 = "[=A,CEG]"; // also F9, over F
const am7b5Held = "[A,CEG]";
const db9 = "[F,A,_DE]";
const db9Held = "[F,A,DE]";
const bbSus = "[A,B,CE]";
const g7NoG = "[=A,DF]"; // over B
const bm7 = "[=A,D^F]";

// Left-hand octaves
const lowBb = "[B,,,B,,]";
const lowAb = "[A,,,A,,]";
const lowG = "[G,,,G,,]";
const lowEb = "[E,,,E,,]";
const lowDb = "[_D,,_D,]";

// The bar pairs that keep coming back, [right hand, left hand]
const toEb9 = [
  `${bbm7Held}3 "Eb9"${eb9}- ${eb9Again}2 ${eb9Again}2`,
  `${lowBb}${lowBb}- ${lowBb}E,,- E,,E,,- E,,2`,
];
const toBbm7 = [
  `"Eb"${eb}2 ${eb}2 ${eb}3 "Bbm7"${bbm7}-`,
  `E,,4- E,,A,, =A,,${lowBb}-`,
];
// The first of these with the thumb adding the E♭ an octave up
const ebPop = `E,,3 E,- E,A,, =A,,${lowBb}-`;
const cadence = [
  `"Cm7"${cm7}4- ${cm7}"Bm7"${bm7}- ${bm7.replace(/[=^]/g, "")}"Bbm7"[_A,_D=F]-`,
  `C,4- C,=B,,- B,,_B,,-`,
];
const cadenceEnd = [`${bbm7Held}3 "Eb9"${eb9}- ${eb9Again}4`, `B,,3 E,,- E,,4`];

export const more: Tune = {
  id: "more",
  title: "More",
  artist: "Lawrence",
  bpm: 128,
  video: {
    youtubeId: "SeWL7tO2AJA",
    credit: "Lawrence Piano Tutorial Living Room Part One",
  },
  parts: [
    {
      id: "intro",
      title: "Intro",
      start: 1712,
      end: 1722,
      voicings: [
        { section: "Hits" },
        { chord: "Fm7", left: "F octave", right: "A♭ B♭ C E♭" },
        { chord: "E♭add9/G", left: "G octave", right: "F B♭ E♭" },
        { chord: "A♭add9", left: "A♭ octave", right: "A♭ B♭ C E♭" },
        { section: "Hits with the horn line on top" },
        { chord: "E♭add9/G", left: "G octave", right: "B♭ E♭ F, then B♭ E♭ G B♭" },
        { chord: "A♭maj9", left: "A♭ octave", right: "B♭ C E♭ G" },
        { section: "Run-down" },
        { chord: "E♭", left: "E♭ B♭ E♭", right: "G B♭, with F rolling into the G" },
        { chord: "F°7", left: "F", right: "F A♭ B D" },
        { chord: "F♯°7", left: "F♯", right: "E♭ F♯ A C" },
        { chord: "Gm7", left: "G", right: "D F B♭" },
        { chord: "B°", left: "B", right: "B D F" },
        { chord: "Cm7", left: "C", right: "B♭ E♭ G" },
        { chord: "Bm7", left: "B", right: "A D F♯" },
        { chord: "B♭m7", left: "B♭", right: "A♭ D♭ F" },
        { chord: "E♭9", left: "low E♭", right: "F G B♭ D♭ E♭" },
        { chord: "A♭maj7", left: "A♭", right: "G C E♭, with B♭ rolling into the C" },
        { chord: "E♭add9/G", left: "G", right: "F B♭ E♭" },
        { chord: "F7", left: "low F", right: "A C E♭" },
        { section: "Buildup" },
        { chord: "B♭sus", left: "B♭ octave", right: "A♭ B♭ C E♭" },
        { chord: "E♭", left: "low E♭", right: "E♭ octave" },
      ],
      notes: [
        "At 27:22 he plays the hits with the horn line on top: E♭ F G, then E♭ B♭ G. Those chords are in the table.",
        "He plays the run-down a little slower than written. Triplets are a best reading of its timing.",
        "The clip stops before the buildup, which is at 31:18. Its last hit is the first chord of the verse, coming in early on the “and” of 4.",
      ],
      abc: piano(
        128,
        `[V:RH] [P:Hits] "Fm7"[A,B,CE]2 "Eb/G"[F,B,E]2 "Ab"[A,B,CE]2 z2 | "Fm7"[A,B,CE]2 "Eb/G"[F,B,E]2 "Ab"[A,B,CE]4 |
[V:LH] [F,,,F,,]2 ${lowG}2 ${lowAb}2 z2 | [F,,,F,,]2 ${lowG}2 ${lowAb}4 |
[V:RH] [P:Run-down] (3"Eb"{F}[GB]2"Fdim7"[FA=Bd]2"F#dim7"[E^F=Ac]2 (3"Gm7"[D=F_B]2"Bdim"[=B,DF]2"Cm7"[_B,EG]2 |
[V:LH] (3[E,B,E]2F,2^F,2 (3G,2=B,,2C,2 |
[V:RH] (3"Bm7"[=A,D^F]2"Bbm7"[_A,_D=F]2"Eb9"[F,G,B,DE]2 (3"Abmaj7"{B,}[G,CE]2"Eb/G"[F,B,E]2"F7"[=A,CE]2 |
[V:LH] (3=B,,2_B,,2E,,2 (3A,,2G,,2F,,2 |
[V:RH] [P:Buildup] "Bbsus"${bbSus}2 ${bbSus}2 ${bbSus}2 ${bbSus}2 | ${bbSus}2 ${bbSus}2 ${bbSus}2 ${bbSus}2 |
[V:LH] ${lowBb}8- | ${lowBb}8 |
[V:RH] ${bbSus}2 ${bbSus}2 ${bbSus}2 ${bbSus}2 | ${bbSus}2 ${bbSus}2 ${bbSus}2 ${bbSus}"Eb"[Ee]- | [Ee]8 |]
[V:LH] ${lowBb}8- | ${lowBb}4- ${lowBb}3 E,,- | E,,8 |]
`,
        "",
        "Eb",
      ),
    },
    {
      id: "verse-chorus",
      title: "Verse and chorus",
      start: 2048,
      end: 2127,
      voicings: [
        { chord: "E♭", left: "low E♭", right: "G B♭ E♭" },
        { chord: "B♭m7", left: "B♭ octave", right: "A♭ D♭ F" },
        { chord: "E♭9", left: "low E♭", right: "F G B♭ D♭ E♭" },
        { chord: "A♭maj9", left: "A♭ octave", right: "G B♭ C E♭" },
        { chord: "A♭m6", left: "A♭ octave", right: "F A♭ C♭ E♭" },
        { chord: "Dm7♭5", left: "low D", right: "F A♭ C D" },
        { chord: "G7", left: "G octave", right: "F B D F" },
        { chord: "Cm7", left: "low C", right: "G B♭ E♭" },
        { chord: "Am7♭5", left: "A octave", right: "A C E♭ G" },
        { chord: "D♭add9", left: "D♭ octave", right: "F A♭ D♭ E♭" },
        { chord: "B♭sus", left: "B♭ octave", right: "A♭ B♭ C E♭" },
        { section: "New in the chorus, over A♭" },
        { chord: "A♭6", left: "A♭ octave", right: "F A♭ C E♭" },
        { chord: "A♭add9", left: "A♭ octave", right: "A♭ B♭ C E♭, then B♭ E♭ G" },
      ],
      notes: [
        "Verse and chorus share the same 16 bars. In the chorus the right hand hits 1, 2, and 3, then the next chord early, on the “and” of 4.",
        "The left hand walks into most changes: A♭ A B♭ into B♭m7, C D♭ D into Dm7♭5, and C B B♭ A into Am7♭5.",
        "He stops a few times to talk and to play the horn line. Those gaps are closed here.",
      ],
      abc: piano(
        128,
        `[V:RH] [P:Verse] "Eb"${eb}4- ${eb}3 "Bbm7"${bbm7}- | ${toEb9[0]} |
[V:LH] E,,4- E,,2 A,,${lowBb}- | ${toEb9[1]} |
[V:RH] "Abmaj9"${ab9}2 ${ab9}2- ${ab9}${ab9}- ${ab9}2 | ${ab9}8 |
[V:LH] ${lowAb}4- ${lowAb}${lowAb}- ${lowAb}2 | ${lowAb}8 |
[V:RH] ${toBbm7[0]} | ${toEb9[0]} |
[V:LH] ${ebPop} | ${toEb9[1]} |
[V:RH] "Abmaj9"${ab9}2 ${ab9}4- ${ab9}"Abm6"${abm6}- | ${abm6Held}8 |
[V:LH] ${lowAb}4- ${lowAb}${lowAb}- ${lowAb}${lowAb}- | ${lowAb}8 |
[V:RH] ${toBbm7[0]} | ${toEb9[0]} |
[V:LH] ${ebPop} | ${toEb9[1]} |
[V:RH] "Abmaj9"${ab9}2 ${ab9}2 ${ab9}3 "Dm7b5"${dm7b5}- | ${dm7b5}3 "G7"${g7}- ${g7Again}2 ${g7Again}2 |
[V:LH] ${lowAb}4- ${lowAb}C,, _D,,=D,,- | D,,3 ${lowG}- ${lowG}${lowG}- ${lowG}2 |
[V:RH] "Cm7"${cm7Low}2 ${cm7Low}2 ${cm7Low}3 "Am7b5"${am7b5}- | ${am7b5Held}4- ${am7b5Held}3 "Dbadd9"${db9}- |
[V:LH] C,,4 C,=B,, _B,,[=A,,,=A,,]- | [A,,,A,,]4- [A,,,A,,]=B,, C,${lowDb}- |
[V:RH] ${db9Held}2 ${db9}4- ${db9Held}"Bbsus"${bbSus}- | ${bbSus}8 |
[V:LH] [D,,D,]2 ${lowDb}4- [D,,D,]${lowBb}- | ${lowBb}8 |
[V:RH] [P:Chorus] ${toBbm7[0]} | ${toEb9[0]} |
[V:LH] ${ebPop} | ${toEb9[1]} |
[V:RH] "Abmaj9"${ab9}2 ${ab9}4- ${ab9}"Ab6"[F,A,CE]- | [F,A,CE]${ab9}- ${ab9}[A,B,CE]- [A,B,CE][B,EG]- [B,EG]2 |
[V:LH] ${lowAb}4- ${lowAb}${lowAb}- ${lowAb}${lowAb}- | ${lowAb}${lowAb}- ${lowAb}2- ${lowAb}${lowAb}- ${lowAb}${lowAb} |
[V:RH] ${toBbm7[0]} | ${toEb9[0]} |
[V:LH] ${lowEb}4 E,,2 =A,,,B,,,- | ${lowBb}3 E,,- E,,E,,- E,,2 |
[V:RH] "Abmaj9"${ab9}2 ${ab9}4- ${ab9}"Abm6"${abm6}- | ${abm6Held}8 |
[V:LH] ${lowAb}3 ${lowAb}- ${lowAb}${lowAb}- ${lowAb}${lowAb}- | ${lowAb}${lowAb}- ${lowAb}2- ${lowAb}3 ${lowBb} |
[V:RH] ${toBbm7[0]} | ${toEb9[0]} |
[V:LH] ${ebPop} | ${lowBb}${lowBb}- ${lowBb}E,,- E,,E,- E,2 |
[V:RH] "Abmaj9"${ab9}2 ${ab9}4- ${ab9}"Dm7b5"${dm7b5}- | ${dm7b5}3 "G7"${g7}- ${g7Again}2 ${g7Again}2 |
[V:LH] ${lowAb}3 ${lowAb}- ${lowAb}C,, _D,,=D,,- | D,,D,,- D,,${lowG}- ${lowG}${lowG}- ${lowG}2 |
[V:RH] "Cm7"${cm7Low}2 ${cm7Low}2 ${cm7Low}3 "Am7b5"${am7b5}- | ${am7b5Held}2 ${am7b5}2- ${am7b5Held}${am7b5Held}- ${am7b5Held}2 |
[V:LH] C,,3 C,- C,=B,, _B,,[=A,,,=A,,]- | [A,,,A,,][=A,,,=A,,]- [A,,,A,,]2- [A,,,A,,][A,,,A,,]- [A,,,A,,][A,,,A,,] |
[V:RH] "Dbadd9"${db9}2 ${db9Held}2- ${db9Held}${db9Held}- ${db9Held}"Bbsus"${bbSus}- | ${bbSus}2 ${bbSus}2- ${bbSus}${bbSus}- ${bbSus}2 |]
[V:LH] ${lowDb}4- [D,,D,][D,,D,]- [D,,D,]${lowBb}- | ${lowBb}8 |]
`,
        "",
        "Eb",
      ),
    },
    {
      id: "second-chorus",
      title: "Second chorus and extension",
      start: 2126,
      end: 2214,
      voicings: [
        { section: "Second chorus" },
        { chord: "Same chords as the chorus", left: "bass an octave lower in places", right: "same voicings" },
        { chord: "G7/B, no G", left: "B", right: "A D F" },
        { section: "Extension" },
        { chord: "Cm7", left: "C", right: "B♭ E♭ G" },
        { chord: "Bm7", left: "B", right: "A D F♯" },
        { chord: "B♭m7", left: "B♭", right: "A♭ D♭ F" },
        { chord: "E♭9", left: "low E♭", right: "F G B♭ D♭ E♭" },
        { chord: "F9", left: "low F", right: "A C E♭ G" },
        { chord: "E♭/B♭", left: "B♭ octave", right: "G B♭ E♭" },
        { chord: "A♭m6/B♭", left: "B♭ octave", right: "C♭ E♭ F A♭" },
      ],
      notes: [
        "In bar 8 the bass walks up A♭ A B♭ B. The chord on top is what he calls G7 without the G, and it leads into the Cm7.",
        "Cm7, Bm7, B♭m7, E♭9 is the cadence he calls classic and gospel. It’s also in the run-down.",
        "He stops to talk about each chord in the extension, so the length of the last three is a guess: two bars each.",
      ],
      abc: piano(
        128,
        `[V:RH] [P:Second chorus] ${toBbm7[0]} | ${toEb9[0]} |
[V:LH] E,,3 ${lowEb}- ${lowEb}A,,, =A,,,B,,,- | B,,,B,,,- B,,,${lowEb}- ${lowEb}${lowEb}- ${lowEb}2 |
[V:RH] "Abmaj9"${ab9}2 ${ab9}2- ${ab9}${ab9}- ${ab9}${ab9}- | ${ab9}${ab9}- ${ab9}${ab9}- ${ab9}${ab9}- ${ab9}2 |
[V:LH] ${lowAb}3 ${lowAb}- ${lowAb}${lowAb}- ${lowAb}${lowAb}- | ${lowAb}${lowAb}- ${lowAb}2- ${lowAb}${lowAb}- ${lowAb}2 |
[V:RH] ${toBbm7[0]} | ${toEb9[0]} |
[V:LH] E,,3 ${lowEb}- ${lowEb}A,,, =A,,,B,,,- | B,,,B,,,- B,,,${lowEb}- ${lowEb}${lowEb}- ${lowEb}2 |
[V:RH] "Abmaj9"${ab9}2 ${ab9}2- ${ab9}${ab9}- ${ab9}${ab9}- | ${ab9}3 "G7/B"${g7NoG}- [A,DF]4 |
[V:LH] ${lowAb}3 ${lowAb}- ${lowAb}${lowAb}- ${lowAb}${lowAb}- | ${lowAb}=A,, _B,,=B,,- B,,4 |
[V:RH] [P:Extension] ${cadence[0]} | ${cadenceEnd[0]} |
[V:LH] ${cadence[1]} | ${cadenceEnd[1]} |
[V:RH] "F9"${am7b5}8- | ${am7b5Held}8 |
[V:LH] F,,8- | F,,8 |
[V:RH] "Eb/Bb"${eb}8- | ${eb}8 |
[V:LH] ${lowBb}8- | ${lowBb}8 |
[V:RH] "Abm6/Bb"[_CEFA]8- | [CEFA]8 |]
[V:LH] ${lowBb}8- | ${lowBb}8 |]
`,
        "",
        "Eb",
      ),
    },
    {
      id: "last-chorus",
      title: "Synth line and last chorus",
      start: 2241,
      end: 2276,
      voicings: [
        { chord: "Synth line", left: "rest", right: "E♭ pentatonic, two octaves down" },
        { chord: "E♭, B♭m7, E♭9, A♭maj9", left: "same bass as the chorus", right: "same as the chorus" },
        { chord: "G7/B, no G", left: "B", right: "A D F" },
        { chord: "Cm7", left: "C", right: "B♭ E♭ G" },
        { chord: "Bm7", left: "B", right: "A D F♯" },
      ],
      notes: [
        "He plays the synth line from memory and says he doesn’t know the real one, so treat it as a sketch.",
        "He runs through the first eight bars quickly while talking. Here they’re in the chorus rhythm.",
        "Listen for the A♭ after each cadence. The first time it’s on the beat, and the last time it’s early, on the “and” of 4.",
      ],
      abc: piano(
        128,
        `[V:RH] [P:Synth line] f/g/e/f/ | c/e/z B/c/z F/G/E/z/ F/E/C/B,/ |
[V:LH] z2 | z8 |
[V:RH] [P:Last chorus] "Eb"${eb}4 ${eb}3 "Bbm7"${bbm7}- | ${bbm7Held}3 "Eb9"${eb9}- ${eb9Again}4 |
[V:LH] ${toBbm7[1]} | ${lowBb}${lowBb}- ${lowBb}E,,- E,,4 |
[V:RH] "Abmaj9"${ab9}4 ${ab9}3 ${ab9}- | ${ab9}3 ${ab9}- ${ab9}4 |
[V:LH] ${lowAb}4- ${lowAb}${lowAb}- ${lowAb}${lowAb}- | ${lowAb}${lowAb}- ${lowAb}${lowAb}- ${lowAb}4 |
[V:RH] "Eb"${eb}4 ${eb}3 "Bbm7"${bbm7}- | ${bbm7Held}3 "Eb9"${eb9}- ${eb9Again}4 |
[V:LH] ${toBbm7[1]} | ${lowBb}${lowBb}- ${lowBb}E,,- E,,4 |
[V:RH] "Abmaj9"${ab9}8- | ${ab9}3 "G7/B"${g7NoG}- [A,DF]4 |
[V:LH] ${lowAb}8- | ${lowAb}3 =B,,- B,,4 |
[V:RH] ${cadence[0]} | ${cadenceEnd[0]} |
[V:LH] ${cadence[1]} | ${cadenceEnd[1]} |
[V:RH] "Abmaj9"${ab9}8 | ${ab9}4 "G7/B"${g7NoG}4 |
[V:LH] ${lowAb}8 | ${lowAb}4 =B,,4 |
[V:RH] ${cadence[0]} | ${bbm7Held}3 "Eb9"${eb9}- ${eb9Again}3 "Abmaj9"${ab9}- |
[V:LH] ${cadence[1]} | B,,3 E,,- E,,3 ${lowAb}- |
[V:RH] ${ab9}8- | ${ab9}8 |]
[V:LH] ${lowAb}8- | ${lowAb}8 |]
`,
        "",
        "Eb",
      ),
    },
    {
      id: "ending",
      title: "Ending",
      start: 2326,
      end: 2374,
      voicings: [
        { section: "Last cadence" },
        { chord: "Cm7", left: "low C", right: "B♭ E♭ G" },
        { chord: "Bm7", left: "low B", right: "A D F♯" },
        { chord: "B♭m7", left: "low B♭", right: "A♭ D♭ F" },
        { chord: "E♭9", left: "E♭ octave", right: "F G B♭ D♭ E♭" },
        { chord: "A♭maj9", left: "A♭ octave", right: "G B♭ C E♭" },
        { chord: "G7/B, no G", left: "low B", right: "A D F" },
        { section: "Slower" },
        { chord: "Cm7", left: "C octave", right: "E♭ G B♭" },
        { chord: "Bm7", left: "B octave", right: "D F♯ A" },
        { chord: "B♭m7", left: "B♭ octave", right: "D♭ F A♭" },
        { chord: "E♭9", left: "low E♭", right: "F G B♭ D♭ E♭" },
        { chord: "F9", left: "F octave", right: "A C E♭ G" },
      ],
      notes: [
        "The big B is where the choir comes in. Hold it as long as you like.",
        "The slow cadence starts higher up, then drops to the usual E♭9. He talks through it, so its rhythm is approximate.",
      ],
      abc: piano(
        128,
        `[V:RH] [P:Last cadence] ${cadence[0]} | ${cadenceEnd[0]} |
[V:LH] C,,4- C,,=B,,,- B,,,_B,,,- | B,,,3 ${lowEb}- ${lowEb}4 |
[V:RH] "Abmaj9"${ab9}8 | ${ab9}4 "G7/B"${g7NoG}4- | [P:Choir] !fermata![A,DF]8 |
[V:LH] ${lowAb}8 | ${lowAb}4 =B,,,4- | !fermata!B,,,8 |
[V:RH] [P:Slower] [Q:1/4=80] "Cm7"[EGB]4- [EGB]"Bm7"[D^F=A]- [DFA]"Bbm7"[_D=F_A]- | [DFA]3 "Eb9"${eb9}- ${eb9Again}3 "F9"${am7b5}- | ${am7b5Held}8 |]
[V:LH] ${quietTempo(80)}[C,,C,]4- [C,,C,][=B,,,=B,,]- [B,,,B,,][_B,,,_B,,]- | ${lowBb}3 E,,- E,,3 [F,,,F,,]- | [F,,,F,,]8 |]
`,
        "",
        "Eb",
      ),
    },
    {
      id: "album-verse",
      title: "Album version of the verse",
      start: 1890,
      end: 1978,
      voicings: [
        { section: "Pianos 1 and 2" },
        { chord: "E♭", left: "E♭ G B♭", right: "E♭ octave" },
        { chord: "B♭m7/F", left: "F A♭ B♭ D♭", right: "E♭ octave" },
        { chord: "E♭7", left: "E♭ G B♭ D♭", right: "E♭ octave" },
        { chord: "A♭maj7/E♭", left: "E♭ G C", right: "E♭ octave" },
        { section: "Fills" },
        { chord: "Bar 1", left: "rest", right: "E♭ pentatonic run, two octaves down" },
        { chord: "Bar 2", left: "rest", right: "the 2 rolling into the 3, then the same shape lower" },
        { chord: "Bars 3 and 4", left: "rest", right: "three-note chords, A♭ down to E♭" },
      ],
      notes: [
        "He says there are three pianos on the album: one repeats this E♭ octave, one plays the chords, and one plays the fills. The first four bars are his way of playing two of them at once.",
        "The fills are three separate ideas, high up over the same chords. He stops between them, so where they go in the bar is up to you.",
      ],
      abc: piano(
        128,
        `[V:RH] [P:Pianos 1 and 2] "Eb"[Ee]2 [Ee]2 [Ee]2 [Ee]2 | [Ee]2 [Ee]2 [Ee]2 [Ee]2 |
[V:LH] [E,G,B,]4- [E,G,B,]3 "^B♭m7"[F,A,B,_D]- | [F,A,B,D]3 "^E♭7"[E,G,B,_D]- [E,G,B,D]4 |
[V:RH] "Abmaj7"[Ee]2 [Ee]2 [Ee]2 [Ee]2 | [Ee]2 [Ee]2 [Ee]2 [Ee]2 |
[V:LH] [E,G,C]8- | [E,G,C]8 |
[V:RH] [P:Fills] f'/g'/f'/e'/ c'/g'/e'/c'/ b/g/f/e/ c/B/z | {f}[gb]z z{B}[ce] {F}[GB]z z2 |
[V:LH] z8 | z8 |
[V:RH] [cea][Beg] [Acf][GBe] [Acf][Beg]/[Acf]/ [GBe][ABe] | [GBe]8 |]
[V:LH] z8 | z8 |]
`,
        "",
        "Eb",
      ),
    },
    {
      id: "horn-line",
      title: "Horn line in the chorus",
      start: 2096,
      end: 2103,
      voicings: [
        { chord: "Horn line", left: "chorus bass", right: "B♭ E♭ G, twice, over the A♭ chord" },
      ],
      notes: [
        "The horns answer in the last two bars of the phrase. He leaves out the chord rhythm there to play it.",
        "He talks and sings over this, so where the horn notes fall in the bar is approximate.",
      ],
      abc: piano(
        128,
        `[V:RH] ${toBbm7[0]} | ${toEb9[0]} |
[V:LH] ${toBbm7[1]} | ${toEb9[1]} |
[V:RH] "Abmaj9"${ab9}2 z"^horns"B, EG- G2 | B,E G4 z2 |]
[V:LH] ${lowAb}8- | ${lowAb}8 |]
`,
        "",
        "Eb",
      ),
    },
    {
      id: "climb",
      title: "Right-hand climb",
      start: 2317,
      end: 2323,
      voicings: [
        { chord: "B♭ buildup", left: "B♭ octave", right: "octaves up the E♭ pentatonic: B♭ C E♭ F G" },
        { chord: "E♭", left: "E♭ octave", right: "G B♭ E♭" },
      ],
      notes: [
        "A way to build excitement over the B♭ before the chorus. The hands take turns, left then right, and the E♭ comes in just before the 1.",
        "At 38:27 he shows the same notes with one hand.",
      ],
      abc: piano(
        128,
        `[V:RH] "Bb"z2 (3[B,B]z[Cc] (3z[Ee]z (3[Ff]z[Gg] | (3z[Bb]z (3[cc']z[ee'] (3z[ff']z (3[gg']z"Eb"[G,B,E]- | [G,B,E]8 |]
[V:LH] (3${lowBb}z${lowBb} (3z${lowBb}z (3${lowBb}z${lowBb} (3z${lowBb}z | (3${lowBb}z${lowBb} (3z${lowBb}z (3${lowBb}z${lowBb} (3z${lowBb}[E,,E,]- | [E,,E,]8 |]
`,
        "",
        "Eb",
      ),
    },
  ],
};
