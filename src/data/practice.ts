// Sections of the (unlisted) /practice area. Each one gets a card on the hub
// page and its own page under /practice/<slug>.
export interface PracticeSection {
  slug: string;
  num: string;
  title: string;
  tint: string; // card colour; mixed with the theme surface so it works in dark mode
  cover: { src: string; album: string; artist: string };
}

export const practiceSections: PracticeSection[] = [
  {
    slug: "keys-transcriptions",
    num: "01",
    title: "Keys transcriptions",
    tint: "#5b7fd6",
    cover: { src: "/images/practice/kind-of-blue.jpg", album: "Kind of Blue", artist: "Miles Davis" },
  },
  {
    slug: "licks",
    num: "02",
    title: "Lick library",
    tint: "#c9a227",
    cover: { src: "/images/practice/mingus-ah-um.jpg", album: "Mingus Ah Um", artist: "Charles Mingus" },
  },
  {
    slug: "exercises",
    num: "03",
    title: "Exercises",
    tint: "#3f8f86",
    cover: { src: "/images/practice/a-love-supreme.jpg", album: "A Love Supreme", artist: "John Coltrane" },
  },
];
