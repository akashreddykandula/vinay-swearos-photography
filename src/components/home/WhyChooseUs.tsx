import { motion } from "framer-motion";
import {
  HiOutlineSparkles,
  HiOutlineClock,
  HiOutlineCamera,
  HiOutlineHeart,
} from "react-icons/hi";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

const REASONS = [
  {
    icon: HiOutlineSparkles,
    title: "Cinematic Visual Style",
    description:
      "Every frame is composed and color-graded with a premium, film-inspired aesthetic.",
  },
  {
    icon: HiOutlineClock,
    title: "On-Time, Every Time",
    description:
      "Punctual arrivals and reliable delivery timelines — no chasing for your photos.",
  },
  {
    icon: HiOutlineCamera,
    title: "Pro-Grade Equipment",
    description:
      "Full-frame cameras, prime lenses, drones, and studio lighting for flawless results.",
  },
  {
    icon: HiOutlineHeart,
    title: "Genuine, Candid Approach",
    description:
      "We document real emotions, not forced poses — memories that feel authentically yours.",
  },
];

export default function WhyChooseUs() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Why Choose Us"
        title="The Vinay Swearos Difference"
        description="A studio built on trust, craftsmanship, and a relentless focus on your story."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {REASONS.map((reason, i) => (
          <motion.div
            key={reason.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-card p-7 text-center"
          >
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold">
              <reason.icon size={26} />
            </div>
            <h3 className="font-heading text-lg font-semibold text-ink-white">
              {reason.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-gray">
              {reason.description}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
