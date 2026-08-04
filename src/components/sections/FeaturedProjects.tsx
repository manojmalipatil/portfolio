"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import projectsData from "@/data/projects.json";
import ProjectCard from "@/components/ui/ProjectCard";
import ProjectModal from "@/components/ui/ProjectModal";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

export default function FeaturedProjects() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Derive categories and their counts
  const categoryData = useMemo(() => {
    const counts: Record<string, number> = { All: projectsData.length };
    
    projectsData.forEach((project) => {
      const cat = project.category || "Other";
      counts[cat] = (counts[cat] || 0) + 1;
    });

    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  }, []);

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.techStack.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = activeCategory === "All" || project.category === activeCategory || (activeCategory === "Other" && !project.category);

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const uniqueCategoriesForSubtitle = categoryData
    .filter(c => c.name !== "All" && c.name !== "Other")
    .map(c => c.name)
    .slice(0, 3)
    .join(", ")
    .replace(/,([^,]*)$/, " and$1"); // e.g. "AI/ML, backend systems, and full-stack development"

  return (
    <section id="projects" className="py-24 container mx-auto px-6">
      <div className="mb-16 text-center max-w-3xl mx-auto flex flex-col items-center">
        <span className="uppercase font-mono text-xs text-[var(--color-accent)] border border-[var(--color-accent)]/30 px-3 py-1 rounded-full mb-6 inline-block">
          WORK
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-6 font-serif tracking-tight">
          Projects
        </h2>
        <p className="text-[var(--color-text-secondary)] text-base max-w-lg mx-auto">
          {projectsData.length} projects spanning {uniqueCategoriesForSubtitle}.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col items-center gap-6 mb-12">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categoryData.map((cat, index) => (
            <div key={cat.name} className="flex items-center">
              <button
                onClick={() => setActiveCategory(cat.name)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2",
                  activeCategory === cat.name
                    ? "bg-[var(--color-accent)] text-white"
                    : "bg-transparent border border-[var(--color-border)] text-[var(--color-text-tertiary)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)]"
                )}
                aria-label={`Filter by ${cat.name}`}
              >
                <span>{cat.name}</span>
                <span className={cn(
                  "text-xs px-1.5 py-0.5 rounded-full bg-black/10",
                  activeCategory === cat.name ? "bg-black/20" : "bg-[var(--color-bg-secondary)]"
                )}>
                  {cat.count}
                </span>
              </button>
              {index < categoryData.length - 1 && (
                <span className="mx-2 w-1 h-1 rounded-full bg-[var(--color-border)]"></span>
              )}
            </div>
          ))}
        </div>

        <div className="relative w-full max-w-md">
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg pl-10 pr-4 py-3 text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-all placeholder:text-[var(--color-text-tertiary)]"
            aria-label="Search projects"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-tertiary)]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Projects Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <ProjectCard 
                project={project as Project} 
                onClick={() => setSelectedProject(project as Project)} 
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-16 text-[var(--color-text-tertiary)] bg-[var(--color-bg-secondary)] rounded-xl border border-[var(--color-border)] mt-8">
          <p className="text-lg mb-2">No projects found</p>
          <p className="text-sm">Try adjusting your search or category filter.</p>
        </div>
      )}

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
