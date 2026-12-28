// The 169 starting hands, strongest first, by all-in preflop equity against three
// random hands. That is the order PokerStove and Equilab use for "top X%".
// Simulated with 150 million deals per hand.
const ranking = `
  AA KK QQ JJ TT AKs 99 AQs AKo AJs KQs 88 ATs AQo KJs QJs KTs AJo KQo QTs A9s 77 ATo JTs KJo
  A8s K9s QJo A7s KTo Q9s A5s 66 A6s QTo J9s A9o A4s T9s K8s JTo A3s K7s A8o Q8s K9o A2s J8s
  K6s 55 T8s A7o 98s Q9o K5s A5o J9o Q7s T9o A6o K4s A4o K8o J7s Q6s T7s K3s 97s 87s A3o 44
  Q5s K7o K2s Q8o Q4s J8o A2o T8o J6s K6o 76s T6s 98o 86s Q3s 96s J5s K5o Q2s J4s 33 Q7o 65s
  K4o 75s J7o J3s T5s T7o 85s Q6o 87o 95s 97o K3o T4s J2s 54s Q5o 64s T3s K2o 22 74s Q4o T2s
  84s 76o J6o 94s 86o T6o 53s 96o 93s Q3o J5o 63s 43s 92s Q2o 73s J4o 65o 83s 75o 52s 82s 85o
  T5o J3o 95o 42s 54o 62s T4o J2o 72s 64o 32s T3o 74o 84o T2o 94o 53o 93o 63o 43o 92o 73o 83o
  52o 82o 42o 62o 72o 32o
`
  .trim()
  .split(/\s+/);

const RANKS = "AKQJT98765432";
export const TOTAL_COMBOS = 1326;

/** The usual 13×13 grid, row by row: suited above the diagonal, offsuit below. */
export const gridHands = [...RANKS].flatMap((row, i) =>
  [...RANKS].map((col, j) => (i === j ? row + col : i < j ? `${row}${col}s` : `${col}${row}o`)),
);

/** How many of the 1,326 two-card hands this is. */
export const combos = (hand: string) => (hand.length === 2 ? 6 : hand.endsWith("s") ? 4 : 12);

// Share of all hands (in %) that are at least as strong as each hand.
const percentiles = new Map<string, number>();
let dealt = 0;
for (const hand of ranking) {
  dealt += combos(hand);
  percentiles.set(hand, (dealt / TOTAL_COMBOS) * 100);
}
export const percentile = (hand: string) => percentiles.get(hand)!;

/** Hands come in blocks of up to 12 combos, so stop wherever lands nearest the target. */
export function cutoff(target: number) {
  const off = (hand: string) => Math.abs(percentile(hand) - target);
  const last = ranking.reduce((best, hand) => (off(hand) < off(best) ? hand : best));
  return { hands: new Set(ranking.slice(0, ranking.indexOf(last) + 1)), percent: percentile(last) };
}

export type Result = "hit" | "missed" | "extra" | "close";

/**
 * Hands next to the cutoff are nearly equal in strength and swap places between
 * rankings, so those within a point or two of it (a tenth of the target) don't count.
 * The score is the overlap between the picks and the answer, weighted by combos.
 */
export function grade(target: number, picks: Set<string>) {
  const answer = cutoff(target).hands;
  const margin = Math.min(2, Math.max(1, target / 10));
  const results = new Map<string, Result>();
  let right = 0;
  let total = 0;
  for (const hand of ranking) {
    const middle = percentile(hand) - (combos(hand) / TOTAL_COMBOS) * 50;
    if (Math.abs(middle - target) <= margin) {
      results.set(hand, "close");
      continue;
    }
    if (!answer.has(hand) && !picks.has(hand)) continue;
    total += combos(hand);
    if (answer.has(hand) && picks.has(hand)) {
      right += combos(hand);
      results.set(hand, "hit");
    } else {
      results.set(hand, answer.has(hand) ? "missed" : "extra");
    }
  }
  return { results, score: Math.floor((right / total) * 100) };
}
