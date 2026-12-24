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
      notes: [
        "Keep the fast runs even, but swing the other off-beat sixteenths hard, close to a triplet.",
        "The upper D♭ in the bass is a guess.",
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
      notes: [
        "Use this for the notes and the hands. For the rhythm, use the full-speed version.",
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
