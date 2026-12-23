// One tune on /practice/comping. Its ABC score drives both the sheet music and the
// player, so fixing a note here fixes it in both places.
export interface TunePart {
  id: string;
  title: string;
  /** Clip start and end, in seconds. */
  start: number;
  end: number;
  /** Table rows; a `section` row is a subheading. */
  voicings: ({ chord: string; left: string; right: string } | { section: string })[];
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
