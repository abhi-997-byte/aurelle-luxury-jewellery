import React from 'react';
import { motion } from 'framer-motion';

export const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

interface EditorialImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'center';
}

/**
 * Cinema-grade shutter/mask reveal triggered on the stationary outer frame
 * so transformed inner layers never stall IntersectionObserver.
 */
export const EditorialImageReveal: React.FC<EditorialImageRevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) => {
  const initialClip =
    direction === 'down'
      ? 'inset(0% 0% 100% 0%)'
      : direction === 'center'
      ? 'inset(8% 5% 8% 5%)'
      : 'inset(10% 0% 0% 0%)';

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      className={`will-change-[clip-path,opacity] ${className}`}
      variants={{
        hidden: { clipPath: initialClip, opacity: 0.4 },
        visible: {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          transition: { duration: 1.05, delay, ease: LUXURY_EASE },
        },
      }}
    >
      <motion.div
        variants={{
          hidden: { scale: 1.07 },
          visible: {
            scale: 1,
            transition: { duration: 1.35, delay, ease: LUXURY_EASE },
          },
        }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

interface EditorialHeadlineProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Baseline-masked upward reveal for display serifs.
 * IntersectionObserver attaches to the stationary outer span so the
 * line reveal fires reliably even on fast scrolls or short viewports.
 */
export const EditorialMaskLine: React.FC<EditorialHeadlineProps> = ({
  children,
  className = '',
  delay = 0,
}) => (
  <motion.span
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 'some' }}
    className="block overflow-hidden pb-[0.08em]"
  >
    <motion.span
      variants={{
        hidden: { y: '105%', opacity: 0.001 },
        visible: {
          y: '0%',
          opacity: 1,
          transition: { duration: 0.85, delay, ease: LUXURY_EASE },
        },
      }}
      className={`block will-change-transform ${className}`}
    >
      {children}
    </motion.span>
  </motion.span>
);

interface ChampagneRuleProps {
  className?: string;
  delay?: number;
}

/**
 * Delicate hairline gold rule that draws itself from left to right.
 */
export const ChampagneRule: React.FC<ChampagneRuleProps> = ({
  className = 'w-full',
  delay = 0.06,
}) => (
  <motion.div
    initial={{ scaleX: 0, opacity: 0.5 }}
    whileInView={{ scaleX: 1, opacity: 1 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.95, delay, ease: LUXURY_EASE }}
    className={`h-px origin-left bg-[#C6A46A]/65 will-change-transform ${className}`}
    aria-hidden="true"
  />
);

interface DiamondGlintProps {
  className?: string;
  delay?: number;
  size?: number;
  color?: string;
}

/**
 * Ultra-restrained optical specular glint mimicking natural diamond fire.
 */
export const DiamondGlint: React.FC<DiamondGlintProps> = ({
  className = '',
  delay = 0,
  size = 18,
  color = '#FAF8F5',
}) => (
  <span
    aria-hidden="true"
    className={`pointer-events-none select-none inline-block diamond-glint ${className}`}
    style={{
      width: size,
      height: size,
      animationDelay: `${delay}s`,
    }}
  >
    <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
      <path
        d="M12 0L13.1 10.9L24 12L13.1 13.1L12 24L10.9 13.1L0 12L10.9 10.9L12 0Z"
        fill={color}
      />
    </svg>
  </span>
);
