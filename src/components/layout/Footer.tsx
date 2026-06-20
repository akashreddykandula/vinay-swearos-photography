import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaYoutube, FaWhatsapp } from "react-icons/fa";
import { HiOutlinePhone, HiOutlineLocationMarker, HiOutlineClock } from "react-icons/hi";
import { BUSINESS, NAV_LINKS } from "@/data/site";
import { SERVICES } from "@/data/services";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-glass-border bg-bg pt-16">
      <div className="container-section grid grid-cols-1 gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="font-heading text-2xl font-semibold">
            Vinay <span className="gold-text">Swearos</span>
          </h3>
          <p className="mt-3 text-sm text-ink-gray">{BUSINESS.tagline}</p>
          <div className="mt-5 flex gap-3">
            {[
              { Icon: FaInstagram, href: BUSINESS.instagramUrl, label: "Instagram" },
              { Icon: FaFacebookF, href: BUSINESS.facebookUrl, label: "Facebook" },
              { Icon: FaYoutube, href: BUSINESS.youtubeUrl, label: "YouTube" },
              { Icon: FaWhatsapp, href: BUSINESS.whatsappUrl, label: "WhatsApp" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-glass-border text-ink-white transition-colors hover:border-gold hover:text-gold"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-body text-sm font-semibold uppercase tracking-wider text-gold">
            Quick Links
          </h4>
          <ul className="space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="text-sm text-ink-gray transition-colors hover:text-ink-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-body text-sm font-semibold uppercase tracking-wider text-gold">
            Services
          </h4>
          <ul className="space-y-3">
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/services/${s.slug}`}
                  className="text-sm text-ink-gray transition-colors hover:text-ink-white"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-body text-sm font-semibold uppercase tracking-wider text-gold">
            Contact
          </h4>
          <ul className="space-y-4 text-sm text-ink-gray">
            <li className="flex items-start gap-3">
              <HiOutlineLocationMarker className="mt-0.5 shrink-0 text-gold" />
              {BUSINESS.location}
            </li>
            <li className="flex items-center gap-3">
              <HiOutlinePhone className="shrink-0 text-gold" />
              <a href={`tel:${BUSINESS.phoneRaw}`} className="hover:text-ink-white">
                {BUSINESS.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <HiOutlineClock className="shrink-0 text-gold" />
              {BUSINESS.availability}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-glass-border py-6">
        <div className="container-section flex flex-col items-center justify-between gap-3 text-xs text-ink-gray sm:flex-row">
          <p>
            © {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p>{BUSINESS.rating}★ Rated · {BUSINESS.reviewCount}+ Reviews</p>
        </div>
      </div>
    </footer>
  );
}
