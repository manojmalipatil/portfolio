"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { SkillCategory } from "@/types";
import skillsData from "@/data/skills.json";
import { cn } from "@/lib/utils";

const skillLevels: Record<string, number> = {
  "Java": 5, "Python": 5, "JavaScript": 4,
  "FastAPI": 4, "Node.js": 4, "Express.js": 4, "REST APIs": 5, "Streamlit": 4, "OpenCV": 3,
  "XGBoost": 4, "BERT": 3, "LLaMA": 3, "Scikit-learn": 4, "Computer Vision": 4, "NLP": 4, "LangGraph": 3,
  "MongoDB": 4, "SQL": 5, "PostgreSQL": 4, "SQLite": 4, "Redis": 3,
  "Git": 5, "GitHub": 5, "Cloudflare": 3, "LiveKit": 3
};

const getSkillLevel = (skill: string) => skillLevels[skill] || 3;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

function CategoryIcon({ category }: { category: string }) {
  if (category.toLowerCase().includes("language")) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
    );
  }
  if (category.toLowerCase().includes("framework")) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
    );
  }
  if (category.toLowerCase().includes("machine") || category.toLowerCase().includes("ai")) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10H12V2z"></path><path d="M12 2a10 10 0 1 1-10 10h10V2z"></path><circle cx="12" cy="12" r="2"></circle></svg>
    );
  }
  if (category.toLowerCase().includes("database")) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("ALL SYSTEMS");
  const categories = skillsData as SkillCategory[];

  const totalSkills = categories.reduce((sum, cat) => sum + cat.items.length, 0);
  const totalDomains = categories.length;

  const displayCategories = activeCategory === "ALL SYSTEMS"
    ? categories
    : categories.filter(c => c.category === activeCategory);

  return (
    <section id="skills" className="py-24 container mx-auto px-6">
      <div className="mb-16 text-center max-w-3xl mx-auto flex flex-col items-center">
        <span className="uppercase font-mono text-xs text-[var(--color-accent)] border border-[var(--color-accent)]/30 px-3 py-1 rounded-full mb-6 inline-block">
          DATA VAULT
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-6 font-serif tracking-tight">
          Skill Arsenal
        </h2>
        <p className="text-[var(--color-text-secondary)] text-base">
          {totalSkills} core technologies across {totalDomains} domains
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-16">
        <button
          onClick={() => setActiveCategory("ALL SYSTEMS")}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase font-mono tracking-wider transition-all duration-300",
            activeCategory === "ALL SYSTEMS"
              ? "bg-[var(--color-accent)] text-white"
              : "bg-transparent border border-[var(--color-border)] text-[var(--color-text-tertiary)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)]"
          )}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
          ALL SYSTEMS
          <span className={cn(
            "ml-1 px-1.5 py-0.5 rounded-full text-[10px]",
            activeCategory === "ALL SYSTEMS" ? "bg-black/20" : "bg-[var(--color-bg-secondary)]"
          )}>{totalSkills}</span>
        </button>

        {categories.map((cat) => (
          <button
            key={cat.category}
            onClick={() => setActiveCategory(cat.category)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase font-mono tracking-wider transition-all duration-300",
              activeCategory === cat.category
                ? "bg-[var(--color-accent)] text-white"
                : "bg-transparent border border-[var(--color-border)] text-[var(--color-text-tertiary)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)]"
            )}
          >
            <CategoryIcon category={cat.category} />
            {cat.category}
            <span className={cn(
              "ml-1 px-1.5 py-0.5 rounded-full text-[10px]",
              activeCategory === cat.category ? "bg-black/20" : "bg-[var(--color-bg-secondary)]"
            )}>{cat.items.length}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="space-y-16">
        <AnimatePresence mode="popLayout">
          {displayCategories.map((category) => (
            <motion.div
              key={category.category}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="w-full"
            >
              <div className="flex items-center gap-3 mb-6 border-b border-[var(--color-border)] pb-2">
                <div className="text-[var(--color-accent)]">
                  <CategoryIcon category={category.category} />
                </div>
                <h3 className="uppercase font-mono text-sm text-[var(--color-accent)] tracking-wider">
                  {category.category}
                </h3>
                <span className="text-xs font-mono text-[var(--color-text-tertiary)] ml-auto">
                  [{category.items.length}]
                </span>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
              >
                {category.items.map((skill) => {
                  const level = getSkillLevel(skill);
                  return (
                    <motion.div
                      key={skill}
                      variants={itemVariants}
                      className="group bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-xl p-4 hover:border-[var(--color-accent)]/30 transition-all duration-300"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-xs font-mono text-[var(--color-accent)] bg-[var(--color-accent)]/10 px-2 py-0.5 rounded-md">
                          ◆ LVL {level}
                        </span>
                      </div>
                      <h4 className="text-base font-semibold text-[var(--color-text-primary)] mb-4">
                        {skill}
                      </h4>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((dot) => (
                          <div
                            key={dot}
                            className={cn(
                              "w-2 h-2 rounded-full",
                              dot <= level ? "bg-[var(--color-accent)]" : "bg-[var(--color-bg-tertiary)]"
                            )}
                          />
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
