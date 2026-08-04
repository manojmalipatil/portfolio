"use client";

import React from "react";
import { motion } from "motion/react";
import profile from "@/data/profile.json";
import stats from "@/data/stats.json";
import HeroCanvas3D from "@/components/ui/HeroCanvas3D";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  const nameParts = profile.name.split(" ");
  const firstName = nameParts[0] || "MANOJ";
  const lastName = nameParts.slice(1).join(" ") || "MALIPATIL";

  const scrollToProjects = () => {
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const roles = ["SOFTWARE ENGINEER", "AI DEVELOPER", "BACKEND ENGINEER"];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden py-8 sm:py-12 lg:py-16"
    >
      {/* 3D Interactive Particle Field Background */}
      <HeroCanvas3D />

      {/* Subtle Background Radial Overlay & Tech Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, var(--color-text-primary) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 30% 40%, rgba(59, 130, 246, 0.12) 0%, transparent 65%)",
        }}
      />

      {/* Floating Vertical Decorative Text on Right */}
      <div
        className="hidden xl:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col gap-24 opacity-20 pointer-events-none z-10"
        style={{ writingMode: "vertical-rl" }}
      >
        <span className="text-[11px] font-mono uppercase tracking-[0.45em] text-[var(--color-text-primary)]">
          ENGINEERING
        </span>
        <span className="text-[11px] font-mono uppercase tracking-[0.45em] text-[var(--color-accent)]">
          INTELLIGENCE
        </span>
        <span className="text-[11px] font-mono uppercase tracking-[0.45em] text-[var(--color-text-primary)]">
          INFRASTRUCTURE
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10 w-full max-w-5xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start space-y-5 sm:space-y-6"
        >
          {/* Status & Tagline Badge */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-bg-secondary)] border border-[var(--color-accent)]/30 text-xs font-mono text-[var(--color-accent)] shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span>{profile.availability || "Open to Opportunities"}</span>
            </div>

            <div className="hidden sm:flex items-center gap-3 text-xs font-mono text-[var(--color-text-tertiary)] uppercase tracking-widest">
              <span className="w-6 h-[1px] bg-[var(--color-border-hover)]"></span>
              <span>{profile.tagline}</span>
            </div>
          </motion.div>

          {/* Refined Display Name Typography */}
          <motion.div variants={itemVariants} className="flex flex-col space-y-0.5">
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 via-zinc-200 to-zinc-400 leading-[1.0]">
              {firstName}
            </h1>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300 leading-[1.0] drop-shadow-[0_0_30px_rgba(59,130,246,0.3)]">
              {lastName}
            </h1>
          </motion.div>

          {/* Roles Pills */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2">
            {roles.map((role, i) => (
              <div key={role} className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/80 backdrop-blur-sm font-mono text-xs uppercase tracking-wider text-[var(--color-text-secondary)] hover:border-[var(--color-accent)]/40 transition-colors">
                  {role}
                </span>
                {i < roles.length - 1 && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]/40"></span>
                )}
              </div>
            ))}
          </motion.div>

          {/* Stats Bar Integrated */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 py-4 px-5 border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/60 backdrop-blur-md rounded-xl w-full shadow-lg"
          >
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-start gap-0.5">
                <div className="text-2xl sm:text-3xl font-bold text-[var(--color-accent)] font-mono tracking-tight flex items-baseline">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals || 0}
                    label=""
                  />
                </div>
                <div className="text-[11px] uppercase tracking-wider text-[var(--color-text-tertiary)] font-mono font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* CTAs and Quote */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full gap-4 pt-1"
          >
            <div className="flex flex-wrap gap-3">
              <button
                onClick={scrollToProjects}
                className="group relative inline-flex items-center gap-2.5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white uppercase font-mono text-xs sm:text-sm tracking-wider px-6 py-3 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.35)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] font-semibold"
              >
                <span>VIEW PROJECTS</span>
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-2 bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-tertiary)] text-[var(--color-text-primary)] uppercase font-mono text-xs sm:text-sm tracking-wider px-6 py-3 rounded-xl transition-all duration-300 border border-[var(--color-border)] hover:border-[var(--color-border-hover)] font-medium"
              >
                <span>RESUME</span>
                <svg className="w-4 h-4 text-[var(--color-text-tertiary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </a>
            </div>

            <div className="max-w-xs text-left sm:text-right hidden sm:block">
              <p className="font-mono text-xs text-[var(--color-text-secondary)] leading-relaxed">
                "I BUILD SYSTEMS THAT THINK. PREDICT.{" "}
                <span className="text-[var(--color-accent)] font-semibold relative inline-block">
                  TRANSFORM.
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 1.0, duration: 0.8, ease: "easeOut" as const }}
                    className="absolute -bottom-0.5 left-0 h-[2px] bg-[var(--color-accent)]"
                  />
                </span>
                "
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
