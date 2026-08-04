"use client";

import { motion } from "motion/react";
import profile from "@/data/profile.json";
import experience from "@/data/experience.json";


const focusAreas = [
  { label: "Backend Systems", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" /></svg> },
  { label: "AI/ML", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg> },
  { label: "Data Processing", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg> }
];

export default function About() {
  const education = profile.education;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
  };

  return (
    <section id="about" className="py-24 container mx-auto px-6 relative">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-5 gap-12 lg:gap-16 items-start"
      >
        {/* Left Column (Content) */}
        <div className="md:col-span-3 space-y-8">
          <motion.div variants={itemVariants} className="space-y-4">
            <span className="section-badge">PROFILE</span>
            <h2 className="text-4xl font-bold text-[var(--color-text-primary)]">About Me</h2>
          </motion.div>
          
          <motion.div variants={itemVariants} className="text-lg leading-relaxed text-[var(--color-text-secondary)] space-y-4">
            <p>{profile.summary}</p>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-center text-[var(--color-text-tertiary)] gap-2">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{profile.location}</span>
          </motion.div>

          <motion.div variants={itemVariants} className="pt-4">
            <h3 className="text-sm font-mono text-[var(--color-text-tertiary)] uppercase tracking-wider mb-4">Core Focus Areas</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {focusAreas.map((area, idx) => (
                <div key={idx} className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-xl p-4 flex flex-col items-start gap-3 transition-colors hover:border-[var(--color-accent)]/50 group">
                  <div className="text-[var(--color-accent)] group-hover:scale-110 transition-transform duration-300">
                    {area.icon}
                  </div>
                  <span className="text-sm font-medium text-[var(--color-text-primary)]">{area.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column (Avatar & Education) */}
        <div className="md:col-span-2 flex flex-col items-center md:items-end space-y-8 mt-4 md:mt-0">
          {/* Studio Profile Photo Card */}
          <motion.div variants={itemVariants} className="relative rounded-2xl p-1 bg-gradient-to-br from-[var(--color-accent)]/50 via-[var(--color-accent)]/20 to-transparent shadow-[0_0_40px_rgba(59,130,246,0.25)] group">
            <div className="w-64 sm:w-72 h-[380px] sm:h-[420px] rounded-2xl bg-[var(--color-bg-primary)] shadow-2xl relative z-10 overflow-hidden border border-[var(--color-border)]">
              <img
                src={profile.avatarUrl || "/manoj.png"}
                alt={profile.name}
                className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-primary)]/80 via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-[var(--color-text-primary)] z-20">
                <span className="px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-white/10 font-semibold">{profile.name}</span>
                <span className="px-2 py-1 rounded-md bg-[var(--color-accent)]/80 text-white font-mono text-[10px]">AI / BE</span>
              </div>
            </div>
          </motion.div>

          {/* Education Info */}
          {education && (
            <motion.div variants={itemVariants} className="w-full max-w-[280px] bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-xl p-6 space-y-3 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>
              </div>
              <div className="flex items-center gap-2 text-[var(--color-text-primary)] font-semibold relative z-10">
                <svg className="w-5 h-5 text-[var(--color-accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                </svg>
                <h3 className="text-sm tracking-wide uppercase font-mono">Education</h3>
              </div>
              <div className="relative z-10">
                <div className="text-sm font-medium text-[var(--color-text-primary)] leading-tight">{education.role}</div>
                <div className="text-sm text-[var(--color-text-secondary)] mt-2">{education.company}</div>
                <div className="text-xs text-[var(--color-text-tertiary)] font-mono mt-3 px-2 py-1 bg-[var(--color-bg-tertiary)] inline-block rounded">{education.duration}</div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
