// One tune on /practice/keys-transcriptions. Its ABC score drives both the sheet music and the
// player, so fixing a note here fixes it in both places.
export interface TunePart {
  id: string;
  title: string;
  /** Clip start and end, in seconds. */
  start: number;
  end: number;
  /** Only what the score can't show: feel, technique, and what's a guess. */
  notes?: string[];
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
