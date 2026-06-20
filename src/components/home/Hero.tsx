import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineArrowRight, HiStar } from "react-icons/hi";
import { BUSINESS } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-bg pt-20">
      <div className="absolute inset-0">
        <img
          src="https://picsum.photos/seed/herobg/1920/1080"
          alt="Cinematic wedding photography by Vinay Swearos Photography in Visakhapatnam"
          className="h-full w-full object-cover opacity-40"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/70 to-bg/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/40 to-transparent" />
      </div>

      <div className="container-section relative z-10 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass-card px-4 py-2 backdrop-blur-md"
        >
          <HiStar className="text-gold" />
          <span className="text-xs font-medium tracking-wide text-ink-white">
            {BUSINESS.rating}★ Rated · {BUSINESS.reviewCount}+ Reviews on Google
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          className="max-w-3xl font-heading text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl"
        >
          Capturing Moments.
          <br />
          <span className="gold-text italic">Creating Timeless</span> Memories.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
          className="mt-6 max-w-xl text-base text-ink-gray sm:text-lg"
        >
          Premium wedding, pre-wedding, fashion, and cinematic photography studio
          based in Visakhapatnam — turning your most important moments into
          heirloom-quality memories.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: "easeOut" }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link to="/contact" className="btn-primary">
            Book Your Shoot <HiOutlineArrowRight />
          </Link>
          <Link to="/portfolio" className="btn-outline">
            View Portfolio
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-16 grid max-w-md grid-cols-3 gap-6 border-t border-glass-border pt-8"
        >
          {[
            { label: "Weddings", value: "150+" },
            { label: "Experience", value: "6+ yrs" },
            { label: "Clients", value: "300+" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-heading text-2xl font-semibold text-ink-white sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-ink-gray">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
