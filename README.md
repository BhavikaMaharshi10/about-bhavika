# Bhavika Maharshi — Backend Engineer Portfolio

Premium portfolio website showcasing backend engineering, cloud infrastructure, and AI systems expertise.

## Tech Stack

- React + TypeScript + Vite
- TailwindCSS v4
- Framer Motion
- shadcn/ui (Radix primitives)
- React Icons + Lucide Icons

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Data

All content lives in `src/data/portfolioData.ts` — update that single file to change portfolio content.

## Easter Eggs

- Type `backend` — opens terminal overlay
- Type `aws` — scrolls to cloud architecture
- Type `rag` — scrolls to AI engineering
- Konami code — enables Engineer Mode

## Environment Variables

Copy `.env.example` to `.env` and configure:

| Variable | Description |
|----------|-------------|
| `VITE_RESUME_URL` | Path to resume PDF (`/resume.pdf`) or external URL (Google Drive, S3, etc.) |
| `VITE_LINKEDIN_URL` | LinkedIn profile URL |
| `VITE_GITHUB_URL` | GitHub profile URL |
| `VITE_LEETCODE_URL` | LeetCode profile URL |

Example for a hosted resume:

```env
VITE_RESUME_URL=https://drive.google.com/file/d/your-file-id/view
```

For a local PDF, place the file at `public/resume.pdf` and use:

```env
VITE_RESUME_URL=/resume.pdf
```
