import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiCheck, HiOutlineArrowRight } from "react-icons/hi";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { PRICING_PACKAGES, formatINR } from "@/data/pricing";

const preview = PRICING_PACKAGES.slice(1, 4);

export default function PricingPreview() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Investment"
        title="Transparent, Premium Packages"
        description="Choose a package that fits your celebration — every package can be customized with add-ons."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {preview.map((pkg, i) => (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`relative flex flex-col rounded-2xl border p-8 ${
              pkg.highlighted
                ? "border-gold bg-glass-card shadow-gold scale-[1.02]"
                : "border-gold-border bg-glass-card/60"
            }`}
          >
            {pkg.badge && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-gradient px-4 py-1 text-xs font-semibold text-bg">
                {pkg.badge}
              </span>
            )}
            <h3 className="font-heading text-xl font-semibold text-ink-white">
              {pkg.name}
            </h3>
            <p className="mt-3 font-heading text-3xl font-bold gold-text">
              {formatINR(pkg.price)}
            </p>
            <ul className="mt-6 flex-1 space-y-3">
              {pkg.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-ink-gray">
                  <HiCheck className="mt-0.5 shrink-0 text-gold" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              to="/pricing"
              className={`mt-8 w-full text-center ${pkg.highlighted ? "btn-primary" : "btn-outline"}`}
            >
              View Details
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/pricing"
          className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:underline"
        >
          See All Packages & Add-Ons <HiOutlineArrowRight />
        </Link>
      </div>
    </Section>
  );
}
