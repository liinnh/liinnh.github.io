import { piano, quietTempo } from "../../lib/abc";
import { swing16 } from "../../lib/ornaments";
import type { Tune } from "../tune";

/** Show each accidental once per bar, so the shared chords below can spell theirs out. */
const once = (bars: string) => {
  let seen: Record<string, string> = {};
  return bars.replace(
    /"[^"]*"|![^!]*!|\[[A-Z]:[^\]]*\]|[|\n]|([_^=])([A-Ga-g][,']*)/g,
    (token, sign, note) => {
      if (token === "|" || token === "\n") seen = {};
      if (!sign) return token;
      if (seen[note] === sign) return note;
      seen[note] = sign;
      return token;
    },
  );
};

const score = (bpm: number, bars: string, feel = "") => piano(bpm, once(bars), feel, "Eb");

// How late the in-between sixteenths sit in the groove, chorus and bridge
const swing = swing16(0.55);

// Main groove voicings
const eb7 = "[=G,_DE^F]";
const ab7 = "[_G,A,CE]";
const ab7Tied = "[G,A,CE]"; // tied over the bar line, so its G♭ needs no new sign
const db = "[F,A,_D]";
const ebm7 = "[_G,B,_DE]";
const cm7 = "[G,B,CE]";
const f9 = "[=A,CEG]";
const bb7 = "[DAB^c]";
const lowEb = "E,,,";
const ebOctave = "[E,,,E,,]";
const bbOctave = "[B,,,B,,]";
const cOctave = "[C,,C,]";
const abOctave = "[A,,,A,,]";

// The groove: four bars, with G in the bass the first time and A the second.
const groove = {
  rh1: `"Eb7#9"${eb7}2 ${eb7}3/${eb7}/- ${eb7}z/${eb7}/ z3/"Ab7"${ab7}/-`,
  lh1: `${lowEb}3/E,,/- E,,2 z/F,,,3/ z/G,,3/`,
  rh2: `${ab7Tied}2 "Db/Ab"${db}${db} "Ab7"${ab7}3/"Ebm7"${ebm7}/ ${ebm7}${ebm7}`,
  lh2: `z/A,,3/ A,,A,,- A,,3/A,,/ z2`,
  rh3: `"Eb7#9"${eb7}2 ${eb7}${eb7}/z/ z/${eb7}${eb7}/ z/${eb7}/z/"Ab7"${ab7}/-`,
  lh3: `${lowEb}3/E,,/- E,,2 z/G,,3/ z/=A,,3/`,
  rh4: `${ab7Tied}2 "Db/Ab"${db}3/"Ab7"${ab7}/- ${ab7}z/c/ B/_G/!glissando(!E/!glissando)!_D,/`,
  lh4: `z/A,,,3/ A,,2 z/A,,,3/ z2`,
};

// The groove as he plays it behind the chorus. Bars 1 and 3 come out of a slide.
const chorus = {
  rh1: `z3/"Eb7#9"${eb7}/ ${eb7}3/${eb7}/ z3/${eb7}/ z3/"Ab7"${ab7}/-`,
  lh1: `z3/${lowEb}/- ${lowEb}2 z/F,,,3/ z/G,,3/`,
  rh2: `${ab7Tied}2 "Db/Ab"${db}${db}/"Ab7"${ab7}/- ${ab7}3/"Ebm7"${ebm7}/ ${ebm7}/!glissando(!E!glissando)!B,,/`,
  rh4: `${ab7Tied}2 "Db/Ab"${db}${db}/"Ab7"${ab7}/- ${ab7}/${ab7}[_G,CE_G]/- [_G,CE_G]2`,
  rh5: `"Eb7#9"${eb7}3/${eb7}/ ${eb7}3/${eb7}/ z${eb7}/${eb7}/ z3/"Ab7"${ab7}/-`,
  rh6: `${ab7Tied}2 "Db/Ab"${db}${db}/"Ab7"${ab7}/- ${ab7}2 [A,CE_G]z`,
  lh6: `z/A,,3/ A,,A,,- A,,2 z2`,
};

// The hits on the five chord: same rhythm every time
const hits = `"Bb7#9"${bb7}/${bb7}${bb7}/ ${bb7}${bb7}/${bb7}/`;
const hitsBass = (bass: string) => `${bass}/${bass}${bass}/ ${bass}${bass}/${bass}/`;
const stabs = (chord: string) => `${chord}${chord} ${chord}3/${chord}/ z/${chord}${chord}/- ${chord}z`;

const verse = {
  rh: `"Bb7"{_D}[=D-F-][DFB]- [DFB]2 z=D/"Eb/Bb"[EGB]/- [EGB]/z/[EGB]`,
  lh: `[B,,A,]8`,
};

// The band line in sixteenths, split between the hands
const band = {
  rh1: `E,/B,,/z z2 z3/_D,/ z/B,,/_D,/=D,/`,
  rh2: `E,/B,,/z z2 z3/_D,/ z_G,/=G,/`,
  lh: `zE,, z/_G,,/=G,,/A,,/ z/=A,,/B,,/z/ z2`,
};

const line = (notes: string[]) =>
  `${notes[0]}2 ${notes[1]}2 ${notes[2]}2 ${notes[3]}3/${notes[4]}/ | z/${notes[5]}3/ z2 z4 |`;

export const heartburn: Tune = {
  id: "heartburn",
  title: "The Heartburn Song",
  artist: "Lawrence",
  bpm: 92,
  video: {
    youtubeId: "SeWL7tO2AJA",
    credit: "Lawrence Piano Tutorial Living Room Part One",
  },
  parts: [
    {
      id: "groove",
      title: "Main groove",
      start: 767,
      end: 779,
      voicings: [
        { chord: "E♭7♯9", left: "low E♭", right: "G D♭ E♭ F♯" },
        { chord: "A♭7", left: "A♭", right: "G♭ A♭ C E♭" },
        { chord: "D♭/A♭", left: "A♭", right: "F A♭ D♭" },
        { chord: "E♭m7 (passing)", left: "A♭", right: "G♭ B♭ D♭ E♭" },
      ],
      notes: [
        "One chord per bar, E♭7♯9 to A♭7, around and around. A♭7 always lands a sixteenth early, before the bar line.",
        "The bass walks up to A♭ through G the first time and through A the second time.",
        "The last run is a fill. It ends with a quick slide down the black keys into the next E♭.",
      ],
      abc: score(
        92,
        `${swing}[V:RH] ${groove.rh1} | ${groove.rh2} |
[V:LH] ${groove.lh1} | ${groove.lh2} |
[V:RH] ${groove.rh3} | ${groove.rh4} |]
[V:LH] ${groove.lh3} | ${groove.lh4} |]
`,
      ),
    },
    {
      id: "riffs",
      title: "Riffs over the groove",
      start: 786,
      end: 832,
      voicings: [
        { chord: "Horn notes", left: "B♭ D", right: "A♭ C♯ (stacks up to B♭7♯9)" },
        { chord: "Clav run", left: "none", right: "G♭ F E♭ D♭ B♭ A♭, then G♭ E♭ D♭ B♭ A♭ G♭" },
        { chord: "Unison riff", left: "none", right: "B C E♭ G♭ F E♭ D♭ A♭ G♭" },
      ],
      notes: [
        "The horn notes are free: play B♭, A♭, D, C♯ one at a time and let them ring.",
        "The clav run and the unison riff both go over A♭7, in straight sixteenths. The right hand plays the whole clav run, even where it drops into the bass staff.",
        "The clav run is one example of the fills he plays. The whole band plays the unison riff. The score skips the groove he plays in between.",
      ],
      abc: score(
        75,
        `[V:RH] [P:Horn notes] "Bb7#9"z4 A,4- | A,4- [A,^C]4 |
[V:LH] B,,8- | [B,,D,]8 |
[V:RH] [P:Clav run] [Q:1/4=92]"Ab7"${ab7}3/[_D_G]/ G/F/E/_D/ B,/A,/_G,/z/ z2 | z/"Eb7#9"${eb7}3/ z2 z4 |
[V:LH] ${quietTempo(92)}z/A,,3/ z2 z3/E,/ _D,/B,,/A,,/_G,,/ | z8 |
[V:RH] [P:Unison riff] "Ab7"${ab7}2 z/=B,/C/E/ _G/F/E/_D/ A,/_G,/z |]
[V:LH] z/A,,3/ z2 z4 |]
`,
        "Freely",
      ),
    },
    {
      id: "verse",
      title: "Verse into chorus",
      start: 936,
      end: 968,
      voicings: [
        { section: "Verse" },
        { chord: "B♭7", left: "B♭ A♭", right: "D F, then B♭ on top" },
        { chord: "E♭/B♭", left: "B♭ A♭ (held)", right: "E♭ G B♭" },
        { section: "Chorus (new chords)" },
        { chord: "A♭7 (higher)", left: "A♭", right: "G♭ C E♭ G♭, or A♭ C E♭ G♭" },
        { chord: "Fm7", left: "F octave", right: "A♭ C E♭ A♭, then F inside" },
        { chord: "B♭7♯9", left: "low B♭", right: "D A♭ B♭ C♯" },
      ],
      notes: [
        "The verse sits on B♭7, the five chord. Crush D♭ into D on beat 1, and answer with E♭/B♭ at the end of the bar.",
        "The chorus is the main groove for six bars, then Fm7 and B♭7♯9 lead back around. He slides down the black keys into bars 1 and 3.",
        "He sings over this, so the rhythm is the closest reading. Keep the early A♭7 and vary the rest.",
      ],
      abc: score(
        97,
        `${swing}[V:RH] [P:Verse] ${verse.rh} | ${verse.rh} |
[V:LH] ${verse.lh} | ${verse.lh} |
[V:RH] ${verse.rh} | "Bb7"[DFB]4 z2 !glissando(!A3/!glissando)!_D,/ |
[V:LH] ${verse.lh} | ${verse.lh} |
[V:RH] [P:Chorus] ${chorus.rh1} | ${chorus.rh2} |
[V:LH] ${chorus.lh1} | ${groove.lh2} |
[V:RH] ${chorus.rh1} | ${chorus.rh4} |
[V:LH] ${groove.lh3} | ${groove.lh2} |
[V:RH] ${chorus.rh5} | ${chorus.rh6} |
[V:LH] ${groove.lh3} | ${chorus.lh6} |
[V:RH] "Fm7"[A,CEA]2 [A,CEA]3/[A,CFA]/- [A,CFA]2 [A,CEFA]2 | ${hits} z4 |
[V:LH] [F,,,F,,]8 | ${hitsBass("B,,,")} z4 |
[V:RH] "Eb7#9"${eb7}8 |]
[V:LH] ${ebOctave}8 |]
`,
      ),
    },
    {
      id: "band-line",
      title: "Full band line",
      start: 990,
      end: 1000,
      voicings: [
        { chord: "First time", left: "low E♭, G♭ G A♭, A B♭", right: "ends B♭ D♭ D, up to E♭" },
        { chord: "Second time", left: "same", right: "ends B♭ G♭ G, down to E♭" },
      ],
      notes: [
        "One line, down low, split between the hands. The whole band plays it together.",
        "It’s straight sixteenths in groups of three, and most groups start just after the beat.",
        "The second time changes only the last two notes: flat 3, 3, then 1.",
      ],
      abc: score(
        96,
        `[V:RH] z/B,,/_D,/=D,/ | "^First time"${band.rh1} | "^Second time"${band.rh2} |
[V:LH] z2 | ${band.lh} | ${band.lh} |
[V:RH] "^First time"${band.rh1} | E,/B,,/z z2 z4 |]
[V:LH] ${band.lh} | zE,, z2 z4 |]
`,
      ).replace("clef=treble", "clef=bass"),
    },
    {
      id: "bridge",
      title: "Bridge",
      start: 1067,
      end: 1114,
      voicings: [
        { chord: "Cm7", left: "C octave", right: "G B♭ C E♭" },
        { chord: "A♭7", left: "A♭ octave", right: "G♭ A♭ C E♭" },
        { chord: "E♭7♯9", left: "low E♭ octave", right: "G D♭ E♭ F♯" },
        { chord: "F9", left: "F octave", right: "A C E♭ G" },
        { chord: "B♭7♯9", left: "B♭ octave", right: "D A♭ B♭ C♯" },
      ],
      notes: [
        "The horn line goes over the two E♭7♯9 bars. All its notes are black keys: the E♭ minor pentatonic scale. The score skips from there to the full bridge.",
        "From Cm7 to A♭7 the top notes stay put and only the bottom two move.",
        "In the second F9 bar the right hand stops and the left hand walks up in octaves: G, A♭, A, then B♭.",
      ],
      abc: score(
        97,
        `${swing}[V:RH] [P:Horn line] "Eb7#9"zB, _D/E/_G- G/E/B,/D/ E2 | EB, _D/E/_G- G/A/B/G/ E2 |
[V:LH] z8 | z8 |
[V:RH] [P:Bridge] "Cm7"${cm7}2 ${cm7}4 ${cm7}2 | "Ab7"${ab7}2 ${ab7}4 ${ab7}2 |
[V:LH] ${cOctave}2 ${cOctave}2 ${cOctave}2 ${cOctave}2 | z/${abOctave}3/- ${abOctave}3/${abOctave}/- ${abOctave}4 |
[V:RH] "Eb7#9"${eb7}2 ${eb7}2 z3/${eb7}/- ${eb7}/${eb7}/${eb7} | z/${eb7}3/ ${eb7}2 z/${eb7}3/ ${eb7}2 |
[V:LH] ${ebOctave}4 z3/${ebOctave}/- ${ebOctave}2 | z/${ebOctave}3/- ${ebOctave}2 z/${ebOctave}3/- ${ebOctave}2 |
[V:RH] "F9"${f9}2 ${f9}2 z${f9} ${f9}2 | ${f9}2 z2 z4 |
[V:LH] [F,,,F,,]4 z[F,,,F,,]- [F,,,F,,]2 | [F,,,F,,]2 z2 z/[G,,,G,,]${abOctave}/- ${abOctave}/[=A,,,=A,,]3/ |
[V:RH] "Bb7#9"${stabs(bb7)} | ${hits} z4 |]
[V:LH] ${stabs(bbOctave)} | ${hitsBass(bbOctave)} z4 |]
`,
      ),
    },
    {
      id: "outro",
      title: "Outro",
      start: 1140,
      end: 1191,
      voicings: [
        { chord: "Top", left: "none", right: "E♭ D♭ B♭ A♭ G♭ E♭" },
        { chord: "Middle", left: "none", right: "B♭ A♭ G♭ F E♭ C" },
        { chord: "Bottom", left: "none", right: "G♭ F E♭ D♭ C A♭" },
        { chord: "B♭7♯9", left: "B♭ octave", right: "D A♭ B♭ C♯" },
        { chord: "E♭7♯9", left: "low E♭ octave", right: "G D♭ E♭ F♯" },
      ],
      notes: [
        "The outro is the main groove, building, with this three-part vocal line over it. All three parts have the same rhythm.",
        "He scoops into some notes from just below. That’s left out here to keep the lines clear.",
        "After the B♭7♯9 hits, slide down the black keys and land on E♭7♯9. He uses both hands, one following the other. He stops to talk before the slide, and the score closes that gap.",
      ],
      abc: score(
        97,
        `[V:RH] [P:Top] ${line(["e", "_d", "B", "A", "_G", "E"])}
[V:LH] z8 | z8 |
[V:RH] [P:Middle] ${line(["B", "A", "_G", "F", "E", "C"])}
[V:LH] z8 | z8 |
[V:RH] [P:Bottom] ${line(["_G", "F", "E", "_D", "C", "A,"])}
[V:LH] z8 | z8 |
[V:RH] [P:Together] ${line(["[_GBe]", "[FA_d]", "[E_GB]", "[_DFA]", "[CE_G]", "[A,CE]"])}
[V:LH] z8 | z8 |
[V:RH] [P:Black-key slide] ${hits} !glissando(!b'3!glissando)!E | "Eb7#9"${eb7}8 |]
[V:LH] ${hitsBass(bbOctave)} z4 | ${ebOctave}8 |]
`,
      ),
    },
  ],
};
