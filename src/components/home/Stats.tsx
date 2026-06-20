import { STATS } from "@/data/site";
import { useCounter } from "@/hooks/useCounter";

function StatItem({ value, label, suffix }: { value: number; label: string; suffix: string }) {
  const isDecimal = !Number.isInteger(value);
  const { value: animated, ref } = useCounter({ end: value, decimals: isDecimal ? 1 : 0 });

  return (
    <div ref={ref} className="text-center">
      <p className="font-heading text-4xl font-semibold text-ink-white sm:text-5xl">
        {animated}
        <span className="gold-text">{suffix}</span>
      </p>
      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-ink-gray sm:text-sm">
        {label}
      </p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="border-y border-glass-border bg-glass-card/40 py-16">
      <div className="container-section grid grid-cols-2 gap-10 sm:grid-cols-4">
        {STATS.map((stat) => (
          <StatItem key={stat.label} value={stat.value} label={stat.label} suffix={stat.suffix} />
        ))}
      </div>
    </section>
  );
}
