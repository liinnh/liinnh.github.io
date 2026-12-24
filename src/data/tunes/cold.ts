import { piano, quietTempo } from "../../lib/abc";
import type { Tune } from "../tune";

// 12/8: tempos count dotted quarters
const inTwelve = (abc: string) => abc.replace("M:4/4", "M:12/8").replace(/1\/4=/g, "3/8=");

// Verse: three notes going up, then the top one rings
const up = (notes: string, top: string) => `${notes}${top}- ${top}3`;
const fmaj7 = { rh: `"Fmaj7"${up("Ac", "e")}`, lh: "[F,A,CE]6" };
const fsharp = { rh: `"F#m7b5"${up("Ac", "e")}`, lh: "[^F,A,CE]6" };

// Chorus: both hands walk up C, the bass drops to B♭, then the same over A and A♭
const cToF = {
  rh: `"C/G"Gce- "C7/Bb"e2"Fmaj9/A"G ce-"Fm6/Ab"e- e3 |`,
  lh: `[G,C]E2- [_B,E]2A, CF_A,- A,-[A,D]2 |`,
};

export const cold: Tune = {
  id: "cold",
  title: "Cold",
  artist: "Lawrence",
  bpm: 62,
  video: {
    youtubeId: "h3zpEvRVqpc",
    credit: "Lawrence Piano Tutorial Breakfast Part Two",
  },
  parts: [
    {
      id: "verse",
      title: "Verse",
      start: 1939,
      end: 1955,
      abc: inTwelve(
        piano(
          58,
          `[V:RH] ${fmaj7.rh} ${fsharp.rh} | ${fmaj7.rh} ${fsharp.rh} |
[V:LH] ${fmaj7.lh} ${fsharp.lh} | ${fmaj7.lh} ${fsharp.lh} |
[V:RH] ${fmaj7.rh} "Em7"${up("GB", "d")} | "D9"${up("^FA", "e")}- e6 |]
[V:LH] ${fmaj7.lh} [E,G,B,D]6 | [D,^F,A,C]12 |]
`,
          "",
          "C",
        ),
      ),
    },
    {
      id: "chorus",
      title: "Chorus",
      start: 2071,
      end: 2090,
      abc: inTwelve(
        piano(
          66,
          `[V:RH] ${cToF.rh}
[V:LH] ${cToF.lh}
[V:RH] ${cToF.rh} "C/G"Gce- "C7/Bb"e2"F/A"{_A}=A cf2- f3 |
[V:LH] ${cToF.lh} [G,C]E2- [_B,E]2A, CF2- F_A,G, |
[V:RH] [Q:"Slowing down" 1/4=48] "F#dim"Ac^f- f3 "F"Ac=f- f${quietTempo(24)}"Fm6"!fermata![_Acd]2 | ${quietTempo(66)}"F"{_A}[C=Ac]12 |]
[V:LH] ${quietTempo(48)}^F,A,C- C3 =F,A,C- C-${quietTempo(24)}C2 | ${quietTempo(66)}{C,,}[F,,,F,,]12 |]
`,
          "",
          "C",
        ),
      ),
    },
  ],
};
