import { piano, quietTempo } from "../../lib/abc";
import { pedal, rollSpeed, swing16 } from "../../lib/ornaments";
import type { Tune } from "../tune";

// Right-hand chords of the groove. They land alone, on beats 2 and 4.
const gm7 = "[F,B,DF]z";
const bbmaj9 = "[A,CDF]z";
const a7 = "[G,^C=E]z";
const c7 = "[B,EG]"; // E is already natural: this follows A7 in the bar

// C7 where he starts on D and moves up to E
const slide = (e: string) => `[B,-DG-]/[B,${e}G]/`;

// Left hand: low note on the beat, then the octave above
const lowHigh = (low: string, high: string) => `(3:2:2${low}${high}2 z2`;
const grooveLh = {
  first: `${lowHigh("G,,,", "G,,")} ${lowHigh("B,,,", "B,,")} |`,
  second: `${lowHigh("A,,,", "A,,")} (3:2:2C,,C,2`,
};

export const getBusy: Tune = {
  id: "get-busy",
  title: "Get Busy",
  artist: "Sean Paul, as covered by Lawrence",
  bpm: 100,
  video: {
    youtubeId: "SeWL7tO2AJA",
    credit: "Lawrence Piano Tutorial Living Room Part One",
  },
  parts: [
    {
      id: "pre-chorus-and-groove",
      title: "Pre-chorus and groove",
      start: 2782,
      end: 2809,
      voicings: [
        { section: "Pre-chorus" },
        { chord: "Gm", left: "G", right: "B♭ D G" },
        { chord: "Fm7", left: "F", right: "A♭ C E♭ A♭" },
        { chord: "F♯dim7", left: "F♯", right: "A C E♭ F♯" },
        { chord: "D+", left: "D", right: "D F♯ B♭ D" },
        { chord: "E♭maj9", left: "E♭", right: "D F G B♭" },
        { chord: "Cm7", left: "C", right: "E♭ G B♭" },
        { chord: "A♭maj9", left: "A♭", right: "B♭ C E♭ G" },
        { section: "Groove" },
        { chord: "Gm7", left: "low G, then G above", right: "F B♭ D F" },
        { chord: "B♭maj9", left: "low B♭, then B♭ above", right: "A C D F" },
        { chord: "A7", left: "low A, then A above", right: "G C♯ E" },
        { chord: "C7", left: "low C, then C above", right: "B♭ E G" },
      ],
      notes: [
        "He plays the pre-chorus slowly at 44:23. At 44:52 he starts the bass an octave lower and holds the last chord, with A♭ in octaves.",
        "In the groove the left hand has beats 1 and 3 and the right hand has short chords on 2 and 4. The upper bass note is softer.",
        "He goes around the groove four times and pauses after the first. Two times are written here. The F that leads back to G is only in one of them.",
      ],
      abc: piano(
        94,
        `[V:RH] [P:Pre-chorus] "Gm"[B,DG]2 "Fm7"[_A,CE_A]2 "F#dim7"[=A,CE^F]2 "D+"[D^FBd]2 | "Ebmaj9"[DFGB]2 "Cm7"[EGB]2 "Abmaj9"[B,CEG]z z2 |
[V:LH] G,2 F,2 ^F,2 D,2 | E,2 C,2 _A,,z z2 |
[V:RH] [P:Groove] [Q:1/4=100]"Gm7"z2 ${gm7} "Bbmaj9"z2 ${bbmaj9} | "A7"z2 ${a7} "C7"z2 ${c7}F, |
[V:LH] ${quietTempo(100)}${grooveLh.first} ${grooveLh.second} zF,, |
[V:RH] "Gm7"z2 ${gm7} "Bbmaj9"z2 ${bbmaj9} | "A7"z2 ${a7} "C7"z2 ${c7}z |]
[V:LH] ${grooveLh.first} ${grooveLh.second} z2 |]`,
        "",
        "Gm",
      ),
    },
    {
      id: "walking-bass",
      title: "Groove with the bass walking down",
      start: 2820,
      end: 2831,
      voicings: [
        { section: "First time" },
        { chord: "Gm", left: "G", right: "G B♭ D G" },
        { chord: "B♭maj9", left: "B♭", right: "A C D F" },
        { chord: "A7", left: "A", right: "G C♯ E" },
        { chord: "C7", left: "C", right: "B♭ E G" },
        { section: "Second time" },
        { chord: "Gm7", left: "G", right: "F B♭ D F" },
        { chord: "B♭maj7", left: "F", right: "A B♭ D F" },
        { chord: "C7", left: "E, then D and C", right: "B♭ E G" },
      ],
      notes: [
        "The second time, the bass walks down from G to C and C7 comes in early, over the E. This is his guess at what the band’s bass player does.",
        "In each C7 he hits D first and moves it up to E, while B♭ and G stay down.",
        "He reaches the last C7 a beat late because of the extra Cs. To loop it, play that chord on beat 4 of bar 4.",
      ],
      abc: piano(
        100,
        `[V:RH] "Gm"z2 [G,B,DG]z "Bbmaj9"z2 ${bbmaj9} | "A7"z2 ${a7} "C7"z2 ${slide("E")}z |
[V:LH] G,,2 z2 B,,2 z2 | A,,2 z2 C,2 z2 |
[V:RH] "Gm7"z2 ${gm7} "Bbmaj7/F"z2 [A,B,DF]z | "C7/E"z2 ${slide("=E")}z z4 | "C7"${slide("=E")}z z2 z4 |]
[V:LH] G,,2 z2 F,,2 z2 | =E,,2 z2 D,,2 C,,C,, | [C,,,C,,]z z2 z4 |]`,
        "",
        "Gm",
      ),
    },
    {
      id: "hits",
      title: "The hits",
      start: 2769,
      end: 2779,
      voicings: [
        { chord: "G and A♭", left: "octaves", right: "octaves" },
        { chord: "D and F", left: "single notes", right: "single notes" },
      ],
      notes: [
        "Both hands play the same line, with no chords. In bar 3 the right hand drops to single notes.",
        "The runs into beats 4 and 1 are triplets, and the sixteenths swing to match them.",
        "He comes back in a beat early in bar 2. The full bar is written here.",
      ],
      abc: piano(
        102,
        `${swing16(0.66)}[V:RH] z2 z[G,G] (3[G,G][G,G][G,G] [_A,_A]2 | [G,G]2 z2 zD, (3F,D,F, |
[V:LH] z2 z[G,,,G,,] (3[G,,,G,,][G,,,G,,][G,,,G,,] [_A,,,_A,,]2 | [G,,,G,,]2 z2 zD,, (3F,,D,,F,, |
[V:RH] G,>G, z/D,/G, G,>G, z/D,/G, | G,>G, z[G,G] (3[G,G][G,G][G,G] [_A,_A]2 | [G,G]2 z2 z4 |]
[V:LH] [G,,,G,,]>[G,,,G,,] z/D,,/[G,,,G,,] [G,,,G,,]>[G,,,G,,] z/D,,/[G,,,G,,] | [G,,,G,,]>[G,,,G,,] z[G,,,G,,] (3[G,,,G,,][G,,,G,,][G,,,G,,] [_A,,,_A,,]2 | [G,,,G,,]2 z2 z4 |]`,
        "Swung 16ths",
        "Gm",
      ),
    },
    {
      id: "big-holds",
      title: "Big holds over the solo",
      start: 2836,
      end: 2843,
      voicings: [{ chord: "A♭maj9", left: "A♭ E♭", right: "A♭ B♭ C E♭ G, in three octaves" }],
      notes: [
        "One chord, the last one of the pre-chorus, rolled up the keyboard in about a second and a half. Hold the pedal and let it ring.",
        "He crosses the left hand over the right on the way up, so share the notes however is comfortable. The middle octave is filled in from the pattern.",
      ],
      abc: piano(
        130,
        `${pedal}${rollSpeed(0.038)}[V:RH] "Abmaj9"!arpeggio![_A,B,CEG]2 !arpeggio![_ABceg]2 !arpeggio![_abc'e'g']2 b'2- | !fermata!b'8 |]
[V:LH] !arpeggio![_A,,E,]8- | !fermata![A,,E,]8 |]`,
        "Freely",
        "Gm",
      ),
    },
  ],
};
