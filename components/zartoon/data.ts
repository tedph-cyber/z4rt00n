export interface Clip {
  id: string;
  title?: string;
  kind?: string;
  dur?: string;
  cat: string;
  poster?: string;
  video?: string;
  empty?: boolean;
}

export interface Service {
  icon: "sparkle" | "star" | "heart";
  title: string;
  desc: string;
  price: string;
  c: string;
}

export interface MenuItem {
  label: string;
  href: string;
  icon: "heart" | "star" | "moon" | "sparkle" | "cloud";
}

export const MENU: MenuItem[] = [
  { label: "Home", href: "#top", icon: "heart" },
  { label: "Portfolio", href: "#portfolio", icon: "star" },
  { label: "About Me", href: "#about", icon: "moon" },
  { label: "Services", href: "#services", icon: "sparkle" },
  { label: "Contact", href: "#contact", icon: "cloud" },
];

/* Google Drive helpers — paste the file ID from the share URL.
   Share URL: https://drive.google.com/file/d/abc123xyz/view
   ID:         abc123xyz                                                    */
const gdImg = (id: string) => `https://lh3.googleusercontent.com/d/${id}`;
const gdVid = (id: string) => `https://drive.usercontent.google.com/download?id=${id}`;

export const NAMED_CLIPS: Clip[] = [
  {
    id: "c1", title: "Project 1", kind: "animation", cat: "Animation",
    poster: gdImg("1s1ex3stewKDz_1ClapR-iICTu3-q-Fdd"),
    video: gdVid("1s1ex3stewKDz_1ClapR-iICTu3-q-Fdd"),
  },
  {
    id: "c2", title: "Project 2", kind: "animation", cat: "Animation",
    poster: gdImg("1Eh4C4MC02Com94b0fYe0_yScqWpNa-UF"),
    video: gdVid("1Eh4C4MC02Com94b0fYe0_yScqWpNa-UF"),
  },
  {
    id: "c3", title: "Project 3", kind: "animation", cat: "Animation",
    poster: gdImg("1Ux2nY-CIbHQCwffzwI8hnUoA0b0HBxS0"),
    video: gdVid("1Ux2nY-CIbHQCwffzwI8hnUoA0b0HBxS0"),
  },
  {
    id: "c4", title: "Project 4", kind: "animation", cat: "Animation",
    poster: gdImg("1ikDdRObAwg6aF7hJHULmxUYL9egsAauT"),
    video: gdVid("1ikDdRObAwg6aF7hJHULmxUYL9egsAauT"),
  },
  {
    id: "c5", title: "Project 5", kind: "animation", cat: "Animation",
    poster: gdImg("1WuSHFPPvncii24Srbst2yWMZh8YUIqrL"),
    video: gdVid("1WuSHFPPvncii24Srbst2yWMZh8YUIqrL"),
  },
  {
    id: "c6", title: "Project 6", kind: "animation", cat: "Animation",
    poster: gdImg("1RRJajN-7skWE6qwsKbTlguUYlCi1t0_b"),
    video: gdVid("1RRJajN-7skWE6qwsKbTlguUYlCi1t0_b"),
  },
  {
    id: "c7", title: "Project 7", kind: "animation", cat: "Animation",
    poster: gdImg("1wSP6HtQzz0R8foa7JhCE1PmXA-OH2N4r"),
    video: gdVid("1wSP6HtQzz0R8foa7JhCE1PmXA-OH2N4r"),
  },
  {
    id: "c8", title: "Project 8", kind: "animation", cat: "Animation",
    poster: gdImg("1bDjtvTQtEbfsKDfzWp6D8b-uCQi03Jw3"),
    video: gdVid("1bDjtvTQtEbfsKDfzWp6D8b-uCQi03Jw3"),
  },
  {
    id: "c9", title: "Project 9", kind: "animation", cat: "Animation",
    poster: gdImg("1VO7AxdfJgDR13kbIRpGaYz4aPl286Elt"),
    video: gdVid("1VO7AxdfJgDR13kbIRpGaYz4aPl286Elt"),
  },
  {
    id: "c10", title: "Project 10", kind: "animation", cat: "Animation",
    poster: gdImg("1VO7AxdfJgDR13kbIRpGaYz4aPl286Elt"),
    video: gdVid("1VO7AxdfJgDR13kbIRpGaYz4aPl286Elt"),
  },
  {
    id: "c11", title: "Project 11", kind: "animation", cat: "Animation",
    poster: gdImg("1sF1eOteETLfs3GqTV24mfFnpw8r2agk1"),
    video: gdVid("1sF1eOteETLfs3GqTV24mfFnpw8r2agk1"),
  },
  {
    id: "c12", title: "Project 12", kind: "animation", cat: "Animation",
    poster: gdImg("1xBCJbvH8poYBcK2WOLkEiAMQx8ookBvi"),
    video: gdVid("1xBCJbvH8poYBcK2WOLkEiAMQx8ookBvi"),
  },
  {
    id: "c13", title: "Project 13", kind: "animation", cat: "Animation",
    poster: gdImg("1gtembJQicAOh1nLHfOdbgVXupMvOcTcj"),
    video: gdVid("1gtembJQicAOh1nLHfOdbgVXupMvOcTcj"),
  },
  {
    id: "c14", title: "Project 14", kind: "animation", cat: "Animation",
    poster: gdImg("1-NW9qaF7d88wrtyNXEXSJ8mqZEthl75J"),
    video: gdVid("1-NW9qaF7d88wrtyNXEXSJ8mqZEthl75J"),
  },
];

export const EMPTY_SLOTS = 0;

export const CLIPS: Clip[] = [
  ...NAMED_CLIPS,
  ...Array.from({ length: EMPTY_SLOTS }, (_, i) => ({ id: `slot${i + 1}`, empty: true, cat: "More" as const })),
];

export const CATEGORIES = ["All", "Animation", "Slice-of-Life", "Sketch", "Illustration", "More"];

export const SERVICES: Service[] = [
  {
    icon: "sparkle",
    title: "Sketch Animation",
    desc: "Short rough or clean-up loops — walk cycles, expressions, little moments.",
    price: "from $40",
    c: "var(--accent)",
  },
  {
    icon: "star",
    title: "Slice-of-Life Short",
    desc: "A small fully-animated scene with color & sound, told the cozy way.",
    price: "from $180",
    c: "var(--accent-2)",
  },
  {
    icon: "heart",
    title: "Illustration",
    desc: "Character art, cover frames & soft-color pieces for your story.",
    price: "from $60",
    c: "var(--accent-3)",
  },
];

export const TAGS = [
  "soft colors",
  "expressive faces",
  "slice-of-life",
  "frame-by-frame",
  "storyboards",
  "cozy scenes",
];
