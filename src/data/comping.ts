import type { Tune } from "./tune";
import { getBusy } from "./tunes/get-busy";
import { hotInHerre } from "./tunes/hot-in-herre";
import { probablyUp } from "./tunes/probably-up";

// Tunes on /practice/comping, in page order.
export const tunes: Tune[] = [probablyUp, hotInHerre, getBusy];
