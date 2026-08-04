"use client";

import { motion } from "motion/react";
import type { Leadership as LeadershipType } from "@/types";
import leadershipData from "@/data/leadership.json";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Leadership() {
  const leadershipRoles = leadershipData as LeadershipType[];

  return (
    <section id="leadership" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-2">
              Leadership
            </h2>
            <p className="text-lg text-[var(--color-text-secondary)]">
              Beyond the code
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {leadershipRoles.map((role) => (
              <motion.div
                key={role.id}
                variants={itemVariants}
                className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-xl p-6 transition-colors hover:border-[var(--color-border-hover)]"
              >
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                    {role.organization}
                  </h3>
                  <div className="text-[var(--color-accent)] text-sm font-mono mt-1">
                    {role.role}
                  </div>
                </div>

                <p className="text-[var(--color-text-secondary)] mb-4">
                  {role.description}
                </p>

                {role.highlights.length > 0 && (
                  <ul className="space-y-2">
                    {role.highlights.map((highlight, index) => (
                      <li key={index} className="flex gap-2 text-sm text-[var(--color-text-secondary)]">
                        <span className="text-[var(--color-accent)] mt-1 flex-shrink-0">
                          <svg xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                            <circle cx="12" cy="12" r="6" />
                          </svg>
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
