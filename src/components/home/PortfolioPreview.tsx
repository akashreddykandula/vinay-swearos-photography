import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from "@/data/portfolio";

const categories = PORTFOLIO_CATEGORIES.filter((c) => c !== "All").slice(0, 8);

export default function PortfolioPreview() {
  return (
    <Section className="bg-glass-card/30">
      <SectionHeading
        eyebrow="Explore By Category"
        title="A Portfolio Built On Real Moments"
        description="Browse our work by category to find the style that matches your celebration."
      />

      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {categories.map((category, i) => {
          const sample = PORTFOLIO_ITEMS.find((item) => item.category === category);
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
            >
              <Link
                to={`/portfolio?category=${encodeURIComponent(category)}`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-glass-border"
              >
                {sample && (
                  <img
                    src={sample.image}
                    alt={`${category} photography portfolio`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                )}
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-bg/90 via-bg/20 to-transparent p-5">
                  <p className="font-heading text-base font-semibold text-ink-white sm:text-lg">
                    {category}
                  </p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
