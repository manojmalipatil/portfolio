"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { Experience } from "@/types";
import experienceData from "@/data/experience.json";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Experience() {
  const experiences = experienceData as Experience[];

  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="mb-16 space-y-4">
            <span className="section-badge">CAREER</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text-primary)]">
              Experience
            </h2>
          </div>

          <div className="flex flex-col gap-8 md:gap-10">
            {experiences.map((exp, index) => {
              return (
                <motion.div
                  key={exp.id}
                  variants={itemVariants}
                  className="relative pl-6 md:pl-8 before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-[var(--color-accent)] before:rounded-full"
                >
                  <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-2xl p-6 md:p-8 transition-colors hover:border-[var(--color-border-hover)]">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <h3 className="text-2xl font-bold text-[var(--color-text-primary)]">
                            {exp.role}
                          </h3>
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full font-mono text-[10px] uppercase tracking-wider text-[var(--color-accent)] border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/5">
                            {exp.type === "work" ? "INTERNSHIP" : exp.type.toUpperCase()}
                          </span>
                        </div>
                        <div className="text-lg">
                          <a href="#" className="text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors font-medium relative group inline-flex items-center gap-1">
                            {exp.company}
                            <svg className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </a>
                          {exp.team && <span className="text-[var(--color-text-tertiary)] ml-2">• {exp.team}</span>}
                        </div>
                      </div>
                      <div className="flex flex-col items-start md:items-end text-sm font-mono text-[var(--color-text-tertiary)]">
                        <span>{exp.duration}</span>
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <p className="text-[var(--color-text-secondary)] text-base mb-6 leading-relaxed">
                      {exp.description}
                    </p>

                    {exp.achievements.length > 0 && (
                      <ul className="space-y-3 mb-8">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex gap-3 text-[var(--color-text-secondary)] leading-relaxed">
                            <span className="text-[var(--color-accent)] mt-1 flex-shrink-0">
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                              </svg>
                            </span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {(exp.techStack.length > 0 || exp.certificateUrl) && (
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-[var(--color-border)]">
                        {exp.techStack.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {exp.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="bg-[var(--color-accent)]/10 text-[var(--color-accent)] border border-[var(--color-accent)]/20 text-xs px-3 py-1 rounded-full font-mono transition-colors hover:bg-[var(--color-accent)]/20"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        ) : <div />}

                        {exp.certificateUrl && (
                          <a
                            href={exp.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--color-accent)]/10 hover:bg-[var(--color-accent)]/20 text-[var(--color-accent)] border border-[var(--color-accent)]/30 text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-300 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] shrink-0"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                            </svg>
                            <span>GET CERTIFICATE</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
