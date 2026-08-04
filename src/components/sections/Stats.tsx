"use client";

import statsData from "@/data/stats.json";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export default function Stats() {
  return (
    <section className="bg-[var(--color-bg-secondary)] border-y border-[var(--color-border)] py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {statsData.map((stat, index) => (
            <AnimatedCounter
              key={index}
              value={stat.value}
              suffix={stat.suffix}
              decimals={stat.decimals || 0}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
