import type { PricingAddOn, PricingPackage } from "@/types";

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: "basic",
    name: "Basic Photography",
    price: 4999,
    features: [
      "2 Hours Coverage",
      "100+ Edited Photos",
      "High Resolution Images",
      "Online Delivery",
    ],
  },
  {
    id: "silver",
    name: "Silver Package",
    price: 9999,
    features: ["4 Hours Coverage", "250+ Edited Photos", "Premium Editing"],
  },
  {
    id: "gold",
    name: "Gold Package",
    price: 19999,
    badge: "Most Popular",
    highlighted: true,
    features: [
      "Full Day Coverage",
      "2 Photographers",
      "500+ Edited Photos",
      "Drone Shots",
    ],
  },
  {
    id: "platinum",
    name: "Platinum Wedding",
    price: 39999,
    features: [
      "Full Wedding Coverage",
      "Cinematic Video",
      "Drone Coverage",
      "Premium Album",
    ],
  },
  {
    id: "diamond",
    name: "Diamond Cinematic",
    price: 59999,
    features: [
      "Full Wedding Coverage",
      "Pre-Wedding Shoot",
      "Cinematic Wedding Film",
      "Premium Album",
      "Priority Delivery",
    ],
  },
];

export const ADD_ONS: PricingAddOn[] = [
  { name: "Drone Shoot", price: 3000 },
  { name: "Premium Album", price: 4500 },
  { name: "Instagram Reel", price: 1500 },
  { name: "Live Streaming", price: 5000 },
  { name: "Express Delivery", price: 2000 },
];

export const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
