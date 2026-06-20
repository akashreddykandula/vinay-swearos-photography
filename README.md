# Vinay Swearos Photography — Premium Photography Website

A production-ready, cinematic luxury portfolio and lead-generation website built for **Vinay Swearos Photography**, a wedding & cinematography studio based in Visakhapatnam, Andhra Pradesh.

![Rating](https://img.shields.io/badge/Google%20Rating-4.9★-D4AF37) ![Reviews](https://img.shields.io/badge/Reviews-36%2B-D4AF37)

---

## ✨ Project Overview

This is a fully responsive, animation-rich, SEO-optimized website covering:

- **Home** — cinematic hero, stats, featured works, services, testimonials, pricing preview, FAQ, contact CTA
- **About** — studio story, journey timeline, achievements, vision/mission/philosophy
- **Portfolio** — masonry gallery with category filtering, fullscreen lightbox, and load-more pagination
- **Services** — 9 detailed service pages (overview, deliverables, process, gallery, FAQs)
- **Pricing** — 5 packages (₹4,999 – ₹59,999) plus 5 customizable add-ons
- **Contact** — validated enquiry form, embedded map, WhatsApp & call integration

## 🛠️ Tech Stack

| Category     | Technology                           |
| ------------ | ------------------------------------ |
| Framework    | React 19 + Vite 6                    |
| Language     | TypeScript (strict mode)             |
| Styling      | Tailwind CSS 3                       |
| Animation    | Framer Motion + GSAP-ready           |
| Routing      | React Router v6                      |
| Forms        | React Hook Form + Zod validation     |
| Icons        | React Icons                          |
| Carousel     | SwiperJS                             |
| Deployment   | Vercel                               |
| Code Quality | ESLint, Prettier, Husky, lint-staged |

## 🚀 Features

- Glassmorphism cards, gold gradient luxury color system
- Scroll progress bar, floating WhatsApp & call buttons, back-to-top button
- Sticky/translucent navbar with animated mobile menu
- Animated statistics counters (IntersectionObserver-driven)
- Masonry portfolio with category filters and keyboard-navigable lightbox
- Validated contact form routed to WhatsApp
- Full SEO: per-page meta tags, Open Graph, Twitter Cards, canonical URLs, JSON-LD structured data (`ProfessionalService` schema), `robots.txt`, `sitemap.xml`
- Code-split bundles (vendor / motion / swiper chunks) for fast loads
- Fully responsive: mobile, tablet, desktop, large desktop

## 📦 Installation

```bash
git clone <your-repo-url>
cd vinay-swearos-photography
npm install
```

## 🔧 Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

| Variable                                                        | Description                                         |
| --------------------------------------------------------------- | --------------------------------------------------- |
| `VITE_SITE_URL`                                                 | Production site URL (used in SEO/canonical tags)    |
| `VITE_PHONE_NUMBER`                                             | Display phone number                                |
| `VITE_WHATSAPP_NUMBER`                                          | WhatsApp number (digits only, country code, no `+`) |
| `VITE_GOOGLE_MAPS_URL`                                          | Google Maps link for the studio                     |
| `VITE_GOOGLE_ANALYTICS_ID`                                      | GA4 Measurement ID                                  |
| `VITE_INSTAGRAM_URL` / `VITE_FACEBOOK_URL` / `VITE_YOUTUBE_URL` | Social profile links                                |

## 💻 Development

```bash
npm run dev
```

Visit `http://localhost:1122`.

## 🏗️ Build

```bash
npm run build
```

Output is generated in `dist/`.

```bash
npm run preview   # preview the production build locally
```

## ✅ Code Quality

```bash
npm run lint        # check for lint errors
npm run lint:fix     # auto-fix lint errors
npm run format       # format with Prettier
```

Husky + lint-staged run lint/format automatically on every commit.

## ☁️ Deployment

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for the full step-by-step guide covering GitHub, Vercel, domain connection, SSL, Search Console, and Analytics setup.

## 📁 Folder Structure

```
vinay-swearos-photography/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── layout/        # Navbar, Footer, ScrollProgress, FloatingButtons, BackToTop, Layout
│   │   ├── ui/             # Section, SectionHeading, StarRating, FAQAccordion
│   │   ├── home/           # Hero, Intro, Stats, FeaturedWorks, ServicesOverview, WhyChooseUs,
│   │   │                   # PortfolioPreview, Testimonials, PricingPreview, InstagramFeed, FAQ, ContactCTA
│   │   ├── portfolio/      # Lightbox
│   │   └── contact/        # ContactForm
│   ├── pages/               # Home, About, Portfolio, Services, ServiceDetail, Pricing, Contact, NotFound
│   ├── data/                 # site.ts, services.ts, pricing.ts, portfolio.ts, content.ts
│   ├── hooks/                # useCounter, useScrollProgress, useScrolled
│   ├── seo/                  # SEO.tsx (per-page meta/OG/Twitter/JSON-LD)
│   ├── types/                 # Shared TypeScript interfaces
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env.example
├── vercel.json
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

## ⚡ Performance Optimizations

- Route-level code splitting via manual Rollup chunks (vendor/motion/swiper)
- Lazy-loaded images with native `loading="lazy"` (hero image uses `fetchPriority="high"`)
- IntersectionObserver-based animation triggers (no animation cost off-screen)
- Minimal external dependencies, tree-shakeable icon imports
- Tailwind's JIT engine ships only the CSS actually used

## 🔍 SEO Features

- Unique `<title>` and meta description per page via the custom `SEO` component
- Open Graph + Twitter Card metadata on every page
- Canonical URLs
- `ProfessionalService` JSON-LD structured data with `AggregateRating`
- `robots.txt` + `sitemap.xml`
- Semantic HTML, descriptive `alt` text on every image
- Target keywords: Best Photographer In Visakhapatnam, Wedding Photographer Visakhapatnam, Pre Wedding Shoot Visakhapatnam, Candid Photography Vizag, Wedding Photography Vizag, Photography Services Visakhapatnam

## 📞 Contact Information (Business)

- **Business:** Vinay Swearos Photography
- **Location:** Sriharipuram, Visakhapatnam, Andhra Pradesh
- **Phone:** +91 83743 02255
- **Rating:** 4.9★ (36+ Reviews)
- **Availability:** Open 24 Hours

---

Built with precision for a premium client deliverable.
