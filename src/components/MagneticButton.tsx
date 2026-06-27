import { motion, useMotionValue, useSpring } from 'framer-motion';
import { type MouseEventHandler, type ReactNode, useRef } from 'react';
import { cn } from '@/utils/cn';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  wrapperClassName?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  href?: string;
  as?: 'button' | 'a';
  download?: boolean;
}

export function MagneticButton({
  children,
  className,
  wrapperClassName,
  onClick,
  href,
  as = 'button',
  download,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.15);
    y.set((e.clientY - centerY) * 0.15);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Comp = as === 'a' ? motion.a : motion.button;

  const isHashLink = href?.startsWith('#');
  const isExternalLink =
    as === 'a' && href && !download && !isHashLink && !href.startsWith('mailto:') && !href.startsWith('tel:');

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn('inline-block', wrapperClassName)}
    >
      <Comp
        className={cn(className)}
        onClick={onClick}
        href={href}
        download={download}
        target={isExternalLink ? '_blank' : undefined}
        rel={isExternalLink ? 'noopener noreferrer' : undefined}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        {children}
      </Comp>
    </motion.div>
  );
}
