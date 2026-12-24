import type { Tune } from "./tune";
import { alibi } from "./tunes/alibi";
import { cold } from "./tunes/cold";
import { doNothingWithMe } from "./tunes/do-nothing-with-me";
import { getBusy } from "./tunes/get-busy";
import { godOnlyKnows } from "./tunes/god-only-knows";
import { heartburn } from "./tunes/heartburn";
import { homesick } from "./tunes/homesick";
import { hotInHerre } from "./tunes/hot-in-herre";
import { meAndYou } from "./tunes/me-and-you";
import { mistyMorning } from "./tunes/misty-morning";
import { more } from "./tunes/more";
import { ohNo } from "./tunes/oh-no";
import { playAround } from "./tunes/play-around";
import { probablyUp } from "./tunes/probably-up";
import { superficial } from "./tunes/superficial";
import { tryTune } from "./tunes/try";
import { washAway } from "./tunes/wash-away";
import { whereItStartedFrom } from "./tunes/where-it-started-from";
import { whoeverYouAre } from "./tunes/whoever-you-are";

export interface Genre {
  id: string;
  title: string;
  tunes: Tune[];
}

// Tabs on /practice/keys-transcriptions, with their tunes in page order.
export const genres: Genre[] = [
  {
    id: "funky",
    title: "Funky",
    tunes: [
      probablyUp,
      heartburn,
      hotInHerre,
      more,
      getBusy,
      alibi,
      homesick,
      doNothingWithMe,
    ],
  },
  {
    id: "soul-pop",
    title: "Soul & pop",
    tunes: [
      whoeverYouAre,
      washAway,
      meAndYou,
      whereItStartedFrom,
      ohNo,
      godOnlyKnows,
      playAround,
      superficial,
    ],
  },
  {
    id: "ballads",
    title: "Ballads",
    tunes: [tryTune, mistyMorning, cold],
  },
];
