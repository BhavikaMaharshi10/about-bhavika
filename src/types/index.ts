export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string[];
  introduction: string;
  summary: string;
  currentRole: string;
  currentCompany: string;
  email: string;
  phone: string;
  location: string;
  profileImage: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface Metric {
  label: string;
  value?: string;
  from?: string;
  to?: string;
  prefix?: string;
  suffix?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  type: 'full-time' | 'internship';
  highlights: string[];
  technologies: string[];
  metrics?: Metric[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  highlight: string;
  technologies: string[];
  problem: string;
  architecture: string[];
  pipeline?: string[];
  features?: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  skills: string[];
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface JourneyStep {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
}

export interface PhilosophyCard {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface AICard {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface GitHubStats {
  repositories: number;
  stars: number;
  commits: number;
  languages: { name: string; percentage: number; color: string }[];
  contributions: number[][];
}

export interface ContactItem {
  id: string;
  label: string;
  value: string;
  url: string;
  icon: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  socialLinks: SocialLink[];
  heroTags: string[];
  experience: Experience[];
  projects: Project[];
  skills: SkillCategory[];
  journey: JourneyStep[];
  timeline: TimelineEvent[];
  philosophy: PhilosophyCard[];
  aiCards: AICard[];
  github: GitHubStats;
  contact: ContactItem[];
  loadingMessages: string[];
  resumeUrl: string;
}
