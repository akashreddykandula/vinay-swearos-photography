import type { ElementType } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GiDiamondRing, GiFilmStrip, GiBabyBottle } from "react-icons/gi";
import { FaCamera, FaHeart, FaBirthdayCake } from "react-icons/fa";
//import { GiDrone } from "react-icons/gi";
import { PiFlowerLotusBold } from "react-icons/pi";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES } from "@/data/services";

const ICONS: Record<string, ElementType> = {
  ring: GiDiamondRing,
  heart: FaHeart,
  sparkle: GiDiamondRing,
  cake: FaBirthdayCake,
  camera: FaCamera,
  baby: GiBabyBottle,
  flower: PiFlowerLotusBold,
  film: GiFilmStrip,
  //drone: GiDrone,
};

export default function ServicesOverview() {
  return (
    <Section className="bg-[#111111] border border-gold/20">
      <SectionHeading
        eyebrow="What We Offer"
        title="Photography & Cinematography Services"
        description="From weddings to fashion editorials, we offer a full suite of premium visual storytelling services."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, i) => {
          const Icon = ICONS[service.icon] || FaCamera;
          return (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            >
              <Link
                to={`/services/${service.slug}`}
                className="group glass-card flex h-full flex-col p-7 transition-all duration-300 hover:border-gold/50 hover:bg-glass-card/80"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gold-gradient text-bg">
                  <Icon size={22} />
                </div>
                <h3 className="font-heading text-xl font-semibold text-ink-white">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-gray">
                  {service.shortDescription}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-gold opacity-0 transition-opacity group-hover:opacity-100">
                  Learn More →
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
