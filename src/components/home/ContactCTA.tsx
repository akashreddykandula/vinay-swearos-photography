import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineArrowRight, HiOutlinePhone } from "react-icons/hi";
import { BUSINESS } from "@/data/site";

export default function ContactCTA() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0">
        <img
          src="https://picsum.photos/seed/ctabg/1920/800"
          alt="Wedding celebration backdrop"
          loading="lazy"
          className="h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/85 to-bg/85" />
      </div>

      <div className="container-section relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">Let's Create Something Timeless</span>
          <h2 className="section-title mx-auto max-w-2xl">
            Ready To Capture Your <span className="gold-text italic">Story?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-ink-gray sm:text-lg">
            Limited dates available each month. Reach out today to check
            availability and lock in your preferred date.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Book a Shoot <HiOutlineArrowRight />
            </Link>
            <a href={`tel:${BUSINESS.phoneRaw}`} className="btn-outline">
              <HiOutlinePhone /> {BUSINESS.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
