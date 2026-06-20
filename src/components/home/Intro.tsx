import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";

export default function Intro() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="container-section grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-3xl border border-glass-border">
            <img
              src="https://picsum.photos/seed/photographer/800/950"
              alt="Vinay, founder and lead photographer at Vinay Swearos Photography"
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-glass-border bg-bg/90 p-6 backdrop-blur-md sm:block">
            <p className="font-heading text-3xl font-semibold gold-text">6+</p>
            <p className="text-xs uppercase tracking-wider text-ink-gray">
              Years of Experience
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-eyebrow">Meet Your Photographer</span>
          <h2 className="section-title">
            Storytelling Through <span className="gold-text italic">Light & Emotion</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink-gray sm:text-lg">
            For over six years, Vinay has been documenting the most important days
            in people's lives across Visakhapatnam — from intimate engagements to
            grand wedding celebrations. His approach blends candid documentary
            photography with cinematic visual storytelling, ensuring every frame
            feels authentic, timeless, and deeply personal.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink-gray sm:text-lg">
            What started as a passion for capturing fleeting moments has grown
            into a full-service photography and cinematography studio trusted by
            300+ clients and rated 4.9★ on Google.
          </p>
          <Link to="/about" className="btn-outline mt-8 inline-flex">
            Our Story <HiOutlineArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
