// Sections of the (unlisted) /practice area. Each one gets a card on the hub
// page and its own page under /practice/<slug>.
export interface PracticeSection {
  slug: string;
  num: string;
  title: string;
  blurb: string;
  tint: string; // card colour; mixed with the theme surface so it works in dark mode
  cover: { src: string; album: string; artist: string };
}

export const practiceSections: PracticeSection[] = [
  {
    slug: "journal",
    num: "01",
    title: "Practice journal",
    blurb: "What I worked on, what clicked, what didn't.",
    tint: "#5b7fd6",
    cover: { src: "/images/practice/kind-of-blue.jpg", album: "Kind of Blue", artist: "Miles Davis" },
  },
  {
    slug: "licks",
    num: "02",
    title: "Lick library",
    blurb: "Lines worth stealing, transcribed and filed by key.",
    tint: "#c9a227",
    cover: { src: "/images/practice/moanin.jpg", album: "Moanin'", artist: "Art Blakey & the Jazz Messengers" },
  },
  {
    slug: "exercises",
    num: "03",
    title: "Exercises",
    blurb: "Scales, voicings, and drills on rotation.",
    tint: "#3f8f86",
    cover: { src: "/images/practice/a-love-supreme.jpg", album: "A Love Supreme", artist: "John Coltrane" },
  },
];
