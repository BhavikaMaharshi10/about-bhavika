import { motion, AnimatePresence } from 'framer-motion';

interface EngineerModeBannerProps {
  active: boolean;
}

export function EngineerModeBanner({ active }: EngineerModeBannerProps) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] px-4 py-2 rounded-full glass border border-accent-cyan/30 text-accent-cyan text-sm font-mono"
        >
          ⚡ Engineer Mode Enabled
        </motion.div>
      )}
    </AnimatePresence>
  );
}
