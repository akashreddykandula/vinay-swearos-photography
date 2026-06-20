import type { Service } from "@/types";

const img = (seed: string, w = 900, h = 1100) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const SERVICES: Service[] = [
  {
    slug: "wedding-photography",
    title: "Wedding Photography",
    shortDescription:
      "Timeless, emotion-driven storytelling for your wedding day — from the first ritual to the final dance.",
    overview:
      "Your wedding day moves fast. Our approach blends candid documentary coverage with directed portraiture so every emotion, ritual, and detail is preserved exactly as it happened — never staged, never rushed. We work alongside your priests, planners, and family to stay invisible when needed and present when it matters.",
    deliverables: [
      "Full-day candid + traditional coverage",
      "500+ professionally edited high-resolution photos",
      "Online gallery with private sharing link",
      "Premium leather-bound wedding album",
      "Same-day highlight reel (add-on)",
    ],
    process: [
      { step: "Discovery Call", description: "We learn your story, venues, rituals, and family dynamics." },
      { step: "Pre-Wedding Planning", description: "Shot list, timeline, and second-photographer coordination." },
      { step: "Wedding Day Coverage", description: "Two photographers documenting every angle, all day." },
      { step: "Editing & Curation", description: "Hand-selected, color-graded, retouched final gallery." },
      { step: "Delivery", description: "Online gallery in 3–4 weeks, album in 6–8 weeks." },
    ],
    gallery: [img("sw1"), img("sw2"), img("sw3"), img("sw4")],
    faqs: [
      { question: "How many photographers cover the wedding?", answer: "Our Gold package and above include two photographers to capture both the bride's and groom's sides simultaneously." },
      { question: "Do you travel outside Visakhapatnam?", answer: "Yes, we cover weddings across Andhra Pradesh and beyond. Travel and stay are quoted separately for outstation events." },
      { question: "How long until we receive our photos?", answer: "Edited online galleries are delivered within 3–4 weeks. Printed albums take 6–8 weeks." },
    ],
    icon: "ring",
  },
  {
    slug: "pre-wedding-photography",
    title: "Pre-Wedding Photography",
    shortDescription:
      "Cinematic couple shoots across Vizag's most romantic locations — beaches, hills, and heritage spots.",
    overview:
      "A pre-wedding shoot is your chance to relax in front of the camera before the big day. We scout locations around Visakhapatnam — RK Beach, Kailasagiri, Araku Valley — and design a visual story that reflects your personalities, from candid laughter to cinematic golden-hour portraits.",
    deliverables: [
      "Half-day or full-day outdoor shoot",
      "2–3 location changes with outfit changes",
      "100+ edited high-resolution images",
      "Optional cinematic teaser video",
      "Online gallery for easy sharing",
    ],
    process: [
      { step: "Location & Concept", description: "Choose themes and locations that match your story." },
      { step: "Styling Guidance", description: "Outfit and color palette suggestions for each location." },
      { step: "Shoot Day", description: "Relaxed, guided posing with candid in-between moments." },
      { step: "Editing", description: "Cinematic color grading and retouching." },
      { step: "Delivery", description: "Gallery delivered within 2 weeks." },
    ],
    gallery: [img("spw1"), img("spw2"), img("spw3"), img("spw4")],
    faqs: [
      { question: "Can we choose our own locations?", answer: "Absolutely — we're happy to shoot at your preferred spots or recommend ones based on your style." },
      { question: "Is hair and makeup included?", answer: "We can recommend trusted local artists, though styling isn't included in the package by default." },
    ],
    icon: "heart",
  },
  {
    slug: "engagement-photography",
    title: "Engagement Photography",
    shortDescription:
      "Elegant coverage of your ring ceremony — rituals, family portraits, and candid celebration moments.",
    overview:
      "From the exchange of rings to family blessings, we document your engagement with a mix of formal portraiture and candid storytelling, ensuring every important guest and moment is captured beautifully.",
    deliverables: [
      "3–4 hours of event coverage",
      "150+ edited photos",
      "Family & couple portrait sessions",
      "Online gallery delivery",
    ],
    process: [
      { step: "Pre-Event Brief", description: "Confirm rituals, key family members, and venue layout." },
      { step: "Event Coverage", description: "Candid and posed coverage throughout the ceremony." },
      { step: "Editing", description: "Curated, retouched gallery." },
      { step: "Delivery", description: "Within 2 weeks via private online link." },
    ],
    gallery: [img("seng1"), img("seng2"), img("seng3")],
    faqs: [
      { question: "Can this be combined with pre-wedding shoots?", answer: "Yes, many couples bundle engagement and pre-wedding coverage — ask us about combo pricing." },
    ],
    icon: "sparkle",
  },
  {
    slug: "birthday-photography",
    title: "Birthday Photography",
    shortDescription:
      "Vibrant, joyful coverage for milestone birthdays — from first birthdays to grand celebrations.",
    overview:
      "Birthdays are pure joy, and we capture every candle-blow, dance move, and candid smile with an energetic, unobtrusive style that keeps the celebration flowing naturally.",
    deliverables: [
      "2–4 hours of event coverage",
      "100+ edited photos",
      "Candid guest & decor photography",
      "Quick-turnaround online gallery",
    ],
    process: [
      { step: "Event Brief", description: "Understand theme, decor, and key moments to prioritize." },
      { step: "Coverage", description: "Candid documentation of the full celebration." },
      { step: "Editing & Delivery", description: "Edited gallery delivered within 7–10 days." },
    ],
    gallery: [img("sbday1"), img("sbday2"), img("sbday3")],
    faqs: [
      { question: "Do you cover theme-based decor shots?", answer: "Yes, we always capture detail shots of decor, cake, and venue styling." },
    ],
    icon: "cake",
  },
  {
    slug: "fashion-photography",
    title: "Fashion Photography",
    shortDescription:
      "Editorial-grade portrait and fashion sessions for models, brands, and personal portfolios.",
    overview:
      "Whether you're building a modeling portfolio or shooting a brand campaign, our fashion sessions combine studio lighting expertise with creative direction to produce striking, editorial-quality imagery.",
    deliverables: [
      "Studio or outdoor session",
      "Multiple looks/outfit changes",
      "30+ retouched high-resolution images",
      "Portfolio-ready digital delivery",
    ],
    process: [
      { step: "Concept & Mood Board", description: "Define styling, lighting, and creative direction." },
      { step: "Shoot Day", description: "Studio or location session with professional lighting setups." },
      { step: "Retouching", description: "High-end skin retouching and color grading." },
      { step: "Delivery", description: "Final images delivered within 10 days." },
    ],
    gallery: [img("sfash1"), img("sfash2"), img("sfash3")],
    faqs: [
      { question: "Do you provide makeup artists or stylists?", answer: "We can connect you with trusted partners, though styling is arranged separately." },
    ],
    icon: "camera",
  },
  {
    slug: "baby-photography",
    title: "Baby Photography",
    shortDescription:
      "Gentle, safety-first newborn and infant photography with soft, dreamy aesthetics.",
    overview:
      "Newborn sessions require patience and care. We create a warm, safe studio environment with soft props and natural light to capture your baby's earliest, most precious moments.",
    deliverables: [
      "60–90 minute studio session",
      "Safe posing with parent assistance",
      "40+ edited images",
      "Soft, dreamy color grading",
    ],
    process: [
      { step: "Pre-Session Guidance", description: "Best timing (5–14 days) and feeding schedule tips." },
      { step: "Studio Session", description: "Slow-paced, safety-first posing and prop styling." },
      { step: "Editing", description: "Soft retouching tailored for newborn skin." },
      { step: "Delivery", description: "Gallery within 10–14 days." },
    ],
    gallery: [img("sbaby1"), img("sbaby2"), img("sbaby3")],
    faqs: [
      { question: "Is it safe for newborns?", answer: "Yes, we follow strict safety protocols and never force poses; baby's comfort always comes first." },
    ],
    icon: "baby",
  },
  {
    slug: "maternity-photography",
    title: "Maternity Photography",
    shortDescription:
      "Elegant, glowing maternity portraits that celebrate this once-in-a-lifetime chapter.",
    overview:
      "We capture the beauty of pregnancy with soft studio lighting or golden-hour outdoor sessions, using flowing fabrics and gentle posing to highlight this special time.",
    deliverables: [
      "60–90 minute session (studio or outdoor)",
      "Partner & family inclusion options",
      "40+ edited images",
      "Elegant fabric & prop styling",
    ],
    process: [
      { step: "Timing Guidance", description: "Best window is 28–34 weeks for a comfortable session." },
      { step: "Styling", description: "Fabric and pose selection to flatter your silhouette." },
      { step: "Session", description: "Relaxed, comfortable shoot with breaks as needed." },
      { step: "Delivery", description: "Gallery within 10 days." },
    ],
    gallery: [img("smat1"), img("smat2"), img("smat3")],
    faqs: [
      { question: "Can my partner join the shoot?", answer: "Of course — partner and family portraits are a beautiful addition to any maternity session." },
    ],
    icon: "flower",
  },
  {
    slug: "cinematic-videography",
    title: "Cinematic Videography",
    shortDescription:
      "Film-grade wedding and event videography with cinematic color grading and storytelling.",
    overview:
      "Our cinematic films go beyond highlight reels — we craft narrative-driven wedding films with natural sound, emotional pacing, and color grading inspired by feature films.",
    deliverables: [
      "Full-event 4K coverage",
      "3–5 minute cinematic highlight film",
      "Raw footage on request",
      "Licensed background music",
    ],
    process: [
      { step: "Storyboarding", description: "Plan key moments and narrative arc with the couple." },
      { step: "Filming", description: "Multi-camera 4K coverage with audio capture." },
      { step: "Edit & Grade", description: "Cinematic color grading and sound design." },
      { step: "Delivery", description: "Final film delivered within 4–6 weeks." },
    ],
    gallery: [img("scine1"), img("scine2"), img("scine3")],
    faqs: [
      { question: "Do you provide drone shots in the film?", answer: "Yes, drone coverage can be added to any cinematic package." },
    ],
    icon: "film",
  },
  {
    slug: "drone-photography",
    title: "Drone Photography",
    shortDescription:
      "Sweeping aerial shots and video that add cinematic scale to weddings and events.",
    overview:
      "Licensed drone operators capture breathtaking aerial perspectives of your venue, decor, and celebration — adding a cinematic, large-scale feel to your final gallery or film.",
    deliverables: [
      "Aerial photo & video capture",
      "Licensed, insured drone operation",
      "Edited aerial highlight clips",
      "Integration with main photo/video gallery",
    ],
    process: [
      { step: "Site Assessment", description: "Check airspace and venue suitability in advance." },
      { step: "Aerial Capture", description: "Photo and video coverage during key moments." },
      { step: "Editing", description: "Color-matched to the rest of your gallery or film." },
      { step: "Delivery", description: "Delivered alongside your main package." },
    ],
    gallery: [img("sdrone1"), img("sdrone2"), img("sdrone3")],
    faqs: [
      { question: "Is drone photography legal everywhere?", answer: "We check local regulations and venue permissions before every flight to ensure full compliance." },
    ],
    icon: "drone",
  },
];

export const getServiceBySlug = (slug: string) =>
  SERVICES.find((s) => s.slug === slug);
