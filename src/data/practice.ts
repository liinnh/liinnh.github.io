// Sections of the (unlisted) /practice area. Each one gets a card on the hub
// page and its own page under /practice/<slug>.
export interface PracticeSection {
  slug: string;
  num: string;
  title: string;
  tint: string; // card colour; mixed with the theme surface so it works in dark mode
  art: { src: string; alt: string; bg: string }; // transparent drawing, and the colour behind it
}

export const practiceSections: PracticeSection[] = [
  {
    slug: "keys-transcriptions",
    num: "01",
    title: "Keys transcriptions",
    tint: "#5b7fd6",
    art: { src: "/images/practice/piano.svg", alt: "Grand piano", bg: "#3d6fc4" },
  },
  {
    slug: "licks",
    num: "02",
    title: "Lick library",
    tint: "#c9a227",
    art: { src: "/images/practice/double-bass.svg", alt: "Double bass", bg: "#e2b23a" },
  },
  {
    slug: "exercises",
    num: "03",
    title: "Exercises",
    tint: "#3f8f86",
    art: { src: "/images/practice/saxophone.svg", alt: "Saxophone", bg: "#3f8f86" },
  },
];
