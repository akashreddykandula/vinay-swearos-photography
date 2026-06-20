import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineArrowRight } from "react-icons/hi";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";

const featured = PORTFOLIO_ITEMS.slice(0, 6);

export default function FeaturedWorks() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Featured Works"
        title="Recent Stories We've Captured"
        description="A curated glimpse into the weddings, portraits, and films we've had the honor to create."
      />

      <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
        {featured.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
            className={`group relative overflow-hidden rounded-2xl border border-glass-border ${
              i === 0 ? "col-span-2 row-span-2 md:col-span-1" : ""
            }`}
          >
            <img
              src={item.image}
              alt={`${item.title} — ${item.category} photography by Vinay Swearos Photography`}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-bg/90 via-bg/10 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <p className="text-xs uppercase tracking-wider text-gold">{item.category}</p>
              <p className="font-heading text-lg font-medium text-ink-white">{item.title}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link to="/portfolio" className="btn-primary">
          View Full Portfolio <HiOutlineArrowRight />
        </Link>
      </div>
    </Section>
  );
}
