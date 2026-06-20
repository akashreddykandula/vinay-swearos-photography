export interface NavLink {
  label: string;
  path: string;
}

export type PortfolioCategory =
  | "All"
  | "Weddings"
  | "Pre Wedding"
  | "Engagement"
  | "Fashion"
  | "Birthday Events"
  | "Baby Shoots"
  | "Maternity"
  | "Cinematic Films";

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  image: string;
  width: number;
  height: number;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  deliverables: string[];
  process: { step: string; description: string }[];
  gallery: string[];
  faqs: ServiceFAQ[];
  icon: string;
}

export interface PricingAddOn {
  name: string;
  price: number;
}

export interface PricingPackage {
  id: string;
  name: string;
  price: number;
  badge?: string;
  features: string[];
  highlighted?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  event: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface ContactFormValues {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate?: string;
  message: string;
}
