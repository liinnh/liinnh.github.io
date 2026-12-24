import { piano } from "../../lib/abc";
import type { Tune } from "../tune";

// Right-hand voicings
const g = "[G,B,DG]";
const d = "[A,DFG]";
const am = "[G,A,CEG]";
const c = "[G,CEG]";
const b7 = "[A,B,^DFA]";
const bm = "[A,B,DFA]";

// Chorus bar: beat 1, a rest, then two pushes three sixteenths apart
const chorusBar = (one: string, and: string, push: string) => `${one}2 z2 z${and}- ${and}/${push}3/2`;

// Pre-chorus bars 1 and 2: the chorus rhythm, with the chord again on beat 2
const walkBar = (chord: string, push: string) => `${chord}2 ${chord}3${chord}- ${chord}/${push}3/2`;

const low = {
  g: "[G,,,G,,]",
  a: "[A,,,A,,]",
  ab: "[_A,,,_A,,]",
  b: "[B,,,B,,]",
  c: "[C,,C,]",
  d: "[D,,D,]",
};

export const meAndYou: Tune = {
  id: "me-and-you",
  title: "Me & You",
  artist: "Lawrence",
  bpm: 95,
  video: {
    youtubeId: "YiZAZcqyDss",
    credit: "Lawrence Piano Tutorial Breakfast Part One",
  },
  parts: [
    {
      id: "chorus-plain",
      title: "Chorus, plain chords",
      start: 357,
      end: 370,
      abc: piano(
        95,
        `[V:RH] "G"{^A,}[B,DG]8 | "D"[A,DF]8 | "Am7"${am}8 | "C"{D}${c}8 |]
[V:LH] ${low.g}8 | D,,8 | A,,,8 | C,,8 |]
`,
        "",
        "G",
      ),
    },
    {
      id: "chorus",
      title: "Chorus",
      start: 486,
      end: 499,
      abc: piano(
        95,
        `[V:RH] A,/ | "G"{^A,}${g}2 z2 z/=A,/{^A,}${g} G,/"G/B"${g}3/2 | "Dadd4"${chorusBar(d, d, '"Abdim"[_A,B,DG]')} |
[V:LH] z/ | ${low.g}2 z2 z${low.g}- ${low.g}/B,,,3/2 | ${chorusBar("D,,", "D,,", low.ab)} |
[V:RH] "Am7"${chorusBar(am, am, '"G/B"[G,DG]')} | "C"${c}2 z2 "C/D"${c}${c}- ${c}/${c}3/2 | "G"${g}8 |]
[V:LH] ${chorusBar(low.a, low.a, low.b)} | ${low.c}2 z3/2D,/ D,,D,,- D,,/D,,3/2 | ${low.g}8 |]
`,
        "",
        "G",
      ),
    },
    {
      id: "verse",
      title: "Verse",
      start: 525,
      end: 536,
      abc: piano(
        104,
        `[V:RH] A,/ | "G"{^A,}${g}z z2 z2 ${g}z | "B7"${b7}z z2 z2 [A,B,DFA]2 |
[V:LH] z/ | ${low.g}z z2 z2 ${low.g}z | B,,,z z2 z3/2${low.b}/- ${low.b}2 |
[V:RH] "C"{D}${c}2 ${c}3/2"Am7"${am}/- ${am}2 ${am}2 | "G/D"${g}2 ${g}3/2"Dadd4"${d}/- ${d}2 ${d}2 | "G"[B,DG]8 |]
[V:LH] ${low.c}3/2C,/ ${low.c}3/2${low.a}/- ${low.a}2 ${low.a}2 | D,,3/2D,/- D,/D,D,,/- D,,2 D,,2 | ${low.g}8 |]
`,
        "",
        "G",
      ),
    },
    {
      id: "pre-chorus",
      title: "Pre-chorus",
      start: 538,
      end: 550,
      abc: piano(
        97,
        `[V:RH] "Am7"${walkBar(am, am)} | "Bm7"${walkBar(bm, '"Abdim"[_A,B,D]')} |
[V:LH] ${low.a}4- ${low.a}${low.a}- ${low.a}/${low.a}3/2 | ${low.b}4- ${low.b}${low.b}- ${low.b}/${low.ab}3/2 |
[V:RH] "Am7"${am}2 ${am}3/2"Bm7"${bm}/- ${bm}2 ${bm}2 | "C"[CEG]3/2[CEG]/- [CEG]"C/D"[CEG]- [CEG]4 |]
[V:LH] ${low.a}2- ${low.a}3/2${low.b}/- ${low.b}4 | ${low.c}3/2${low.c}/- ${low.c}${low.d}- ${low.d}4 |]
`,
        "",
        "G",
      ),
    },
  ],
};
