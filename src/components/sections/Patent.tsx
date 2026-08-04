"use client";

import { motion } from "motion/react";
import patentData from "@/data/patent.json";
import type { Patent } from "@/types";

export default function Patent() {
  const patent = patentData as Patent;

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
  };

  return (
    <section id="patents" className="py-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="space-y-8"
        >
          <div className="space-y-4">
            <span className="section-badge">INNOVATION</span>
          </div>

          <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] border-l-4 border-l-[var(--color-accent)] rounded-xl p-8 md:p-12 relative overflow-hidden group hover:border-[var(--color-border-hover)] transition-colors">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <svg className="w-48 h-48" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>

            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
              {/* Large Icon */}
              <div className="flex-shrink-0 text-[var(--color-accent)] bg-[var(--color-bg-primary)] p-4 rounded-2xl border border-[var(--color-border)]">
                <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>

              <div className="flex-1 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <span className="inline-flex items-center self-start gap-1.5 px-3 py-1 rounded-full font-mono text-xs uppercase tracking-wider text-green-500 border border-green-500/20 bg-green-500/10">
                    {patent.status} Patent
                  </span>
                  
                  <div className="font-mono text-[var(--color-accent)] text-lg font-medium tracking-wide">
                    {patent.applicationNumber}
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-[var(--color-text-primary)] mb-3 leading-tight">
                    {patent.title}
                  </h3>
                  <div className="text-[var(--color-text-tertiary)] font-mono text-sm uppercase tracking-wider flex items-center gap-2">
                    <span>{patent.authority}</span>
                    <span>•</span>
                    <span>{patent.filingDate}</span>
                  </div>
                </div>

                <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
                  {patent.description}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
