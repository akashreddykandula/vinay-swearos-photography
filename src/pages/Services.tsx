import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineArrowRight } from "react-icons/hi";
import SEO from "@/seo/SEO";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES } from "@/data/services";

export default function Services() {
  return (
    <>
      <SEO
        title="Photography Services"
        description="Explore the full range of photography and cinematography services offered by Vinay Swearos Photography in Visakhapatnam — weddings, pre-wedding, fashion, baby, maternity, and cinematic films."
        path="/services"
      />

      <section className="pt-32 pb-10">
        <div className="container-section">
          <SectionHeading
            eyebrow="Our Services"
            title="Photography & Cinematography Services"
            description="Every service is tailored to your story — explore deliverables, process, and pricing for each."
            align="left"
          />
        </div>
      </section>

      <Section className="pt-0">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            >
              <Link
                to={`/services/${service.slug}`}
                className="group block overflow-hidden rounded-2xl border border-glass-border"
              >
                <div className="overflow-hidden">
                  <img
                    src={service.gallery[0]}
                    alt={service.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="glass-card rounded-t-none p-6">
                  <h3 className="font-heading text-xl font-semibold text-ink-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-gray">
                    {service.shortDescription}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold">
                    Explore Service <HiOutlineArrowRight />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>
    </>
  );
}
