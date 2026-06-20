import { motion } from "framer-motion";
import { HiOutlineArrowRight } from "react-icons/hi";
import { Link } from "react-router-dom";
import SEO from "@/seo/SEO";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { TIMELINE } from "@/data/content";
import { BUSINESS } from "@/data/site";

const ACHIEVEMENTS = [
  { value: "150+", label: "Weddings Captured" },
  { value: "300+", label: "Happy Clients" },
  { value: "4.9★", label: "Google Rating" },
  { value: "6+", label: "Years of Experience" },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn the story behind Vinay Swearos Photography — Visakhapatnam's premium wedding and cinematic photography studio."
        path="/about"
      />

      {/* Hero */}
      <section className="relative flex min-h-[60vh] items-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img
            src="https://picsum.photos/seed/aboutbg/1920/900"
            alt="Vinay Swearos Photography studio"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/80 to-bg/40" />
        </div>
        <div className="container-section relative z-10 py-20 text-center">
          <span className="section-eyebrow">Our Story</span>
          <h1 className="section-title mx-auto max-w-3xl">
            More Than Photography — <span className="gold-text italic">It's Legacy</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-ink-gray sm:text-lg">
            Based in {BUSINESS.location}, we've spent six years crafting visual
            stories that families treasure for generations.
          </p>
        </div>
      </section>

      {/* Story */}
      <Section>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-3xl border border-glass-border"
          >
            <img
              src="https://picsum.photos/seed/aboutstory/800/950"
              alt="Vinay at work on location"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-eyebrow">The Photographer's Story</span>
            <h2 className="section-title">A Passion That Became A Promise</h2>
            <p className="mt-6 text-base leading-relaxed text-ink-gray sm:text-lg">
              Vinay picked up his first camera while documenting friends' college
              events — and quickly realized that freezing a fleeting emotion in a
              single frame was a kind of magic he wanted to spend his life
              perfecting. What began with a borrowed DSLR has grown into Vinay
              Swearos Photography, a full-service studio trusted by hundreds of
              families across Visakhapatnam.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-gray sm:text-lg">
              Every wedding, every portrait, every cinematic film carries the same
              promise: to capture moments exactly as they felt, not just as they
              looked.
            </p>
          </motion.div>
        </div>
      </Section>

      {/* Timeline */}
      <Section className="bg-glass-card/30">
        <SectionHeading eyebrow="Our Journey" title="Milestones Along The Way" />
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-4 top-0 h-full w-px bg-glass-border sm:left-1/2" />
          <div className="space-y-12">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex flex-col gap-2 pl-12 sm:w-1/2 sm:pl-0 sm:pr-12 ${
                  i % 2 === 1 ? "sm:ml-auto sm:pl-12 sm:pr-0 sm:text-left" : "sm:text-right"
                }`}
              >
                <div className="absolute left-2.5 top-1.5 h-3 w-3 rounded-full bg-gold sm:left-auto sm:right-[-7px] sm:translate-x-1/2" />
                <span className="font-heading text-xl font-bold gold-text">{item.year}</span>
                <h3 className="font-heading text-lg font-semibold text-ink-white">
                  {item.title}
                </h3>
                <p className="text-sm text-ink-gray">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Achievements */}
      <Section>
        <SectionHeading eyebrow="By The Numbers" title="Achievements We're Proud Of" />
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {ACHIEVEMENTS.map((a) => (
            <div key={a.label} className="glass-card p-6 text-center">
              <p className="font-heading text-3xl font-bold gold-text sm:text-4xl">{a.value}</p>
              <p className="mt-2 text-xs uppercase tracking-wider text-ink-gray">{a.label}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Vision / Mission / Philosophy */}
      <Section className="bg-glass-card/30">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: "Our Vision",
              text: "To be Visakhapatnam's most trusted name in premium visual storytelling — known for craftsmanship and authenticity.",
            },
            {
              title: "Our Mission",
              text: "To preserve life's most meaningful moments through honest, cinematic photography that families cherish for generations.",
            },
            {
              title: "Studio Philosophy",
              text: "We believe great photography isn't staged — it's discovered. We chase real emotion over perfect poses, every time.",
            },
          ].map((item) => (
            <div key={item.title} className="glass-card p-8">
              <h3 className="font-heading text-xl font-semibold gold-text">{item.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-gray">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="text-center">
          <h2 className="section-title">Let's Tell Your Story Together</h2>
          <Link to="/contact" className="btn-primary mt-8 inline-flex">
            Get In Touch <HiOutlineArrowRight />
          </Link>
        </div>
      </Section>
    </>
  );
}
