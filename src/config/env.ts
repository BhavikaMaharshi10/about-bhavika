const resumeUrl = import.meta.env.VITE_RESUME_URL?.trim() || '/resume.pdf';
const linkedinUrl = import.meta.env.VITE_LINKEDIN_URL?.trim() || 'https://linkedin.com/in/bhavikamaharshi';
const githubUrl = import.meta.env.VITE_GITHUB_URL?.trim() || 'https://github.com/bhavikamaharshi';
const leetcodeUrl = import.meta.env.VITE_LEETCODE_URL?.trim() || 'https://leetcode.com/bhavikamaharshi';

/** True when resume is a local/public file (use download). False for external URLs. */
export function isLocalResumeUrl(url: string): boolean {
  return url.startsWith('/') && !url.startsWith('//');
}

export const env = {
  resumeUrl,
  linkedinUrl,
  githubUrl,
  leetcodeUrl,
} as const;
