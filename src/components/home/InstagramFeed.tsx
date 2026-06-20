import { FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { BUSINESS } from "@/data/site";

const posts = Array.from({ length: 6 }).map((_, i) => ({
  id: i,
  image: `https://picsum.photos/seed/insta${i}/500/500`,
}));

export default function InstagramFeed() {
  return (
    <Section className="bg-glass-card/30">
      <SectionHeading
        eyebrow="Follow Along"
        title="Latest From Instagram"
        description="Behind-the-scenes moments, recent shoots, and client features."
      />

      <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:grid-cols-6">
        {posts.map((post, i) => (
          <motion.a
            key={post.id}
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="group relative aspect-square overflow-hidden rounded-xl border border-glass-border"
          >
            <img
              src={post.image}
              alt="Instagram post from Vinay Swearos Photography"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-bg/60 opacity-0 transition-opacity group-hover:opacity-100">
              <FaInstagram className="text-2xl text-gold" />
            </div>
          </motion.a>
        ))}
      </div>

      <div className="mt-10 text-center">
        <a
          href={BUSINESS.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline inline-flex"
        >
          <FaInstagram /> Follow @vinayswearosphotography
        </a>
      </div>
    </Section>
  );
}
