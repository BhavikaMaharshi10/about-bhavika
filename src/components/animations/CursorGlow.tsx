import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      className="fixed pointer-events-none z-[5] w-96 h-96 rounded-full opacity-30"
      style={{
        left: position.x - 192,
        top: position.y - 192,
        background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)',
      }}
      animate={{ x: 0, y: 0 }}
      transition={{ type: 'spring', stiffness: 150, damping: 20 }}
    />
  );
}
