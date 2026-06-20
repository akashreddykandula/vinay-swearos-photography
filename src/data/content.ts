import type { FAQItem, Testimonial, TimelineItem } from "@/types";

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Sangeetha R.",
    rating: 5,
    text: "Best quality memories. Happy to work with bro.",
    event: "Wedding Photography",
  },
  {
    id: "t2",
    name: "Karthik V.",
    rating: 5,
    text: "He has done the best work ever.",
    event: "Pre-Wedding Shoot",
  },
  {
    id: "t3",
    name: "Lakshmi N.",
    rating: 5,
    text: "Good service brother.",
    event: "Birthday Photography",
  },
  {
    id: "t4",
    name: "Ravi Teja",
    rating: 5,
    text: "Very reasonable price and good quality.",
    event: "Engagement Photography",
  },
];

export const FAQS: FAQItem[] = [
  {
    question: "How do I book a shoot with Vinay Swearos Photography?",
    answer:
      "You can book directly via our Contact page, call us at +91 83743 02255, or message us on WhatsApp. We'll confirm your date with a short booking deposit.",
  },
  {
    question: "Do you travel outside Visakhapatnam for shoots?",
    answer:
      "Yes, we cover events across Andhra Pradesh and beyond. Travel and accommodation are quoted separately for outstation bookings.",
  },
  {
    question: "How soon will we receive our edited photos?",
    answer:
      "Standard delivery is 2–4 weeks depending on the package. Express Delivery (₹2,000 add-on) reduces this to priority turnaround.",
  },
  {
    question: "Can we customize a package with specific add-ons?",
    answer:
      "Absolutely. Every package can be customized with drone shoots, premium albums, Instagram reels, live streaming, and more.",
  },
  {
    question: "Do you provide both photography and videography?",
    answer:
      "Yes, we offer full cinematic videography alongside photography, including drone coverage for an elevated, film-grade final product.",
  },
  {
    question: "What is your cancellation or rescheduling policy?",
    answer:
      "We understand plans change. Reach out as early as possible and we'll work with you to reschedule based on availability.",
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    year: "2018",
    title: "The Beginning",
    description:
      "Started as a passion project, shooting friends' and family's celebrations across Visakhapatnam.",
  },
  {
    year: "2020",
    title: "First Studio Setup",
    description:
      "Opened a dedicated studio space in Sriharipuram and began offering structured photography packages.",
  },
  {
    year: "2022",
    title: "Cinematic Expansion",
    description:
      "Added cinematic videography and drone services to deliver full-spectrum wedding storytelling.",
  },
  {
    year: "2024",
    title: "4.9★ Rated Studio",
    description:
      "Crossed 150+ weddings captured and earned a 4.9★ rating across 36+ verified client reviews.",
  },
  {
    year: "Today",
    title: "Premium Visual Storytelling",
    description:
      "Continuing to push creative boundaries with every wedding, portrait, and cinematic film we produce.",
  },
];
