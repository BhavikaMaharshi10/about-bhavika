import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { portfolioData } from '@/data/portfolioData';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [done, setDone] = useState(false);
  const messages = portfolioData.loadingMessages;

  useEffect(() => {
    if (currentIndex >= messages.length - 1) {
      const timer = setTimeout(() => setDone(true), 800);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => setCurrentIndex((i) => i + 1), 600);
    return () => clearTimeout(timer);
  }, [currentIndex, messages.length]);

  useEffect(() => {
    if (done) {
      const timer = setTimeout(onComplete, 500);
      return () => clearTimeout(timer);
    }
  }, [done, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, filter: 'blur(10px)' }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="w-12 h-12 rounded-full border-2 border-accent-blue/30 border-t-accent-blue mb-8"
          />
          <div className="font-mono text-sm space-y-2 text-left min-w-[280px]">
            {messages.slice(0, currentIndex + 1).map((msg, i) => (
              <motion.p
                key={msg}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={i === currentIndex ? 'text-accent-cyan' : 'text-white/40'}
              >
                <span className="text-accent-blue mr-2">{'>'}</span>
                {msg}
              </motion.p>
            ))}
          </div>
          <div className="mt-8 w-64 h-1 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan"
              initial={{ width: '0%' }}
              animate={{ width: `${((currentIndex + 1) / messages.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
