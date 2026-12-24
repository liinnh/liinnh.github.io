import { piano } from "../../lib/abc";
import type { Tune } from "../tune";

// Verse chords, one per bar. The two verses differ only in the third.
const verseStart = `"F#m7"[=A,CE]8 | "D#dim7"!arpeggio![DF=A=c]8 |`;
const verseStartLeft = `[F,,F,]8 | !arpeggio![D,F,]8 |`;
const emaj7 = `"Emaj7"[G,B,DE]8`;
const emaj9 = `"Emaj9"[F,G,B,D]8`;
const bmaj9 = "[B,CDFA]8";

export const godOnlyKnows: Tune = {
  id: "god-only-knows",
  title: "God Only Knows",
  artist: "The Beach Boys",
  bpm: 120,
  video: {
    youtubeId: "h3zpEvRVqpc",
    credit: "Lawrence Piano Tutorial Breakfast Part Two",
  },
  parts: [
    {
      id: "intro-verses",
      title: "Intro and verses",
      start: 161,
      end: 212,
      voicings: [
        { section: "Intro" },
        { chord: "Amaj9/C♯", left: "C♯ B", right: "E G♯ A" },
        { chord: "Bm11", left: "B", right: "D E F♯ A" },
        { chord: "Amaj9", left: "A", right: "A B C♯ E G♯" },
        { chord: "E", left: "E B E", right: "G♯ B E" },
        { section: "Verse" },
        { chord: "F♯m7", left: "F♯ F♯", right: "A C♯ E" },
        { chord: "D♯dim7", left: "D♯ F♯", right: "D♯ F♯ A C" },
        { chord: "Emaj7 (verse 1)", left: "E E", right: "G♯ B D♯ E" },
        { chord: "Emaj9 (verse 2)", left: "E E", right: "F♯ G♯ B D♯" },
        { chord: "F♯9", left: "F♯ F♯", right: "A♯ E G♯" },
        { chord: "Bmaj9", left: "B F♯", right: "B C♯ D♯ F♯ A♯" },
        { chord: "A♯dim7", left: "A♯", right: "A♯ C♯ E G" },
        { chord: "C♯9", left: "C♯", right: "E♯ G♯ B D♯" },
        { section: "Title line" },
        { chord: "Emaj9", left: "E E", right: "F♯ G♯ B D♯" },
        { chord: "Badd9/D♯", left: "D♯", right: "C♯ D♯ F♯ B" },
        { chord: "C♯m7", left: "C♯ B", right: "E G♯" },
        { chord: "Emaj9 (ending)", left: "E G♯ B", right: "D♯ F♯ G♯ B" },
      ],
      notes: [
        "There’s no steady beat. He plays each chord once and holds it for about two seconds while he sings, so let the melody decide when to move. The intro chords go by twice as fast.",
        "Both verses use the same chords. The second time, the third chord drops its top E and adds F♯ at the bottom.",
        "The microphone barely picks up the lowest notes, so the left hand is mostly read from the keys. The A♯ under A♯dim7 is the least certain.",
      ],
      abc: piano(
        120,
        `[V:RH] [P:Intro] "Amaj9/C#"[EG=A]4 "Bm11"[=DEFA]4 | "Amaj9"[=A,B,CEG]4 "E"[G,B,E]4 |
[V:LH] [C,B,]4 B,,4 | =A,,4 [E,,B,,E,]4 |
[V:RH] [P:Verse 1] ${verseStart} ${emaj7} | "F#9"[A,EG]8 |
[V:LH] ${verseStartLeft} [E,,E,]8 | [F,,F,]8 |
[V:RH] "Bmaj9"${bmaj9} | "A#dim7"[A,CE=G]8 | "Bmaj9"${bmaj9} | "C#9"[^EGBd]8 |
[V:LH] [B,,F,]8 | A,,8 | [B,,F,]8 | C,8 |
[V:RH] [P:Title line] ${emaj9} | "Badd9/D#"[CDFB]8 | "C#m7"[EG]8- | [EG]8 |
[V:LH] [E,,E,]8 | D,8 | [C,B,]8- | [C,B,]8 |
[V:RH] [P:Verse 2] ${verseStart} ${emaj9} | "F#9"[A,EG]8 |
[V:LH] ${verseStartLeft} [E,,E,]8 | [F,,F,]8 |
[V:RH] "Bmaj9"${bmaj9} | "A#dim7"[A,CE=G]8 | "Bmaj9"!arpeggio!${bmaj9} | "C#9"[^EGBd]8 |
[V:LH] [B,,F,]8 | A,,8 | !arpeggio![B,,F,]8 | C,8 |
[V:RH] [P:Title line] ${emaj9} | "Badd9/D#"[CDFB]8 | "C#m7"[EG]4 "Badd9/D#"[CDFB]4 | "Emaj9"!arpeggio![DFGB]8 |]
[V:LH] [E,,E,]8 | D,8 | [C,B,]4 D,4 | !arpeggio![E,G,B,]8 |]`,
        "Freely",
        "B",
      ),
    },
  ],
};
