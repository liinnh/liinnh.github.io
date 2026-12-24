import { piano } from "../../lib/abc";
import { swing16 } from "../../lib/ornaments";
import type { Tune } from "../tune";

// The run is shared: the left thumb plays the Eb before it and the Eb that ends it.
const riff = {
  rh: `zF//_d//B/ [Ac][Ac] F//d//B/[Ac] [Ac]/[_GB-]/[=GB]`,
  lh: ` z3/4E// zz3/4E// z3/4E//z z3/2`,
};
// Low notes. The first is tied over the bar line; the second needs its own flat to play right.
const low = { eb: "[E,,,E,,]/", db: "[_D,,,_D,,]/", ab: "A,,,/" };

const push = (note: string) => `${note}-`;
const hits = (note: string) => `${note}${note}`;

export const homesick: Tune = {
  id: "homesick",
  title: "Homesick",
  artist: "Lawrence",
  bpm: 86,
  video: {
    youtubeId: "YiZAZcqyDss",
    credit: "Lawrence Piano Tutorial Breakfast Part One",
  },
  parts: [
    {
      id: "riff",
      title: "Riff",
      start: 1438,
      end: 1454,
      voicings: [
        { chord: "Run", left: "E♭ (thumb), start and end", right: "F, D♭, B♭ in turn" },
        { chord: "A♭/E♭", left: "E♭ (thumb)", right: "A♭ C" },
        { chord: "E♭", left: "E♭ (thumb)", right: "G♭ B♭, then G B♭" },
        { section: "Low notes (bars 3 to 6)" },
        { chord: "E♭", left: "low E♭ octave", right: "the riff" },
        { chord: "D♭", left: "low D♭ octave", right: "the riff" },
        { chord: "A♭", left: "low A♭, one note", right: "the riff" },
      ],
      notes: [
        "The left thumb plays every E♭ in the riff, and the right hand plays the rest. Each fast run passes from left to right and back.",
        "From bar 3 the left hand jumps down for two low hits, the first a sixteenth before the bar line, then back up for the next E♭. The E♭ and D♭ octaves are out of the picture, so they are read from the sound, and the upper D♭ is a guess.",
        "The runs are even. The other off-beat sixteenths swing hard, close to a triplet, as on the record. The score writes them straight and the player swings them. He stops after the first chord of bar 6.",
      ],
      abc: piano(
        86,
        `${swing16(0.66)}[V:RH] ${riff.rh} | ${riff.rh} |
[V:LH] z/E/${riff.lh}E/- | E/E/${riff.lh}${push(low.eb)} |
[V:RH] "Eb"${riff.rh} | "Eb"${riff.rh} |
[V:LH] ${hits(low.eb)}${riff.lh}${push(low.eb)} | ${hits(low.eb)}${riff.lh}${push(low.db)} |
[V:RH] "Db"${riff.rh} | "Ab"zF//_d//B/ [Ac]2 z4 |]
[V:LH] ${hits(low.db)}${riff.lh}${push(low.ab)} | ${hits(low.ab)} z z2 z4 |]
`,
        "",
        "Eb",
      ),
    },
    {
      id: "slow",
      title: "Riff, slowed down",
      start: 1433,
      end: 1438,
      voicings: [
        { chord: "Run", left: "E♭ (thumb), start and end", right: "F, B♭, D♭, B♭ in turn" },
        { chord: "A♭/E♭", left: "E♭ (thumb)", right: "A♭ C" },
        { chord: "E♭", left: "E♭ (thumb)", right: "G♭ B♭, then G B♭" },
      ],
      notes: [
        "The slow run has one more note: B♭ comes before and after D♭. At full speed the first B♭ drops out.",
        "He plays this freely, speeding up in the second run, so use it for the notes and the hands. For the rhythm, use the full-speed version.",
      ],
      abc: piano(
        80,
        `[V:RH] z/F/B/_d/ B/z/[Ac] [Ac]z/F/ B/d/B/z/ | [Ac][Ac] [_GB-]/[=GB]/z z4 |]
[V:LH] E/z3/2 z/E/z zE/z/ z3/2E/ | z2 zE- E2 z2 |]
`,
        "",
        "Eb",
      ),
    },
  ],
};
