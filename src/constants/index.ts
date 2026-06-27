export const COLORS = {
  background: '#050816',
  card: '#111827',
  blue: '#3b82f6',
  purple: '#8b5cf6',
  cyan: '#06b6d4',
  white: '#f8fafc',
} as const;

export const SECTION_IDS = {
  hero: 'hero',
  about: 'about',
  experience: 'experience',
  skills: 'skills',
  projects: 'projects',
  ai: 'ai-engineering',
  cloud: 'cloud-architecture',
  philosophy: 'philosophy',
  timeline: 'timeline',
  github: 'github',
  contact: 'contact',
} as const;

export const NAV_LINKS = [
  { label: 'About', href: `#${SECTION_IDS.about}` },
  { label: 'Experience', href: `#${SECTION_IDS.experience}` },
  { label: 'Skills', href: `#${SECTION_IDS.skills}` },
  { label: 'Projects', href: `#${SECTION_IDS.projects}` },
  { label: 'AI', href: `#${SECTION_IDS.ai}` },
  { label: 'Cloud', href: `#${SECTION_IDS.cloud}` },
  { label: 'Contact', href: `#${SECTION_IDS.contact}` },
] as const;

export const EASTER_EGG_COMMANDS = {
  backend: 'terminal',
  aws: 'cloud',
  rag: 'ai-workflow',
} as const;

export const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'b', 'a',
] as const;
