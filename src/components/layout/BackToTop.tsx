import { HiArrowUp } from "react-icons/hi";
import { useScrolled } from "@/hooks/useScrolled";

export default function BackToTop() {
  const visible = useScrolled(500);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-24 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-bg/80 text-gold backdrop-blur-md transition-transform hover:scale-110 sm:bottom-28 sm:right-8"
    >
      <HiArrowUp size={18} />
    </button>
  );
}
