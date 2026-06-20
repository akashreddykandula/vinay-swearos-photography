import { Navigate, useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiCheck, HiOutlineArrowRight } from "react-icons/hi";
import SEO from "@/seo/SEO";
import Section from "@/components/ui/Section";
import FAQAccordion from "@/components/ui/FAQAccordion";
import { getServiceBySlug, SERVICES } from "@/data/services";

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) return <Navigate to="/services" replace />;

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <SEO
        title={service.title}
        description={service.shortDescription}
        path={`/services/${service.slug}`}
      />

      {/* Hero */}
      <section className="relative flex min-h-[55vh] items-end overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img
            src={service.gallery[0]}
            alt={service.title}
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/80 to-bg/30" />
        </div>
        <div className="container-section relative z-10 pb-16">
          <span className="section-eyebrow">Service</span>
          <h1 className="section-title max-w-2xl">{service.title}</h1>
          <p className="mt-4 max-w-xl text-base text-ink-gray sm:text-lg">
            {service.shortDescription}
          </p>
          <Link to="/contact" className="btn-primary mt-8 inline-flex">
            Book This Service <HiOutlineArrowRight />
          </Link>
        </div>
      </section>

      {/* Overview + Deliverables */}
      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-heading text-2xl font-semibold text-ink-white">Overview</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-gray">{service.overview}</p>

            <h2 className="mt-12 font-heading text-2xl font-semibold text-ink-white">
              Our Process
            </h2>
            <div className="mt-6 space-y-6">
              {service.process.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex gap-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-gradient font-heading font-bold text-bg">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-ink-white">
                      {step.step}
                    </h3>
                    <p className="mt-1 text-sm text-ink-gray">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="glass-card h-fit p-7">
            <h3 className="font-heading text-lg font-semibold text-ink-white">
              What's Included
            </h3>
            <ul className="mt-5 space-y-3">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-ink-gray">
                  <HiCheck className="mt-0.5 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/pricing" className="btn-primary mt-7 w-full">
              View Pricing
            </Link>
          </div>
        </div>
      </Section>

      {/* Gallery */}
      <Section className="bg-glass-card/30">
        <h2 className="mb-8 font-heading text-2xl font-semibold text-ink-white">
          {service.title} Gallery
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {service.gallery.map((img, i) => (
            <div key={i} className="overflow-hidden rounded-xl border border-glass-border">
              <img
                src={img}
                alt={`${service.title} sample ${i + 1}`}
                loading="lazy"
                className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
          ))}
        </div>
      </Section>

      {/* FAQs */}
      <Section>
        <h2 className="mb-8 text-center font-heading text-2xl font-semibold text-ink-white">
          {service.title} FAQs
        </h2>
        <FAQAccordion items={service.faqs} />
      </Section>

      {/* Related services */}
      <Section className="bg-glass-card/30">
        <h2 className="mb-8 font-heading text-2xl font-semibold text-ink-white">
          You May Also Like
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {related.map((s) => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              className="glass-card group block overflow-hidden p-0"
            >
              <img
                src={s.gallery[0]}
                alt={s.title}
                loading="lazy"
                className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="p-5">
                <h3 className="font-heading text-lg font-semibold text-ink-white">{s.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
