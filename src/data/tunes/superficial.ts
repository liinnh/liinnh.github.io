import { piano } from "../../lib/abc";
import type { Tune } from "../tune";

// Four sharps: right hand in brackets, left hand a single bass note. One chord fills a bar.
const cSharpMinor = "[B,CEG]";
const eMajor = "[B,DEG]";
const aMajor = "[A,B,CEG]";
const fSharpMinor = "[A,CEG]";
const dSharpMinor = "[^A,CDFG]";
const gSharp = "[F,^B,DFG]";
// The same right hand over F# (F#9) and over A# (A#m7b5).
const fSharpNine = "[^A,CEG]";
// The bar after a tie keeps its accidentals without printing them again.
const tied = (chord: string) => chord.replace(/[=^]/g, "");
const dMajor = "[CEFAc]";

const loop = (label = "") => `[V:RH] ${label}"C#m7"${cSharpMinor}8 | "Emaj7/B"${eMajor}8 | "Amaj9"${aMajor}8 | "F#m9"${fSharpMinor}8 |
[V:LH] C,8 | B,,8 | A,,8 | F,,8 |`;
const aThenE = `[V:RH] "Amaj9"${aMajor}8- | ${aMajor}8 | "Emaj7"${eMajor}8- | ${eMajor}8 |
[V:LH] A,,8- | A,,8 | E,,8- | E,,8 |`;

// Second verse. The first six bars are in five flats, the last two in four sharps.
const secondVerse = `[V:RH] "Dbmaj7"[A,CDF]8 | "Gbm6"[=A,DEG]8 | "Dbmaj7/Ab"[A,CDF]8 | "Eb9"[=G,B,DF]8 |
[V:LH] [D,,D,]8 | [G,,G,]8 | A,,8 | [E,,E,]8 |
[V:RH] "Gbmaj9"[A,B,DF]8 | "Fm7"[A,CE]8 | [K:C#m]"F#m7"[A,CE]8 | "B7"[A,B,DF]8 |]
[V:LH] [G,,D,G,]8 | [F,,F,]8 | [K:C#m][F,,F,]8 | B,,8 |]`;

export const superficial: Tune = {
  id: "superficial",
  title: "Superficial",
  artist: "Lawrence",
  bpm: 108,
  video: {
    youtubeId: "h3zpEvRVqpc",
    credit: "Lawrence Piano Tutorial Breakfast Part Two",
  },
  parts: [
    {
      id: "verse",
      title: "Verse",
      start: 1088,
      end: 1142,
      voicings: [
        { chord: "C♯m7", left: "C♯", right: "B C♯ E G♯" },
        { chord: "Emaj7/B", left: "B", right: "B D♯ E G♯" },
        { chord: "Amaj9", left: "A", right: "A B C♯ E G♯, thumb on A and B" },
        { chord: "F♯m9", left: "F♯", right: "A C♯ E G♯" },
        { chord: "D♯m11", left: "low D♯", right: "A♯ C♯ D♯ F♯ G♯" },
        { chord: "G♯7", left: "G♯", right: "F♯ B♯ D♯ F♯ G♯" },
        { chord: "Emaj7", left: "low E", right: "B D♯ E G♯" },
        { chord: "F♯9", left: "F♯", right: "A♯ C♯ E G♯" },
      ],
      notes: [
        "The right hand hardly moves. Most changes shift one or two fingers while the bass walks down.",
        "He talks over the first D♯m11 and G♯7, and holds the last F♯9. Their lengths are uncertain.",
        "He speeds up and slows down through the lesson. All five scores use one middle tempo, and close the gaps where he talks.",
      ],
      abc: piano(
        108,
        `${loop("[P:Verse]")}
${loop()}
[V:RH] "D#m11"${dSharpMinor}8- | ${tied(dSharpMinor)}8 | "G#7"${gSharp}8- | ${tied(gSharp)}8 |
[V:LH] D,,8- | D,,8 | G,,8- | G,,8 |
${aThenE}
[V:RH] "Amaj9"${aMajor}8 | "F#m9"${fSharpMinor}8 | "D#m11"${dSharpMinor}8 | "G#7"${gSharp}8 |
[V:LH] A,,8 | F,,8 | D,,8 | G,,8 |
${aThenE}
[V:RH] "F#9"${fSharpNine}8- | !fermata!${tied(fSharpNine)}8 |]
[V:LH] F,,8- | !fermata!F,,8 |]`,
        "",
        "C#m",
      ),
    },
    {
      id: "chorus",
      title: "First chorus",
      start: 1168,
      end: 1204,
      voicings: [
        { chord: "C♯m7", left: "C♯", right: "B C♯ E G♯" },
        { chord: "Emaj7/B", left: "B", right: "B D♯ E G♯" },
        { chord: "Amaj9", left: "A", right: "A B C♯ E G♯" },
        { chord: "F♯m9", left: "F♯", right: "A C♯ E G♯" },
        { chord: "G♯7", left: "G♯", right: "F♯ B♯ D♯ F♯ G♯" },
        { chord: "Emaj7", left: "low E", right: "B D♯ E G♯" },
        { chord: "F♯9", left: "F♯", right: "A♯ C♯ E G♯" },
        { chord: "Dmaj9", left: "D below middle C", right: "C♯ E F♯ A C♯" },
      ],
      notes: [
        "Dmaj9 is where the song first leaves its home chords, he says. He compares it to a chord he likes in Alibi.",
        "He talks over the last two chords. The score gives each of them two bars, which is a guess.",
      ],
      abc: piano(
        108,
        `[V:RH] [P:First chorus]"C#m7"${cSharpMinor}8 | "Emaj7/B"${eMajor}8 | "Amaj9"${aMajor}8 | "F#m9"${fSharpMinor}4 "G#7"${gSharp}4 |
[V:LH] C,8 | B,,8 | A,,8 | F,,4 G,,4 |
[V:RH] "Amaj9"${aMajor}8 | "Emaj7"${eMajor}8 | "F#9"${fSharpNine}8- | ${tied(fSharpNine)}8 |
[V:LH] A,,8 | E,,8 | F,,8- | F,,8 |
[V:RH] "Dmaj9"${dMajor}8- | ${dMajor}8 |]
[V:LH] =D,8- | D,8 |]`,
        "",
        "C#m",
      ),
    },
    {
      id: "second-chorus",
      title: "Second chorus",
      start: 1231,
      end: 1260,
      voicings: [
        { chord: "C♯m7", left: "C♯", right: "B C♯ E G♯" },
        { chord: "Emaj7/B", left: "B", right: "B D♯ E G♯" },
        { chord: "A♯m7♭5", left: "A♯", right: "A♯ C♯ E G♯" },
        { chord: "Amaj9", left: "A", right: "A B C♯ E G♯" },
        { chord: "G♯7", left: "G♯", right: "F♯ B♯ D♯ F♯ G♯" },
        { chord: "F♯m9", left: "F♯", right: "A C♯ E G♯" },
        { chord: "D♯m11", left: "low D♯", right: "A♯ C♯ D♯ F♯ G♯" },
      ],
      notes: [
        "The bass now walks down C♯, B, A♯, A, G♯. The new step is A♯.",
        "A♯m7♭5 has the same right hand as F♯9. Only the bass is different.",
        "The last two chords lead back to C♯m7, or to C♯ major for the second verse.",
      ],
      abc: piano(
        108,
        `[V:RH] [P:Second chorus]"C#m7"${cSharpMinor}8 | "Emaj7/B"${eMajor}8 | "A#m7b5"${fSharpNine}8 | "Amaj9"${aMajor}4 "G#7"${gSharp}4 |
[V:LH] C,8 | B,,8 | ^A,,8 | A,,4 G,,4 |
[V:RH] "C#m7"${cSharpMinor}8 | "Emaj7/B"${eMajor}8 | "A#m7b5"${fSharpNine}8 | "F#m9"${fSharpMinor}4 "D#m11"${dSharpMinor}2 "G#7"${gSharp}2 |]
[V:LH] C,8 | B,,8 | ^A,,8 | F,,4 D,,2 G,,2 |]`,
        "",
        "C#m",
      ),
    },
    {
      id: "second-verse",
      title: "Second verse",
      start: 1303,
      end: 1363,
      voicings: [
        { chord: "D♭maj7", left: "D♭ octave", right: "A♭ C D♭ F" },
        { chord: "G♭m6", left: "G♭ octave", right: "A D♭ E♭ G♭" },
        { chord: "D♭maj7/A♭", left: "A♭", right: "A♭ C D♭ F" },
        { chord: "E♭9", left: "E♭ octave", right: "G B♭ D♭ F" },
        { chord: "G♭maj9", left: "G♭ D♭ G♭", right: "A♭ B♭ D♭ F" },
        { chord: "Fm7", left: "F octave", right: "A♭ C E♭" },
        { chord: "F♯m7", left: "F♯ octave", right: "A C♯ E" },
        { chord: "B7", left: "B", right: "A B D♯ F♯" },
      ],
      notes: [
        "He calls this C♯ major. The score writes it as D♭, the same keys with fewer sharps, and goes back to sharps for the last two bars.",
        "F♯m7 is Fm7 moved up a half step. B7 then leads back to C♯m7.",
      ],
      abc: piano(108, secondVerse.replace("[V:RH] ", "[V:RH] [P:Second verse]"), "", "Db"),
    },
    {
      id: "synth-line",
      title: "Synth line",
      start: 1367,
      end: 1393,
      voicings: [
        { chord: "D♭maj7", left: "F A♭ C D♭", right: "melody" },
        { chord: "G♭m", left: "G♭ A D♭", right: "melody" },
        { chord: "E♭7", left: "G B♭ D♭", right: "melody" },
        { chord: "G♭maj9", left: "G♭ A♭ B♭ D♭ F", right: "melody" },
        { chord: "Fm7", left: "F A♭ C E♭", right: "melody" },
        { chord: "F♯m7", left: "F♯ A C♯ E", right: "melody" },
        { chord: "B7", left: "A B D♯ F♯", right: "melody" },
      ],
      notes: [
        "This goes on top of the second verse. The left hand takes the chords up around middle C.",
        "He rolls the chords quickly from the bottom up, and the melody note lands last. Only F♯m7 is struck together.",
        "He stops to find the notes in bar 2 and starts bar 4 again. The score closes those gaps, so the rhythm of bar 2 is a guess.",
      ],
      abc: piano(
        108,
        `[V:RH] [P:Synth line]"Dbmaj7"!arpeggio!F4 A2F2 | "Gbm"{=E}G2=A2 _a2g2 | "Dbmaj7"!arpeggio!f4 A4 | "Eb7"!arpeggio!=G2B2 f4 |
[V:LH] !arpeggio![F,A,CD]8 | !arpeggio![G,=A,D]8 | !arpeggio![F,A,CD]8 | !arpeggio![=G,B,D]8 |
[V:RH] "Gbmaj9"!arpeggio!f4 B4 | "Fm7"{d}e4 A4 | [K:C#m]"F#m7"A2B2 c2e2 | "B7"{f}g4 B4 |]
[V:LH] !arpeggio![G,A,B,DF]8 | !arpeggio![F,A,CE]8 | [K:C#m][F,A,CE]8 | !arpeggio![A,B,DF]8 |]`,
        "",
        "Db",
      ),
    },
  ],
};
