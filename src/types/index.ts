// ── Portfolio Data Types ──

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  avatarInitials: string;
  availability: string;
}

export interface Experience {
  id: string;
  type: "work" | "education";
  role: string;
  company: string;
  team?: string;
  location: string;
  startDate: string;
  endDate: string;
  duration: string;
  description: string;
  achievements: string[];
  techStack: string[];
  certificateUrl?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  year: number;
  category: string;
  summary: string;
  description: string;
  highlights: string[];
  techStack: string[];
  featured: boolean;
  links: {
    github?: string;
    live?: string;
    paper?: string;
  };
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Patent {
  title: string;
  applicationNumber: string;
  filingDate: string;
  status: string;
  description: string;
  authority: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  type: "education" | "work" | "project" | "achievement";
}

export interface Leadership {
  id: string;
  role: string;
  organization: string;
  description: string;
  highlights: string[];
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
  decimals?: number;
}

export interface Contact {
  heading: string;
  description: string;
  cta: string;
  email: string;
  socials: Social[];
}

export interface Social {
  platform: string;
  url: string;
  handle: string;
}

export interface NavLink {
  label: string;
  href: string;
  number?: string;
}
