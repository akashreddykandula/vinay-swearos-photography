import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { NAV_LINKS, BUSINESS } from "@/data/site";
import { useScrolled } from "@/hooks/useScrolled";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(30);
  const location = useLocation();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-bg/80 backdrop-blur-md border-b border-glass-border shadow-glass"
          : "bg-transparent"
      }`}
    >
      <nav className="container-section flex h-20 items-center justify-between">
        <Link to="/" className="flex flex-col leading-tight" onClick={() => setOpen(false)}>
          <span className="font-heading text-xl font-semibold tracking-wide text-ink-white sm:text-2xl">
            Vinay <span className="gold-text">Swearos</span>
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-ink-gray">
            Photography
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `relative font-body text-sm font-medium tracking-wide transition-colors hover:text-gold ${
                  isActive ? "text-gold" : "text-ink-white/90"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn-primary !px-6 !py-2.5 text-xs">
            Book a Shoot
          </Link>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="z-50 flex h-10 w-10 items-center justify-center rounded-full border border-glass-border text-ink-white lg:hidden"
        >
          {open ? <HiX size={22} /> : <HiMenu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-20 z-40 border-b border-glass-border bg-bg/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-section flex flex-col gap-1 py-6">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-3 font-body text-base font-medium ${
                      isActive ? "bg-glass-card text-gold" : "text-ink-white/90"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="btn-primary mt-3 w-full"
              >
                Book a Shoot
              </Link>
              <a href={`tel:${BUSINESS.phoneRaw}`} className="btn-outline mt-2 w-full">
                Call {BUSINESS.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* close mobile menu on route change is handled by key */}
      <span className="sr-only">{location.pathname}</span>
    </header>
  );
}
