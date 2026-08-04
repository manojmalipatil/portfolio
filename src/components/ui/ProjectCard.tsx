"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  const displayTechStack = project.techStack?.slice(0, 4) || [];
  const extraTechCount = (project.techStack?.length || 0) - 4;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      onClick={onClick}
      className={cn(
        "group relative bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-xl p-6 cursor-pointer",
        "hover:border-[var(--color-accent)]/40 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)] hover:scale-[1.01] transition-all duration-300 flex flex-col h-full"
      )}
      tabIndex={0}
      role="button"
      aria-label={`View project details for ${project.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <div className="flex justify-between items-center mb-2">
        {project.category && (
          <span className="text-xs uppercase font-mono bg-[var(--color-accent)]/10 text-[var(--color-accent)] border border-[var(--color-accent)]/20 px-2 py-0.5 rounded">
            {project.category}
          </span>
        )}
        <span className="text-xs text-[var(--color-text-tertiary)] font-mono">
          {project.year}
        </span>
      </div>
      
      <h3 className="text-xl font-bold text-[var(--color-text-primary)] mt-4 mb-2 group-hover:text-[var(--color-accent)] transition-colors">
        {project.title}
      </h3>
      
      <p className="text-[var(--color-text-secondary)] text-sm line-clamp-2 mb-4 flex-grow">
        {project.summary}
      </p>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {displayTechStack.map((tech) => (
          <span
            key={tech}
            className="bg-[var(--color-accent)]/10 text-[var(--color-accent)] text-xs px-2.5 py-1 rounded-md font-mono border border-[var(--color-accent)]/20"
          >
            {tech}
          </span>
        ))}
        {extraTechCount > 0 && (
          <span className="bg-[var(--color-accent)]/10 text-[var(--color-accent)] text-xs px-2.5 py-1 rounded-md font-mono border border-[var(--color-accent)]/20">
            +{extraTechCount}
          </span>
        )}
      </div>

      <div className="flex justify-between items-center mt-auto pt-4 border-t border-[var(--color-border)]">
        <span className="text-xs text-[var(--color-text-tertiary)] font-mono uppercase">
          {project.category}
        </span>
        <div className="text-[var(--color-accent)] transform group-hover:translate-x-2 transition-transform duration-300">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </div>
      </div>
    </motion.article>
  );
}
