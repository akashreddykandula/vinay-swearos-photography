import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiCheck, HiOutlineArrowRight } from "react-icons/hi";
import SEO from "@/seo/SEO";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { PRICING_PACKAGES, ADD_ONS, formatINR } from "@/data/pricing";

export default function Pricing() {
  return (
    <>
      <SEO
        title="Pricing & Packages"
        description="Transparent photography pricing in Visakhapatnam — from ₹4,999 Basic packages to ₹59,999 Diamond Cinematic wedding packages, plus customizable add-ons."
        path="/pricing"
      />

      <section className="pt-32 pb-10">
        <div className="container-section">
          <SectionHeading
            eyebrow="Pricing"
            title="Premium Packages, Honest Pricing"
            description="Every package can be tailored with add-ons to match your exact vision and budget."
          />
        </div>
      </section>

      <Section className="pt-0">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
          {PRICING_PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`relative flex flex-col rounded-2xl border p-7 ${
                pkg.highlighted
                  ? "border-gold bg-glass-card shadow-gold lg:scale-105"
                  : "border-white/10 bg-[#111111] hover:border-gold/40"
              }`}
            >
              {pkg.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold-gradient px-4 py-1 text-xs font-semibold text-bg">
                  {pkg.badge}
                </span>
              )}
              <h3 className="font-heading text-lg font-semibold text-ink-white">
                {pkg.name}
              </h3>
              <p className="mt-3 font-heading text-2xl font-bold gold-text sm:text-3xl">
                {formatINR(pkg.price)}
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {pkg.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-xs text-ink-gray sm:text-sm"
                  >
                    <HiCheck className="mt-0.5 shrink-0 text-gold" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className={`mt-7 w-full text-center text-sm ${
                  pkg.highlighted ? "btn-primary" : "btn-outline"
                }`}
              >
                Choose Package
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Add-ons */}
      <Section className="bg-glass-card/30">
        <SectionHeading
          eyebrow="Customize Your Package"
          title="Available Add-Ons"
          description="Enhance any package with these popular add-on services."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {ADD_ONS.map((addon, i) => (
            <motion.div
              key={addon.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="glass-card flex flex-col items-center p-6 text-center"
            >
              <p className="font-heading text-base font-semibold text-ink-white">
                {addon.name}
              </p>
              <p className="mt-2 font-heading text-xl font-bold gold-text">
                {formatINR(addon.price)}
              </p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="text-center">
          <h2 className="section-title">Not Sure Which Package Fits?</h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-gray">
            Tell us about your event and we'll recommend the perfect package and add-ons
            for your budget and vision.
          </p>
          <Link to="/contact" className="btn-primary mt-8 inline-flex">
            Get A Custom Quote <HiOutlineArrowRight />
          </Link>
        </div>
      </Section>
    </>
  );
}
