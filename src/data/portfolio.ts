import type { PortfolioItem } from "@/types";

const img = (seed: string, w = 800, h = 1000) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { id: "w1", title: "Sangeetha & Karthik", category: "Weddings", image: img("wed1", 900, 1200), width: 900, height: 1200 },
  { id: "w2", title: "Temple Vows", category: "Weddings", image: img("wed2", 1200, 800), width: 1200, height: 800 },
  { id: "w3", title: "Mandap Moments", category: "Weddings", image: img("wed3", 900, 1100), width: 900, height: 1100 },
  { id: "w4", title: "Garland Exchange", category: "Weddings", image: img("wed4", 1000, 1000), width: 1000, height: 1000 },
  { id: "pw1", title: "RK Beach Sunset", category: "Pre Wedding", image: img("prew1", 1200, 900), width: 1200, height: 900 },
  { id: "pw2", title: "Araku Valley Romance", category: "Pre Wedding", image: img("prew2", 900, 1200), width: 900, height: 1200 },
  { id: "pw3", title: "Kailasagiri Heights", category: "Pre Wedding", image: img("prew3", 1000, 1300), width: 1000, height: 1300 },
  { id: "e1", title: "Ring Ceremony Glow", category: "Engagement", image: img("eng1", 900, 1100), width: 900, height: 1100 },
  { id: "e2", title: "Candid Engagement", category: "Engagement", image: img("eng2", 1100, 900), width: 1100, height: 900 },
  { id: "f1", title: "Studio Fashion Edit", category: "Fashion", image: img("fash1", 900, 1300), width: 900, height: 1300 },
  { id: "f2", title: "Editorial Look", category: "Fashion", image: img("fash2", 1000, 1250), width: 1000, height: 1250 },
  { id: "f3", title: "Portrait Series", category: "Fashion", image: img("fash3", 950, 1200), width: 950, height: 1200 },
  { id: "b1", title: "First Birthday Bash", category: "Birthday Events", image: img("bday1", 1100, 900), width: 1100, height: 900 },
  { id: "b2", title: "Sweet Sixteen", category: "Birthday Events", image: img("bday2", 900, 1000), width: 900, height: 1000 },
  { id: "bb1", title: "Tiny Toes", category: "Baby Shoots", image: img("baby1", 1000, 1000), width: 1000, height: 1000 },
  { id: "bb2", title: "Newborn Dreams", category: "Baby Shoots", image: img("baby2", 900, 1100), width: 900, height: 1100 },
  { id: "m1", title: "Glowing Mama", category: "Maternity", image: img("mat1", 900, 1200), width: 900, height: 1200 },
  { id: "m2", title: "Golden Hour Bump", category: "Maternity", image: img("mat2", 1000, 1250), width: 1000, height: 1250 },
  { id: "c1", title: "Cinematic Trailer Still", category: "Cinematic Films", image: img("cine1", 1280, 720), width: 1280, height: 720 },
  { id: "c2", title: "Wedding Film Frame", category: "Cinematic Films", image: img("cine2", 1280, 720), width: 1280, height: 720 },
];

export const PORTFOLIO_CATEGORIES = [
  "All",
  "Weddings",
  "Pre Wedding",
  "Engagement",
  "Fashion",
  "Birthday Events",
  "Baby Shoots",
  "Maternity",
  "Cinematic Films",
] as const;
