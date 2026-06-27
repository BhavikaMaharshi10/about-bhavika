import { motion } from 'framer-motion';

const terminalLines = [
  { text: '$ python manage.py runserver', color: '#22d3ee' },
  { text: 'Starting development server...', color: '#94a3b8' },
  { text: 'AWS Lambda ✓ deployed', color: '#4ade80' },
  { text: 'RAG pipeline initialized', color: '#a78bfa' },
  { text: 'API /health → 200 OK', color: '#60a5fa' },
];

export function LaptopMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: -2 }}
      animate={{ opacity: 1, y: 0, rotate: -2 }}
      transition={{ delay: 0.8, duration: 0.8 }}
      className="relative w-full max-w-[320px] sm:max-w-[360px]"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <div className="absolute -inset-4 rounded-3xl bg-accent-blue/10 blur-2xl" />

        <svg
          viewBox="0 0 400 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto drop-shadow-2xl"
          aria-hidden="true"
        >
          {/* Screen lid */}
          <rect x="40" y="20" width="320" height="200" rx="12" fill="#1e293b" stroke="#334155" strokeWidth="2" />
          <rect x="48" y="28" width="304" height="176" rx="6" fill="#050816" />

          {/* Terminal content */}
          {terminalLines.map((line, i) => (
            <text
              key={line.text}
              x="62"
              y={58 + i * 28}
              fill={line.color}
              fontSize="11"
              fontFamily="'Space Grotesk', monospace"
            >
              {line.text}
            </text>
          ))}

          {/* Cursor blink */}
          <motion.rect
            x="62"
            y="168"
            width="8"
            height="14"
            fill="#22d3ee"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />

          {/* Camera dot */}
          <circle cx="200" cy="24" r="3" fill="#334155" />

          {/* Keyboard base */}
          <path
            d="M20 220 L380 220 L400 260 L0 260 Z"
            fill="#1e293b"
            stroke="#334155"
            strokeWidth="2"
          />
          <rect x="170" y="248" width="60" height="4" rx="2" fill="#334155" />

          {/* Glow accent on screen edge */}
          <rect x="48" y="28" width="304" height="176" rx="6" stroke="url(#screenGlow)" strokeWidth="1" fill="none" />
          <defs>
            <linearGradient id="screenGlow" x1="48" y1="28" x2="352" y2="204" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3b82f6" stopOpacity="0.4" />
              <stop offset="0.5" stopColor="#8b5cf6" stopOpacity="0.2" />
              <stop offset="1" stopColor="#06b6d4" stopOpacity="0.4" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
    </motion.div>
  );
}
