"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import profileData from "@/data/profile.json";
import navigationData from "@/data/navigation.json";
import type { NavLink } from "@/types";
import { cn } from "@/lib/utils";

interface SidebarProps {
  onCommandPaletteOpen: () => void;
}

export default function Sidebar({ onCommandPaletteOpen }: SidebarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Track active section via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        if (visibleSections.length > 0) {
          // Get the section that takes up the most screen space or is closest to the top
          // For simplicity, we just take the first one
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -80% 0px" } // Adjust this to trigger when section is in upper part of viewport
    );

    const sections = (navigationData as NavLink[]).map((item) =>
      document.getElementById(item.href.substring(1))
    );

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onCommandPaletteOpen();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onCommandPaletteOpen]);

  const initials = profileData.avatarInitials || "MM";

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col fixed inset-y-0 left-0 w-[220px] bg-[var(--color-bg-primary)] border-r border-[var(--color-border)] z-40">
        <div className="p-8">
          <div className="w-10 h-10 border border-[var(--color-border)] rounded-sm flex items-center justify-center text-[var(--color-accent)] font-mono text-lg font-bold">
            {initials}
          </div>
        </div>

        <nav className="flex-1 flex flex-col justify-center px-8 gap-4">
          {(navigationData as NavLink[]).map((link) => {
            const sectionId = link.href.substring(1);
            const isActive = activeSection === sectionId;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative flex items-center gap-4 text-sm font-mono transition-all duration-300 py-1",
                  isActive
                    ? "text-[var(--color-text-primary)]"
                    : "text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)]"
                )}
                onClick={() => setActiveSection(sectionId)}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-indicator"
                    className="absolute -left-8 w-0.5 h-full bg-[var(--color-accent)]"
                    transition={{ ease: "easeOut" as const, duration: 0.3 }}
                  />
                )}
                <span className={cn(
                  isActive ? "text-[var(--color-accent)]" : "text-[var(--color-text-tertiary)] opacity-50"
                )}>{link.number}</span>
                <span className="tracking-widest uppercase">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-8 mt-auto flex flex-col gap-2">
          <div className="flex items-center gap-2 text-xs text-[var(--color-text-tertiary)] opacity-60">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" />
            </svg>
            <span>CYBER SYSTEM</span>
          </div>
          <button
            onClick={onCommandPaletteOpen}
            className="text-left text-xs text-[var(--color-text-tertiary)] font-mono hover:text-[var(--color-text-primary)] transition-colors"
          >
            ⌘ Press ⌘K to search
          </button>
        </div>
      </aside>

      {/* Mobile Floating Button */}
      <div className="md:hidden fixed top-4 right-4 z-50">
        <button
          className="p-3 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-full shadow-lg text-[var(--color-text-primary)] focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {mobileMenuOpen ? (
              <>
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </>
            ) : (
              <>
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Overlay Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ ease: "easeOut" as const, duration: 0.3 }}
              className="md:hidden fixed inset-y-0 left-0 w-64 bg-[var(--color-bg-primary)] border-r border-[var(--color-border)] z-50 flex flex-col"
            >
              <div className="p-6">
                <div className="w-10 h-10 border border-[var(--color-border)] rounded-sm flex items-center justify-center text-[var(--color-accent)] font-mono text-lg font-bold">
                  {initials}
                </div>
              </div>

              <nav className="flex-1 flex flex-col px-6 gap-6 mt-8">
                {(navigationData as NavLink[]).map((link) => {
                  const sectionId = link.href.substring(1);
                  const isActive = activeSection === sectionId;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "flex items-center gap-4 text-sm font-mono transition-all duration-300",
                        isActive
                          ? "text-[var(--color-text-primary)]"
                          : "text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)]"
                      )}
                      onClick={() => {
                        setActiveSection(sectionId);
                        setMobileMenuOpen(false);
                      }}
                    >
                      <span className={cn(
                        isActive ? "text-[var(--color-accent)]" : "text-[var(--color-text-tertiary)] opacity-50"
                      )}>{link.number}</span>
                      <span className="tracking-widest uppercase">{link.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="p-6 border-t border-[var(--color-border)]">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onCommandPaletteOpen();
                  }}
                  className="flex items-center justify-between w-full text-xs text-[var(--color-text-tertiary)] font-mono hover:text-[var(--color-text-primary)] transition-colors"
                >
                  <span>Search</span>
                  <kbd className="bg-[var(--color-bg-secondary)] px-2 py-1 rounded">
                    ⌘K
                  </kbd>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
