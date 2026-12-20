import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const LuxuryCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { damping: 30, stiffness: 320, mass: 0.5 });
  const springY = useSpring(mouseY, { damping: 30, stiffness: 320, mass: 0.5 });

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    setEnabled(true);
    document.body.classList.add('aurelle-custom-cursor');

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactive = target?.closest('a, button, input, textarea, [role="button"]');

      if (cursorTarget?.dataset.cursor) {
        setCursorLabel(cursorTarget.dataset.cursor);
        setHovered(true);
      } else if (interactive) {
        setCursorLabel(null);
        setHovered(true);
      } else {
        setCursorLabel(null);
        setHovered(false);
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('aurelle-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      {/* Outer ring / expanded label lens */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: cursorLabel ? 68 : hovered ? 44 : 28,
          height: cursorLabel ? 68 : hovered ? 44 : 28,
          backgroundColor: cursorLabel
            ? 'rgba(48, 32, 60, 0.88)'
            : hovered
            ? 'rgba(198, 164, 106, 0.12)'
            : 'rgba(198, 164, 106, 0)',
          borderColor: cursorLabel ? '#C6A46A' : hovered ? '#C6A46A' : 'rgba(198, 164, 106, 0.65)',
        }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 rounded-full border flex items-center justify-center backdrop-blur-[1px]"
      >
        {cursorLabel && (
          <span className="text-[9px] tracking-[0.22em] uppercase text-[#FAF8F5] font-medium">
            {cursorLabel}
          </span>
        )}
      </motion.div>

      {/* Crisp center dot */}
      {!cursorLabel && (
        <motion.div
          style={{
            x: mouseX,
            y: mouseY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          animate={{ opacity: visible ? 1 : 0, scale: hovered ? 0.5 : 1 }}
          transition={{ duration: 0.15 }}
          className="fixed top-0 left-0 w-1 h-1 rounded-full bg-[#C6A46A]"
        />
      )}
    </div>
  );
};
