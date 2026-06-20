import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { BUSINESS } from "@/data/site";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col gap-3 sm:bottom-8 sm:right-8">
      <a
        href={`tel:${BUSINESS.phoneRaw}`}
        aria-label="Call us"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-glass-card border border-glass-border text-gold shadow-glass backdrop-blur-md transition-transform hover:scale-110 sm:h-14 sm:w-14"
      >
        <FaPhoneAlt size={18} />
      </a>
      <a
        href={BUSINESS.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-bg shadow-gold transition-transform hover:scale-110 sm:h-14 sm:w-14"
      >
        <FaWhatsapp size={22} />
      </a>
    </div>
  );
}
