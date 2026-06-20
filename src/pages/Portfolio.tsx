import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import SEO from "@/seo/SEO";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Lightbox from "@/components/portfolio/Lightbox";
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from "@/data/portfolio";
import type { PortfolioCategory } from "@/types";

const PAGE_SIZE = 9;

export default function Portfolio() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get("category") as PortfolioCategory) || "All";

  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>(initialCategory);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setSearchParams(activeCategory === "All" ? {} : { category: activeCategory });
    setVisibleCount(PAGE_SIZE);
  }, [activeCategory, setSearchParams]);

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? PORTFOLIO_ITEMS
        : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <>
      <SEO
        title="Portfolio"
        description="Explore Vinay Swearos Photography's portfolio of weddings, pre-wedding shoots, fashion, maternity, baby shoots, and cinematic films from Visakhapatnam."
        path="/portfolio"
      />

      <section className="pt-32">
        <div className="container-section">
          <SectionHeading
            eyebrow="Our Portfolio"
            title="Real Stories, Beautifully Told"
            description="Browse our full body of work across every category we shoot."
            align="left"
          />

          <div className="mb-12 flex flex-wrap gap-3">
            {PORTFOLIO_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-5 py-2 text-sm font-medium transition-all ${
                  activeCategory === category
                    ? "border-gold bg-gold-gradient text-bg"
                    : "border-glass-border text-ink-gray hover:border-gold/50 hover:text-ink-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <Section className="pt-0">
        <div className="columns-1 gap-4 sm:columns-2 sm:gap-6 lg:columns-3">
          {visibleItems.map((item, i) => {
            const globalIndex = filtered.indexOf(item);
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: (i % PAGE_SIZE) * 0.04 }}
                onClick={() => setLightboxIndex(globalIndex)}
                className="group relative mb-4 block w-full overflow-hidden rounded-2xl border border-glass-border sm:mb-6"
              >
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.category} photography`}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  style={{ aspectRatio: `${item.width} / ${item.height}` }}
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-bg/90 via-transparent to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                  <p className="text-left text-xs uppercase tracking-wider text-gold">
                    {item.category}
                  </p>
                  <p className="text-left font-heading text-base text-ink-white">{item.title}</p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {hasMore && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="btn-outline"
            >
              Load More
            </button>
          </div>
        )}
      </Section>

      <Lightbox
        items={filtered}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
