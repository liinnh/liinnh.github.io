import { piano } from "../../lib/abc";
import type { Tune } from "../tune";

const ebm7 = "[B,DEG]"; // same notes for Gb6
const dbOverF = "[A,DF]";
const f7 = "[=A,CEF]";
const e7 = "[^G,=B,=D=E]";
const e7again = "[G,B,DE]"; // later in the same bar

const ab7 = "[G,CEG]";
const db7 = "[F,_CDF]";
const b7 = "[=A,^D^F]";
const b7again = "[A,DF]";

// Second time through the chorus, both chords close up around the thumb on Gb
const ebm7low = "[G,B,DE]";
const ab7low = "[G,A,CE]";

const ab7tag = "[G,CEGA]";

const verseTurn = {
  rh: `${dbOverF}3/2"F7"${f7}/ !>!${f7.replace("=", "")}3/2"E7"${e7}/ z/.${e7again}3/2 .!>!${e7again}2`,
  lh: `F,,3/2F,/ z3/2=E,,/ z/=E,E,,/`,
};

export const hotInHerre: Tune = {
  id: "hot-in-herre",
  title: "Hot in Herre",
  artist: "Nelly, as covered by Lawrence",
  bpm: 107,
  video: {
    youtubeId: "SeWL7tO2AJA",
    credit: "Lawrence Piano Tutorial Living Room Part One",
  },
  parts: [
    {
      id: "verse",
      title: "Verse",
      start: 1488,
      end: 1501,
      abc: piano(
        104,
        `[V:RH] "Ebm7".${ebm7}2 !>!${ebm7}3/2"Gb6"${ebm7}/ z/.${ebm7}3/2 !>!${ebm7}3/2"Db/F"${dbOverF}/- | ${verseTurn.rh} |
[V:LH] E,,3/2E,/ z3/2G,,/ z/G,G,,/ z3/2F,,/- | ${verseTurn.lh} z3/2_E,,/- |
[V:RH] "Ebm7"z2 !>!${ebm7}3/2"Gb6"${ebm7}/ z/.${ebm7}3/2 !>!${ebm7}3/2"Db/F"${dbOverF}/- | ${verseTurn.rh} |]
[V:LH] E,,3/2E,/ z3/2G,,/ z/G,G,,/ z3/2F,,/- | ${verseTurn.lh} z2 |]
`,
        "",
        "Ebdor",
        "bass-8",
      ),
    },
    {
      id: "chorus",
      title: "Chorus and tag",
      start: 1501,
      end: 1528,
      notes: [
        "The quieter bass notes are a guess.",
      ],
      abc: piano(
        112,
        `[V:RH] [P:Chorus] "Ebm7"z2 .${ebm7}2 "Ab7"${ab7}${ab7} z/${ab7}/z | "Db7"${db7}2 .[F,CDF]2 "B7"${b7}${b7again} z2 |
[V:LH] E,,3/2E,/ z3/2A,,/ A,,A,, z/A,3/2 | D,,3/2D,/ z3/2=B,,/ B,,B,, z2 |
[V:RH] "Ebm7"z2 .${ebm7low}2 "Ab7"${ab7low}${ab7low} z2 | "Db7"${db7}2 .[F,CDF]2 "B7"${b7}${b7again} z2 |
[V:LH] E,,3/2E,/ z3/2A,,/ A,,A,, z/A,,D,,/ | D,,3/2D,/ z3/2=B,,/ B,,B,, z2 |
[V:RH] [P:Tag] "Ebm7"${ebm7}2 z2 "Ab7"${ab7tag}3/2${ab7tag}/- ${ab7tag}/z/z | z2 "B7"${b7}3/2${b7again}/- ${b7again}/z/z z2 |]
[V:LH] E,,2 E,,/E,3/2 A,,3/2A,,/- A,,/z/z | z3/2=B,,/ B,,3/2B,,/- B,,/z/z z2 |]
`,
        "",
        "Ebdor",
        "bass-8",
      ),
    },
  ],
};
