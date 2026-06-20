import { FaWhatsapp } from "react-icons/fa";
import {
  HiOutlinePhone,
  HiOutlineLocationMarker,
  HiOutlineClock,
  HiOutlineMail,
} from "react-icons/hi";
import SEO from "@/seo/SEO";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/contact/ContactForm";
import { BUSINESS } from "@/data/site";

export default function Contact() {
  const mapEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    BUSINESS.location
  )}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with Vinay Swearos Photography in Visakhapatnam — call, WhatsApp, or send an enquiry to book your wedding, pre-wedding, or event shoot."
        path="/contact"
      />

      <section className="pt-32 pb-10">
        <div className="container-section">
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let's Plan Your Shoot"
            description="Reach out via form, call, or WhatsApp — we typically respond within a few hours."
          />
        </div>
      </section>

      <Section className="pt-0">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <div className="glass-card space-y-5 p-7">
              <div className="flex items-start gap-4">
                <HiOutlineLocationMarker className="mt-1 shrink-0 text-xl text-gold" />
                <div>
                  <p className="font-semibold text-ink-white">Studio Address</p>
                  <p className="text-sm text-ink-gray">{BUSINESS.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <HiOutlinePhone className="mt-1 shrink-0 text-xl text-gold" />
                <div>
                  <p className="font-semibold text-ink-white">Call Us</p>
                  <a href={`tel:${BUSINESS.phoneRaw}`} className="text-sm text-ink-gray hover:text-gold">
                    {BUSINESS.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <HiOutlineMail className="mt-1 shrink-0 text-xl text-gold" />
                <div>
                  <p className="font-semibold text-ink-white">Email</p>
                  <p className="text-sm text-ink-gray">hello@vinayswearosphotography.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <HiOutlineClock className="mt-1 shrink-0 text-xl text-gold" />
                <div>
                  <p className="font-semibold text-ink-white">Business Hours</p>
                  <p className="text-sm text-ink-gray">{BUSINESS.availability}</p>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-glass-border pt-5 sm:flex-row">
                <a
                  href={BUSINESS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-bg transition-transform hover:scale-105"
                >
                  <FaWhatsapp size={18} /> WhatsApp
                </a>
                <a href={`tel:${BUSINESS.phoneRaw}`} className="btn-outline flex-1 text-sm">
                  <HiOutlinePhone /> Call Now
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-glass-border">
              <iframe
                title="Vinay Swearos Photography Studio Location"
                src={mapEmbedSrc}
                width="100%"
                height="320"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <ContactForm />
        </div>
      </Section>
    </>
  );
}
