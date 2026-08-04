"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import CommandPalette from "@/components/ui/CommandPalette";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Patent from "@/components/sections/Patent";
import Skills from "@/components/sections/Skills";
import Timeline from "@/components/sections/Timeline";
import Leadership from "@/components/sections/Leadership";
import GitHubHeatmap from "@/components/sections/GitHubHeatmap";
import Contact from "@/components/sections/Contact";

export default function Home() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  return (
    <>
      <ScrollProgress />
      <Sidebar onCommandPaletteOpen={() => setCommandPaletteOpen(true)} />
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />
      <div className="md:pl-[220px] flex flex-col min-h-screen">
        <main className="flex-1">
          <Hero />
          <About />
          <Experience />
          <FeaturedProjects />
          <Patent />
          <Skills />
          <Timeline />
          <Leadership />
          <GitHubHeatmap />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
