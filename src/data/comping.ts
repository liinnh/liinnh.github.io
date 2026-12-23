import { tremolo } from "../lib/tremolo";

// Tunes on /practice/comping. The ABC score drives both the sheet music and the
// player, so fixing a note here fixes it in both places.
export interface TunePart {
  id: string;
  title: string;
  /** Clip start and end, in seconds. */
  start: number;
  end: number;
  voicings: { chord: string; left: string; right: string }[];
  notes: string[];
  abc: string;
}

export interface Tune {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  video: { youtubeId: string; credit: string };
  parts: TunePart[];
}

/** Two-stave piano score: `bars` holds the [V:RH] and [V:LH] lines. */
const piano = (bpm: number, bars: string) => `X:1
M:4/4
L:1/8
Q:1/4=${bpm}
%%MIDI beat 105 95 60 1
%%score {RH LH}
V:RH clef=treble
V:LH clef=bass
K:Bb
${bars}`;

/** `n` repeated eighth-note chords, beamed in pairs. Accidentals show once. */
const eighths = (chord: string, n: number) =>
  Array(n / 2)
    .fill(chord + chord)
    .join(" ")
    .replace(/[_=]/g, (sign, at) => (at < chord.length ? sign : ""));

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

export const tunes: Tune[] = [
  {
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
        id: "intro",
        title: "Intro",
        start: 137,
        end: 164,
        voicings: [
          { chord: "Cm7", left: "C E♭ G B♭", right: "melody" },
          { chord: "F7", left: "F A C E♭", right: "melody" },
          { chord: "F7 E7 E♭7 Dm7", left: "octaves", right: "two notes a sixth apart, sliding down" },
          { chord: "Dm7", left: "D F A C", right: "melody" },
          { chord: "G7♭9", left: "F A♭ B D", right: "octave tremolos: A♭ G F E♭" },
          { chord: "Em7♭5", left: "E G B♭ D", right: "E G B♭ D" },
          { chord: "Fsus", left: "F octave", right: "E♭ G B♭ D, then C on top" },
        ],
        notes: [
          "He talks and stretches the time here, so the rhythm is evened out. The melody is the least certain part.",
          "On G7♭9 the right hand rocks fast between the two notes of each octave, one beat per octave.",
          "Em7♭5 to Fsus is the same move as the outro. It resolves to the B♭ that starts the verse.",
        ],
        abc: piano(
          95,
          `[V:RH] "Cm7"[EGB]4 [gg']2 [dd']2 | z[Gg]4D E=E | "F7"F2 {c}dc- c4 |
[V:LH] [C,E,G,B,]8 | z2 [C,E,G,B,]6 | [F,A,CE]8 |
[V:RH] "F7"[Ec]3/2"E7"[=D=B]/- [DB]"Eb7"[_D_B]- [DB]/"Dm7"[CFAc]3/2- [CFAc]2 | "Dm7"z2 [ff']2 (3Fcd (3fgf |
[V:LH] [F,,F,]3/2[=E,,=E,]/- [E,,E,][_E,,_E,]- [E,,E,]/[D,,D,]3/2- [D,,D,]2 | [D,F,A,C]8 |
[V:RH] "G7b9"${tremolo("_A", "_a")} ${tremolo("G", "g")} ${tremolo("F", "f")} ${tremolo("_E", "_e")} | "Em7b5"${eighths("[=EGBd]", 8)} |
[V:LH] [F,_A,=B,D]2 [F,A,B,D]2 [F,A,B,D]2 [F,A,B,D]2 | [=E,G,B,D]8 |
[V:RH] ${eighths("[=EGBd]", 8)} | "Fsus"${eighths("[EGBd]", 4)} ${eighths("[EGBc]", 4)} | ${eighths("[EGBd]", 6)} [EGBc][EGBc] |]
[V:LH] [=E,G,B,D]8 | [F,,F,]8 | [F,,F,]8 |]
`,
        ),
      },
      {
        id: "verse",
        title: "Verse",
        start: 163,
        end: 184,
        voicings: [
          { chord: "B♭maj9", left: "low B♭", right: "A C D F" },
          { chord: "Dm7", left: "D", right: "A C F" },
          { chord: "D♭m7", left: "D♭", right: "A♭ B E" },
          { chord: "Cm7", left: "C", right: "G B♭ E♭" },
          { chord: "Fsus", left: "F", right: "G B♭ E♭ (doesn’t move)" },
        ],
        notes: [
          "Everything sits lower than in the chorus and leaves more space.",
          "D♭m7 is a passing chord that slides Dm7 back down to Cm7.",
          "Eight bars: the same four-bar pattern twice. The left-hand rhythm is approximate.",
        ],
        abc: piano(
          95,
          `[V:RH] "Bbmaj9"${lowBb}4 z2 ${lowBb}2 | "Dm7"[A,CF]4 [A,CF]2 "Dbm7"[_A,=B,=E]2 |
[V:LH] B,,,4 z2 B,,,C,, | D,,4 D,,2 _D,,2 |
[V:RH] "Cm7"${lowCm}2 z2 z${lowCm}3 | "Fsus"${lowCm}4 ${lowCm}2 ${lowCm}2 |
[V:LH] C,,4 C,C,, zC, | F,,3F,,- F,,4 |
[V:RH] "Bbmaj9"${lowBb}4 z2 ${lowBb}2 | "Dm7"[A,CF]4 [A,CF]2 "Dbm7"[_A,=B,=E]2 |
[V:LH] B,,,4 z2 B,,,C,, | D,,4 D,,2 _D,,2 |
[V:RH] "Cm7"${lowCm}4 z2 ${lowCm}2 | "Fsus"${lowCm}2 ${lowCm}2 ${lowCm}4 |]
[V:LH] C,,4 z2 zC, | F,,4 z2 =B,,,2 |]
`,
        ),
      },
      {
        id: "pre-chorus",
        title: "Pre-chorus",
        start: 183,
        end: 204,
        voicings: [
          { chord: "Cm7", left: "C", right: "G B♭ E♭" },
          { chord: "Fsus", left: "F", right: "G B♭ E♭ (doesn’t move)" },
          { chord: "B♭maj9", left: "low B♭", right: "A C D F" },
          { chord: "G7♭9", left: "low G", right: "A♭ B D F" },
        ],
        notes: [
          "Same chords as the chorus, in the lower voicings.",
          "The right hand hits 1, 2, and the “and” of 3. The left hand fills in between.",
        ],
        abc: piano(
          95,
          `[V:RH] "Cm7"${push} | "Fsus"${push} | "Bbmaj9"${lowBb}2 ${lowBb}6 |
[V:LH] C,,3C, zC,, C,,2 | F,,3F,, zF,,3 | B,,,2 B,,,2 B,,,B,,, B,,,A,,, |
[V:RH] "G7b9"${lowG} | "Cm7"${push} | "Fsus"${push} |
[V:LH] G,,,6 =B,,,2 | C,,3C, zC,, C,2 | F,,4 zF,,3 |
[V:RH] "Bbmaj9"${lowBb}2 ${lowBb}6 | "G7b9"${lowG} |]
[V:LH] B,,,2 B,,,2 B,,,2 B,,,2 | G,,,6 z[=B,,,=B,,] |]
`,
        ),
      },
      {
        id: "chorus",
        title: "Chorus",
        start: 203,
        end: 219,
        voicings: [
          { chord: "Cm7", left: "C octave", right: "E♭ G B♭ D" },
          { chord: "Fsus", left: "F", right: "E♭ G B♭ D, then D drops to C" },
          { chord: "B♭maj9", left: "low B♭", right: "F A C D" },
          { chord: "G7♭9", left: "low G", right: "F A♭ B D (F diminished)" },
        ],
        notes: [
          "The right hand repeats the full chord on every eighth, softer on the off-beats. At the end of the Fsus and B♭maj9 bars, only the bottom notes repeat.",
          "The left hand walks up from B into C. The B before beat 1 sits somewhere between “4 e” and “4 and”.",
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
        voicings: [
          { chord: "Cm7", left: "C octave", right: "E♭ G B♭ D" },
          { chord: "Dm7", left: "D octave", right: "F A C F" },
          { chord: "G7♯5", left: "G octave", right: "F B E♭" },
          { chord: "B♭/D", left: "D octave", right: "F B♭ C" },
          { chord: "E♭", left: "E♭ octave", right: "E♭ G B♭" },
          { chord: "Edim7", left: "E octave", right: "D♭ G B♭" },
          { chord: "Fsus", left: "F octave", right: "E♭ G B♭" },
        ],
        notes: [
          "The left hand slides up a half step into each new bass note.",
          "The walk-up at the end slows down in the video. It’s written in steady time here.",
        ],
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
        voicings: [
          { chord: "Cm7", left: "C octave", right: "E♭ G B♭ D" },
          { chord: "Fsus", left: "low F octave", right: "E♭ G B♭ D, then D drops to C" },
          { chord: "Dm7", left: "D", right: "F A C D" },
          { chord: "G7♭9", left: "low G octave", right: "F A♭ B D" },
          { chord: "Em7♭5", left: "E octave", right: "E G B♭ D" },
        ],
        notes: [
          "The third chord has the same right hand as the chorus, but D in the bass instead of B♭.",
          "Em7♭5 and Fsus last two bars each, then it goes around again.",
          "He stops to talk on Dm7 and G7♭9. The score closes those gaps.",
        ],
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
  },
];
