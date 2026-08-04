"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { TimelineEntry } from "@/types";
import timelineData from "@/data/timeline.json";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const typeColors: Record<TimelineEntry["type"], string> = {
  education: "bg-blue-500/20 border-blue-500",
  work: "bg-emerald-500/20 border-emerald-500",
  project: "bg-purple-500/20 border-purple-500",
  achievement: "bg-amber-500/20 border-amber-500",
};

export default function Timeline() {
  const entries = timelineData as TimelineEntry[];

  return (
    <section id="journey" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-2">
              Journey
            </h2>
            <p className="text-lg text-[var(--color-text-secondary)]">
              Key milestones
            </p>
          </div>

          <div className="relative pl-6 md:pl-8 border-l border-[var(--color-border)] ml-4">
            <div className="flex flex-col gap-10">
              {entries.map((entry, index) => (
                <motion.div key={index} variants={itemVariants} className="relative">
                  {/* Dot */}
                  <div
                    className={cn(
                      "absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2",
                      typeColors[entry.type]
                    )}
                  />
                  
                  <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-2">
                    <span className="font-mono text-[var(--color-accent)] font-semibold flex-shrink-0">
                      {entry.year}
                    </span>
                    <h3 className="text-lg font-medium text-[var(--color-text-primary)]">
                      {entry.title}
                    </h3>
                  </div>
                  
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    {entry.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
