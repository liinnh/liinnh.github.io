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
      notes: [
        "Swing the sixteenths to match the triplets.",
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
      notes: [
        "Share the notes between the hands however is comfortable. The middle octave is a guess.",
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
