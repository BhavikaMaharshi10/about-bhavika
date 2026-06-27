import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

interface TerminalOverlayProps {
  open: boolean;
  onClose: () => void;
}

const terminalLines = [
  '$ whoami',
  'bhavika-maharshi',
  '$ cat role.txt',
  `Software Engineer @ ${portfolioData.personal.currentCompany}`,
  '$ ls skills/',
  'python  node.js  aws  docker  postgresql  rag  llms',
  '$ git log --oneline -3',
  'a1b2c3d feat: claude api automation framework',
  'e4f5g6h fix: lambda cold start optimization',
  'i7j8k9l test: increase coverage to 75%',
  '$ echo $STATUS',
  'Ready to build scalable systems.',
  '$ _',
];

export function TerminalOverlay({ open, onClose }: TerminalOverlayProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg glass-strong rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-white/40 text-xs font-mono">backend-terminal</span>
              <button onClick={onClose} className="text-white/40 hover:text-white">
                <X size={16} />
              </button>
            </div>
            <div className="p-4 font-mono text-sm space-y-1 max-h-80 overflow-y-auto">
              {terminalLines.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className={
                    line.startsWith('$')
                      ? 'text-accent-cyan'
                      : line === '_'
                        ? 'text-accent-cyan animate-pulse'
                        : 'text-white/70'
                  }
                >
                  {line}
                </motion.p>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
