import { eighths, piano, quietTempo } from "../../lib/abc";
import { tremolo } from "../../lib/ornaments";
import type { Tune } from "../tune";

const chorusCm = `"Cm7"[EGBd][EGBd] [EGBd][EGBd] [EGBd][EGBd] [EGBd][EGBd]`;
const chorusFsus = `"Fsus"[EGBd][EGBd] [EGBd][EGBd] [EGBc][EGBc] [EGB-c-][EGBc]`;

// Lower voicings he uses in the verse and pre-chorus
const lowCm = "[G,B,E]";
const lowBb = "[A,CDF]";
const lowG = "[_A,=B,DF]2 [A,B,DF]2 [A,B,DF]2 [A,B,DF]2";
const push = `${lowCm}2${lowCm}2 z${lowCm}3`;

const bridgeLoop = {
  rh: `"Cm7"z2 [EGBd][EGBd] [EGBd][EGBd] [EGBd]z | "Dm7"[FAcf][FAcf] [FAcf]z "G7#5"[F=Be][FBe] [FBe]z |`,
  lh: `[C,,C,]4 z2 z[_D,,_D,] | [=D,,=D,]3[_G,,,_G,,] [=G,,,=G,,]3[=B,,,=B,,] |`,
};

export const probablyUp: Tune = {
  id: "probably-up",
  title: "Probably Up",
  artist: "Lawrence",
  bpm: 95,
  video: {
    youtubeId: "SeWL7tO2AJA",
    credit: "Lawrence Piano Tutorial Living Room Part One",
  },
  parts: [
    {
      id: "intro-to-pre-chorus",
      title: "Intro, verse, and pre-chorus",
      start: 137,
      end: 204,
      notes: [
        "The left-hand rhythm in the verse and pre-chorus is approximate.",
      ],
      abc: piano(
        55,
        `[V:RH] [P:Intro] "Cm7"!arpeggio![EGB]2 (3:2:3[gg']2[dd']2[Gg]2- (3:2:4[Gg]DE/=E/ | "F7"(3:2:2F2{c}d c2- c"F7"[Ec] "E7"[=D=B]"Eb7"[_D_B] |
[V:LH] !arpeggio![C,E,G,B,]8 | !arpeggio![F,A,CE]4- [F,A,CE][F,,F,] [=E,,=E,][_E,,_E,] |
[V:RH] "Dm7"[CFAc]2 (3:2:2z2[ff']- (3:2:2[ff']2F (3:2:4{c}d/f/gf | [Q:"Moving ahead" 1/4=88] "G7b9"${tremolo("_A", "_a")} ${tremolo("G", "g")} ${tremolo("F", "f")} ${tremolo("_E", "_e")} |
[V:LH] [D,,D,]2 !arpeggio![D,F,A,C]6 | ${quietTempo(88)}[F,_A,=B,D]2 [F,A,B,D]2 [F,A,B,D]2 [F,A,B,D]2 |
[V:RH] [Q:"In time" 1/4=95] "Em7b5"${eighths("[=EGBd]", 8)} | ${eighths("[=EGBd]", 8)} |
[V:LH] ${quietTempo(95)}[=E,G,B,D]8 | [=E,G,B,D]8 |
[V:RH] "Fsus"${eighths("[EGBd]", 4)} ${eighths("[EGBc]", 4)} | ${eighths("[EGBd]", 6)} [EGBc][EGBc] |
[V:LH] [F,,F,]8 | [F,,F,]8 |
[V:RH] [P:Verse] "Bbmaj9"${lowBb}4 z2 ${lowBb}2 | "Dm7"[A,CF]4 [A,CF]2 "Dbm7"[_A,=B,=E]2 |
[V:LH] B,,,4 z2 B,,,C,, | D,,4 D,,2 _D,,2 |
[V:RH] "Cm7"${lowCm}2 z2 z${lowCm}3 | "Fsus"${lowCm}4 ${lowCm}2 ${lowCm}2 |
[V:LH] C,,4 C,C,, zC, | F,,3F,,- F,,4 |
[V:RH] "Bbmaj9"${lowBb}4 z2 ${lowBb}2 | "Dm7"[A,CF]4 [A,CF]2 "Dbm7"[_A,=B,=E]2 |
[V:LH] B,,,4 z2 B,,,C,, | D,,4 D,,2 _D,,2 |
[V:RH] "Cm7"${lowCm}4 z2 ${lowCm}2 | "Fsus"${lowCm}2 ${lowCm}2 ${lowCm}4 |
[V:LH] C,,4 z2 zC, | F,,4 z2 =B,,,2 |
[V:RH] [P:Pre-chorus] "Cm7"${push} | "Fsus"${push} |
[V:LH] C,,3C, zC,, C,,2 | F,,3F,, zF,,3 |
[V:RH] "Bbmaj9"${lowBb}2 ${lowBb}6 | "G7b9"${lowG} |
[V:LH] B,,,2 B,,,2 B,,,B,,, B,,,A,,, | G,,,6 =B,,,2 |
[V:RH] "Cm7"${push} | "Fsus"${push} |
[V:LH] C,,3C, zC,, C,2 | F,,4 zF,,3 |
[V:RH] "Bbmaj9"${lowBb}2 ${lowBb}6 | "G7b9"${lowG} |]
[V:LH] B,,,2 B,,,2 B,,,2 B,,,2 | G,,,6 z[=B,,,=B,,] |]
`,
        "Freely",
      ),
    },
    {
      id: "chorus",
      title: "Chorus",
      start: 203,
      end: 219,
      notes: [
        "Play the off-beat chords softer.",
        "The B before beat 1 sits somewhere between “4 e” and “4 and”.",
      ],
      abc: piano(
        95,
        `[V:RH] z | ${chorusCm} | ${chorusFsus} |
[V:LH] [=B,,,=B,,] | [C,,C,]2 z2 z2 z/[=B,,,=B,,]/[C,,C,] | F,,2 z2 z2 z F,, |
[V:RH] "Bbmaj9"[FAcd][FAcd] [FAcd][FAcd] [FAcd][FAcd] [FA-c-d-][FAcd] | "G7b9"[F_A=Bd][FABd] [FABd][FABd] [FABd][FABd] [FABd][FABd] |
[V:LH] B,,,2 z2 z4 | G,,,2 z2 z2 z [=B,,,=B,,] |
[V:RH] ${chorusCm} | ${chorusFsus} | "Bb"z8 |]
[V:LH] [C,,C,]2 z2 z2 z/[=B,,,=B,,]/[C,,C,] | F,,2 z2 z2 z F,, | B,,,2 z2 z4 |]
`,
      ),
    },
    {
      id: "bridge",
      title: "Bridge",
      start: 324,
      end: 341,
      abc: piano(
        95,
        `[V:RH] ${bridgeLoop.rh}
[V:LH] ${bridgeLoop.lh}
[V:RH] ${bridgeLoop.rh}
[V:LH] ${bridgeLoop.lh}
[V:RH] "Cm7"[EGBd]2 z"Bb/D"[FBc]3 "Eb"[EGB]2 | "Edim7"[_DGB]2 "Fsus"z[EGB] [EGB][EGB] [EGB]2 |]
[V:LH] [C,,C,]4 [D,,D,]2 [E,,E,]2 | [=E,,=E,]2 [F,,F,]2 [F,,F,]2 [F,,F,]2 |]
`,
      ),
    },
    {
      id: "outro",
      title: "Last chorus and outro",
      start: 389,
      end: 422,
      abc: piano(
        95,
        `[V:RH] "Cm7"${eighths("[EGBd]", 8)} | "Fsus"${eighths("[EGBd]", 4)} ${eighths("[EGBc]", 4)} |
[V:LH] [C,,C,]6 C,,C, | [F,,,F,,]8 |
[V:RH] "Dm7"${eighths("[FAcd]", 8)} | "G7b9"${eighths("[F_A=Bd]", 8)} |
[V:LH] D,,8 | [G,,,G,,]8 |
[V:RH] "Em7b5"${eighths("[=EGBd]", 8)} | ${eighths("[=EGBd]", 8)} |
[V:LH] [=E,,=E,]2 [E,,E,]6 | [=E,,=E,]2 [E,,E,]6 |
[V:RH] "Fsus"${eighths("[EGBd]", 8)} | [EGBd][EGBd] ${eighths("[EGBc]", 6)} | "Cm7"[EGBd]8 |]
[V:LH] [F,,,F,,]4 [F,,,F,,]2 [F,,,F,,]2 | [F,,,F,,]8 | [C,,C,]8 |]
`,
      ),
    },
  ],
};
