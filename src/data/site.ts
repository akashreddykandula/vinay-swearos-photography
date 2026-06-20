import type { NavLink } from "@/types";

export const BUSINESS = {
  name: "Vinay Swearos Photography",
  tagline: "Capturing Moments. Creating Timeless Memories.",
  location: "Sriharipuram, Visakhapatnam, Andhra Pradesh",
  phone: "+91 83743 02255",
  phoneRaw: "918374302255",
  rating: 4.9,
  reviewCount: 36,
  availability: "Open 24 Hours",
  category: "Photography & Cinematography Services",
  mapsUrl:
    import.meta.env.VITE_GOOGLE_MAPS_URL ||
    "https://maps.google.com/?q=Sriharipuram,+Visakhapatnam,+Andhra+Pradesh",
  whatsappUrl: `https://wa.me/${
    import.meta.env.VITE_WHATSAPP_NUMBER || "918374302255"
  }?text=Hi%20Vinay%2C%20I%27d%20like%20to%20enquire%20about%20a%20photography%20shoot.`,
  instagramUrl: import.meta.env.VITE_INSTAGRAM_URL || "https://instagram.com/",
  facebookUrl: import.meta.env.VITE_FACEBOOK_URL || "https://facebook.com/",
  youtubeUrl: import.meta.env.VITE_YOUTUBE_URL || "https://youtube.com/",
  siteUrl: import.meta.env.VITE_SITE_URL || "https://vinayswearosphotography.com",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Services", path: "/services" },
  { label: "Pricing", path: "/pricing" },
  { label: "Contact", path: "/contact" },
];

export const STATS = [
  { label: "Weddings Captured", value: 150, suffix: "+" },
  { label: "Happy Clients", value: 300, suffix: "+" },
  { label: "Years of Experience", value: 6, suffix: "+" },
  { label: "Google Rating", value: 4.9, suffix: "★" },
];
