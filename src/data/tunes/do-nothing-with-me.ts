import { piano, quietTempo } from "../../lib/abc";
import { swing16 } from "../../lib/ornaments";
import type { Tune } from "../tune";

// Right hand, lowest note first. The key signature covers F♯ C♯ G♯ D♯ A♯.
const bMaj7 = "[F,A,B,D]";
const cDim7 = "[F,=A,=CD]";
const cSharpM9 = "[E,G,B,D]";
const eMinor6 = "[=G,B,CE]";
const gSharpM7 = "[F,G,B,D]";

// An accidental lasts for the bar, so only the first chord of a bar needs it.
const again = (chord: string) => chord.replace(/=/g, "");

// Verse groove, one bar: chords on 1, 2, and the "and" of 3. On C♯m9 he adds one just after beat 4.
const comp = (chord: string) => `${chord}2 .${again(chord)}z z${again(chord)}- ${again(chord)}2`;
const compPlus = (chord: string) => `${chord}2 .${chord}z z${chord}- ${chord}/.${chord}/z`;
// The little finger plays the low note, and the thumb answers an octave up with short notes.
// The last sixteenth can lead into the next chord.
const bass = (low: string, high: string, last = "z") =>
  `${low}3/2.${high}/ z3/2.${again(high)}/ z/.${again(high)}/${again(low)}- ${again(low)}/.${again(high)}/${last}`;

const lowB = bass("B,,,", "B,,");
const lowBToG = bass("B,,,", "B,,", "z/.=G,,/");
const lowCSharp = bass("C,,", "C,", "z/.^E,,/");
const lowFSharp = bass("F,,,", "F,,");

// The two Cdim7 bars each differ a little from the pattern.
const firstCDim = `${cDim7}2 .${again(cDim7)}z z2 ${again(cDim7)}2`;
const firstLowC = "=C,,3/2.=C,/ z3/2.C,/ z/.=G,,/z/.C,/ C,,/.C,/z/.G,,/";
const secondLowC = "=C,,3/2.=C,/ z3/2.C,/ z[C,,C,]- [C,,C,]/.C,/z/.=G,,/";

export const doNothingWithMe: Tune = {
  id: "do-nothing-with-me",
  title: "Do You Wanna Do Nothing with Me?",
  artist: "Lawrence",
  bpm: 94,
  video: {
    youtubeId: "h3zpEvRVqpc",
    credit: "Lawrence Piano Tutorial Breakfast Part Two",
  },
  parts: [
    {
      id: "intro-and-verse",
      title: "Intro and verse",
      start: 1646,
      end: 1688,
      voicings: [
        { chord: "Bmaj7", left: "B octave", right: "F♯ A♯ B D♯" },
        { chord: "Cdim7", left: "C octave", right: "F♯ A C D♯" },
        { chord: "C♯m9", left: "C♯ octave", right: "E G♯ B D♯" },
        { chord: "Em6/F♯", left: "low F♯ octave", right: "G B C♯ E" },
      ],
      notes: [
        "The same four chords go around the whole time. He holds them first, humming the tune, then starts the groove a little faster.",
        "In the verse the little finger plays the low note, and the thumb taps short notes an octave up. A quick G or E♯ leads into some of the chords. The sixteenths have a light swing.",
        "The keys are out of view for most of bars 4 to 6 of the verse, so parts of the left hand there follow the other bars. He stops partway through bar 8, and the score holds the chord.",
      ],
      abc: piano(
        88,
        `${swing16(0.6)}[V:RH] [P:Intro] "Bmaj7"${bMaj7}8 | "Cdim7"${cDim7}8 | "C#m9"${cSharpM9}8 | "Em6/F#"${eMinor6}8 |
[V:LH] [B,,,B,,]8 | [=C,,=C,]8 | [C,,C,]8 | F,,8 |
[V:RH] "Bmaj7"${bMaj7}8 | "Cdim7"${cDim7}8 | "C#m9"${cSharpM9}8 | "Em6/F#"${eMinor6}2 ${again(eMinor6)}2 ${again(eMinor6)}2 z2 |
[V:LH] [B,,,B,,]8 | [=C,,=C,]8 | [C,,C,]8 | [F,,,F,,]6 z2 |
[V:RH] [P:Verse] [Q:"A little faster, light swing" 1/4=94] "Bmaj7"${comp(bMaj7)} | "Cdim7"${firstCDim} |
[V:LH] ${quietTempo(94)}${lowBToG} | ${firstLowC} |
[V:RH] "C#m9"${compPlus(cSharpM9)} | "Em6/F#"${comp(eMinor6)} |
[V:LH] ${lowCSharp} | ${lowFSharp} |
[V:RH] "Bmaj7"${comp(bMaj7)} | "Cdim7"${comp(cDim7)} |
[V:LH] ${lowB} | ${secondLowC} |
[V:RH] "C#m9"${compPlus(cSharpM9)} | "Em6/F#"${eMinor6}2 ${again(eMinor6)}6 |]
[V:LH] ${lowCSharp} | F,,,8 |]
`,
        "",
        "B",
      ),
    },
    {
      id: "pre-chorus",
      title: "End of the verse and pre-chorus",
      start: 1717,
      end: 1750,
      voicings: [
        { section: "End of the verse" },
        { chord: "Em6/F♯, Em6/G", left: "F♯ octave, then G octave", right: "G B C♯ E" },
        { chord: "G♯m7", left: "G♯ octave", right: "F♯ G♯ B D♯" },
        { chord: "B7/A", left: "A octave", right: "B D♯ F♯ B, then the same an octave up" },
        { section: "Pre-chorus" },
        { chord: "E♯m7♭5", left: "E♯ octave", right: "G♯ B D♯" },
        { chord: "E7", left: "E", right: "G♯ B D" },
        { chord: "Em6", left: "E", right: "G B C♯ E" },
        { chord: "A9", left: "A octave", right: "G B C♯ E (doesn’t move)" },
      ],
      notes: [
        "The first bar is the last bar of the verse. The bass walks up in half steps, F♯ G G♯ A, and the A comes an eighth early.",
        "He calls the first pre-chorus chord F half-diminished. It’s written as E♯ to fit the key.",
        "In the clip he plays the first chord, walks the bass alone, then goes back for the other chords and stops to talk. The score is in steady time, so the length of each chord is a best guess.",
      ],
      abc: piano(
        94,
        `[V:RH] "Em6/F#"${eMinor6}6 "Em6/G"${again(eMinor6)}2 | "G#m7"${gSharpM7}6- ${gSharpM7}"B7/A"[B,DFB]- | [B,DFB]4 !arpeggio![Bdfb]4 |
[V:LH] [F,,,F,,]4 [F,,,F,,]2 [=G,,,=G,,]2 | [G,,,G,,]4 [G,,,G,,][G,,,G,,]2[=A,,=A,]- | [=A,,=A,]4 [=A,,,=A,,]4 |
[V:RH] [P:Pre-chorus] "E#m7b5"[G,B,D]8 | "E7"[G,B,=D]8 | "Em6"${eMinor6}8 | "A9"${eMinor6}8 |]
[V:LH] [^E,,^E,]8 | E,8 | E,6 [=G,,,=G,,][^G,,,^G,,] | [=A,,,=A,,]8 |]
`,
        "",
        "B",
      ),
    },
  ],
};
