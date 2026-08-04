"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  title,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn("mb-12", align === "center" && "text-center")}
    >
      <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight">
        {title}
        <span className="text-[var(--color-accent)]">.</span>
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-[var(--color-text-tertiary)]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
