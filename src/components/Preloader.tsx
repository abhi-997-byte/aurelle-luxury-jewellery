import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { AURELLE_ASSETS } from '../data/jewellery';

interface PreloaderProps {
  onCurtainStart: () => void;
  onComplete: () => void;
}

type IntroPhase = 'reveal' | 'parting' | 'done';

const WORDMARK_LETTERS = ['A', 'U', 'R', 'E', 'L', 'L', 'E'];

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SILK_PART_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Paced gracefully (~2.6s total) so the emblem, gold sweep, and silk reveal each breathe
const MIN_LOGO_SHOW_MS = 1600;
const IMAGE_WAIT_CAP_MS = 3000;
const CURTAIN_DURATION_MS = 1080;

export function shouldSkipPreloader(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return params.get('autostart') === '1' || reduced;
}

const SparkleStar: React.FC<{
  className: string;
  size: number;
  delay: number;
}> = ({ className, size, delay }) => (
  <motion.svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ width: size, height: size }}
    className={`pointer-events-none ${className}`}
    initial={{ opacity: 0, scale: 0.2, rotate: -14 }}
    animate={{
      opacity: [0, 0.95, 0],
      scale: [0.2, 1.08, 0.25],
      rotate: [-14, 12, 30],
    }}
    transition={{
      duration: 0.72,
      delay,
      ease: [0.22, 1, 0.36, 1],
    }}
    aria-hidden="true"
  >
    <path
      d="M12 0.5C12.5 7.4 16.6 11.5 23.5 12C16.6 12.5 12.5 16.6 12 23.5C11.5 16.6 7.4 12.5 0.5 12C7.4 11.5 11.5 7.4 12 0.5Z"
      fill="#FFF9EB"
    />
    <circle cx="12" cy="12" r="2.4" fill="#C6A46A" fillOpacity="0.86" />
  </motion.svg>
);

export const Preloader: React.FC<PreloaderProps> = ({
  onCurtainStart,
  onComplete,
}) => {
  const skip = useRef(shouldSkipPreloader()).current;
  const [phase, setPhase] = useState<IntroPhase>(() => (skip ? 'done' : 'reveal'));

  const onCurtainStartRef = useRef(onCurtainStart);
  const onCompleteRef = useRef(onComplete);
  onCurtainStartRef.current = onCurtainStart;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (skip) {
      onCurtainStartRef.current();
      onCompleteRef.current();
      return;
    }

    const htmlEl = document.documentElement;
    htmlEl.classList.add('overflow-hidden');

    let cancelled = false;
    let minElapsed = false;
    let heroReady = false;
    let hasParted = false;
    let finishTimer: number | undefined;

    const beginParting = () => {
      if (cancelled || hasParted) return;
      hasParted = true;
      setPhase('parting');
      htmlEl.classList.remove('overflow-hidden');
      onCurtainStartRef.current();

      finishTimer = window.setTimeout(() => {
        if (cancelled) return;
        setPhase('done');
        onCompleteRef.current();
      }, CURTAIN_DURATION_MS);
    };

    const tryPart = () => {
      if (minElapsed && heroReady) {
        beginParting();
      }
    };

    const heroImg = new Image();
    heroImg.decoding = 'async';
    heroImg.src = AURELLE_ASSETS.heroCampaign;

    const markHeroReady = () => {
      heroReady = true;
      tryPart();
    };

    if (typeof heroImg.decode === 'function') {
      heroImg.decode().then(markHeroReady).catch(() => {
        if (heroImg.complete) {
          markHeroReady();
        } else {
          heroImg.onload = markHeroReady;
          heroImg.onerror = markHeroReady;
        }
      });
    } else {
      heroImg.onload = markHeroReady;
      heroImg.onerror = markHeroReady;
    }

    const minTimer = window.setTimeout(() => {
      minElapsed = true;
      tryPart();
    }, MIN_LOGO_SHOW_MS);

    const capTimer = window.setTimeout(() => {
      heroReady = true;
      minElapsed = true;
      beginParting();
    }, IMAGE_WAIT_CAP_MS);

    return () => {
      cancelled = true;
      htmlEl.classList.remove('overflow-hidden');
      window.clearTimeout(minTimer);
      window.clearTimeout(capTimer);
      if (finishTimer) window.clearTimeout(finishTimer);
      heroImg.onload = null;
      heroImg.onerror = null;
    };
  }, [skip]);

  if (phase === 'done') return null;

  const isParting = phase === 'parting';

  return (
    <div
      className={`fixed inset-0 z-[100] overflow-hidden ${
        isParting ? 'pointer-events-none' : ''
      }`}
      role="status"
      aria-live="polite"
      aria-label="Opening Aurelle"
    >
      {/* Left flowing silk drape — single cohesive SVG-curved fabric silhouette */}
      <motion.div
        initial={{ x: '0%' }}
        animate={isParting ? { x: '-108%' } : { x: '0%' }}
        transition={{ duration: 0.96, delay: 0.12, ease: SILK_PART_EASE }}
        className="absolute inset-y-0 left-0 w-[55%] will-change-transform pointer-events-none z-[2]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 600 1000"
          preserveAspectRatio="none"
          className="h-full w-full block"
        >
          <defs>
            <linearGradient id="aurelleSilkLeft" x1="0" y1="0" x2="1" y2="0.15">
              <stop offset="0%" stopColor="#F2EDE5" />
              <stop offset="34%" stopColor="#FAF8F5" />
              <stop offset="62%" stopColor="#EFE9F5" />
              <stop offset="86%" stopColor="#FAF8F5" />
              <stop offset="100%" stopColor="#F5F0EA" />
            </linearGradient>
            <linearGradient id="aurelleFoldGlowLeft" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.58" />
              <stop offset="76%" stopColor="#E9E0F1" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="aurelleRimLeft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C6A46A" stopOpacity="0.06" />
              <stop offset="28%" stopColor="#C6A46A" stopOpacity="0.48" />
              <stop offset="52%" stopColor="#FFF7E6" stopOpacity="0.92" />
              <stop offset="78%" stopColor="#C6A46A" stopOpacity="0.44" />
              <stop offset="100%" stopColor="#E9E0F1" stopOpacity="0.08" />
            </linearGradient>
          </defs>

          {/* Main sculpted silk sheet */}
          <path
            d="M0,0 L578,0 C596,195 556,375 582,565 C598,700 558,855 574,1000 L0,1000 Z"
            fill="url(#aurelleSilkLeft)"
          />
          {/* Subtle flowing interior silk highlight fold */}
          <path
            d="M170,0 L350,0 C395,240 315,460 365,695 C395,830 330,925 345,1000 L150,1000 C185,780 120,560 165,330 C190,195 145,95 170,0 Z"
            fill="url(#aurelleFoldGlowLeft)"
          />
          {/* Soft translucent pearl-lavender lip along inner edge (only visible while parting) */}
          <path
            d="M578,0 C596,195 556,375 582,565 C598,700 558,855 574,1000"
            fill="none"
            stroke="#FAF8F5"
            strokeWidth="12"
            strokeOpacity={isParting ? 0.45 : 0}
          />
          <path
            d="M578,0 C596,195 556,375 582,565 C598,700 558,855 574,1000"
            fill="none"
            stroke="url(#aurelleRimLeft)"
            strokeWidth="2.2"
            strokeOpacity={isParting ? 1 : 0}
          />
        </svg>
        {/* Ultra-fine silk weave grain */}
        <div
          className="absolute inset-0 silk-weave-overlay pointer-events-none"
          style={{
            WebkitMaskImage: 'linear-gradient(90deg, black 0%, black 88%, transparent 100%)',
            maskImage: 'linear-gradient(90deg, black 0%, black 88%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Right flowing silk drape — mirror organic S-curve silhouette */}
      <motion.div
        initial={{ x: '0%' }}
        animate={isParting ? { x: '108%' } : { x: '0%' }}
        transition={{ duration: 0.96, delay: 0.12, ease: SILK_PART_EASE }}
        className="absolute inset-y-0 right-0 w-[55%] will-change-transform pointer-events-none z-[2]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 600 1000"
          preserveAspectRatio="none"
          className="h-full w-full block"
        >
          <defs>
            <linearGradient id="aurelleSilkRight" x1="1" y1="0" x2="0" y2="0.15">
              <stop offset="0%" stopColor="#F2EDE5" />
              <stop offset="34%" stopColor="#FAF8F5" />
              <stop offset="62%" stopColor="#EFE9F5" />
              <stop offset="86%" stopColor="#FAF8F5" />
              <stop offset="100%" stopColor="#F5F0EA" />
            </linearGradient>
            <linearGradient id="aurelleFoldGlowRight" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.58" />
              <stop offset="76%" stopColor="#E9E0F1" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="aurelleRimRight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C6A46A" stopOpacity="0.06" />
              <stop offset="28%" stopColor="#C6A46A" stopOpacity="0.48" />
              <stop offset="52%" stopColor="#FFF7E6" stopOpacity="0.92" />
              <stop offset="78%" stopColor="#C6A46A" stopOpacity="0.44" />
              <stop offset="100%" stopColor="#E9E0F1" stopOpacity="0.08" />
            </linearGradient>
          </defs>

          <path
            d="M600,0 L22,0 C4,195 44,375 18,565 C2,700 42,855 26,1000 L600,1000 Z"
            fill="url(#aurelleSilkRight)"
          />
          <path
            d="M430,0 L250,0 C205,240 285,460 235,695 C205,830 270,925 255,1000 L450,1000 C415,780 480,560 435,330 C410,195 455,95 430,0 Z"
            fill="url(#aurelleFoldGlowRight)"
          />
          <path
            d="M22,0 C4,195 44,375 18,565 C2,700 42,855 26,1000"
            fill="none"
            stroke="#FAF8F5"
            strokeWidth="12"
            strokeOpacity={isParting ? 0.45 : 0}
          />
          <path
            d="M22,0 C4,195 44,375 18,565 C2,700 42,855 26,1000"
            fill="none"
            stroke="url(#aurelleRimRight)"
            strokeWidth="2.2"
            strokeOpacity={isParting ? 1 : 0}
          />
        </svg>
        <div
          className="absolute inset-0 silk-weave-overlay pointer-events-none"
          style={{
            WebkitMaskImage: 'linear-gradient(-90deg, black 0%, black 88%, transparent 100%)',
            maskImage: 'linear-gradient(-90deg, black 0%, black 88%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Seamless closed silk veil — guarantees ZERO center seam before parting, dissolves smoothly at open */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isParting ? 0 : 1 }}
        transition={{ duration: 0.24, ease: LUXURY_EASE }}
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          backgroundColor: '#FAF8F5',
          backgroundImage:
            'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(255,252,247,0.95) 0%, rgba(233,224,241,0.52) 38%, rgba(242,237,229,0.62) 72%, rgba(250,248,245,0.96) 100%)',
        }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 silk-weave-overlay" />
      </motion.div>

      {/* Luminous champagne light hairline parting delicately down center */}
      <motion.div
        initial={{ scaleY: 0, opacity: 0 }}
        animate={
          isParting
            ? { scaleY: [0.2, 1, 1], opacity: [0, 0.85, 0] }
            : { scaleY: 0, opacity: 0 }
        }
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1.5px] z-[4]"
        style={{
          background:
            'linear-gradient(180deg, rgba(198,164,106,0) 0%, rgba(198,164,106,0.72) 34%, rgba(255,251,242,0.96) 50%, rgba(198,164,106,0.72) 66%, rgba(198,164,106,0) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Signature Brand Introduction Lockup */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isParting ? { opacity: 0, y: -14, scale: 0.985 } : { opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: isParting ? 0.22 : 0.28, ease: LUXURY_EASE }}
        className="relative z-10 h-full w-full flex flex-col items-center justify-center px-6 select-none"
      >
        {/* Diamond Emblem with realistic specular facet sweep & controlled optical glints */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.56, delay: 0.04, ease: LUXURY_EASE }}
          className="relative mb-6 sm:mb-7"
        >
          <svg
            viewBox="0 0 88 88"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[70px] h-[70px] sm:w-[80px] sm:h-[80px]"
            aria-hidden="true"
          >
            <defs>
              <clipPath id="aurellePreloaderGemClip">
                <path d="M44 8L74 44L44 80L14 44L44 8Z" />
              </clipPath>

              <linearGradient id="gemFacetLeft" x1="14" y1="8" x2="44" y2="80" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                <stop offset="52%" stopColor="#E9E0F1" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#C6A46A" stopOpacity="0.22" />
              </linearGradient>

              <linearGradient id="gemFacetRight" x1="74" y1="8" x2="44" y2="80" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E9E0F1" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#FAF8F5" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#30203C" stopOpacity="0.14" />
              </linearGradient>

              <linearGradient id="gemSpecularSweep" x1="0" y1="0" x2="1" y2="0.4">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="36%" stopColor="#FFF8EB" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.98" />
                <stop offset="62%" stopColor="#C6A46A" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
            </defs>

            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.22, ease: LUXURY_EASE }}
            >
              <path d="M44 8L44 80L14 44Z" fill="url(#gemFacetLeft)" />
              <path d="M44 8L74 44L44 80Z" fill="url(#gemFacetRight)" />
              <path d="M44 21L61 44L44 67L27 44Z" fill="#FFFFFF" fillOpacity="0.34" />
            </motion.g>

            <g clipPath="url(#aurellePreloaderGemClip)">
              <motion.rect
                x="-60"
                y="0"
                width="44"
                height="96"
                transform="skewX(-24)"
                fill="url(#gemSpecularSweep)"
                initial={{ x: -75, opacity: 0 }}
                animate={{ x: 130, opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 0.85,
                  delay: 0.62,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </g>

            <motion.path
              d="M44 8L74 44L44 80L14 44L44 8Z"
              stroke="#30203C"
              strokeWidth="1.2"
              initial={{ pathLength: 0, opacity: 0.35 }}
              animate={{ pathLength: 1, opacity: 0.96 }}
              transition={{ duration: 0.52, delay: 0.06, ease: LUXURY_EASE }}
            />

            <motion.path
              d="M44 21L61 44L44 67L27 44L44 21Z"
              stroke="#B58F4E"
              strokeWidth="1.2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.48, delay: 0.18, ease: LUXURY_EASE }}
            />

            <motion.path
              d="M14 44H74M44 8V80"
              stroke="#30203C"
              strokeWidth="0.65"
              strokeOpacity="0.32"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            />

            <motion.circle
              cx="44"
              cy="44"
              r="2.6"
              fill="#B58F4E"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.32, delay: 0.42, ease: LUXURY_EASE }}
            />
          </svg>

          <SparkleStar className="absolute -top-1 left-[58%]" size={16} delay={0.72} />
          <SparkleStar className="absolute top-[36%] -left-2" size={12} delay={0.88} />
          <SparkleStar className="absolute bottom-[14%] -right-1.5" size={14} delay={1.0} />
        </motion.div>

        {/* Letter-by-letter AURELLE wordmark + pixel-aligned champagne-gold shimmer sweep */}
        <div className="relative flex items-center justify-center">
          <div
            className="flex items-center text-[clamp(2.1rem,5vw,3.45rem)] font-light leading-none uppercase text-[#242124] pl-[0.42em]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {WORDMARK_LETTERS.map((letter, idx) => (
              <span
                key={`${letter}-${idx}`}
                className="inline-block overflow-hidden py-1 pr-[0.42em]"
              >
                <motion.span
                  initial={{ opacity: 0, y: '68%' }}
                  animate={{ opacity: 1, y: '0%' }}
                  transition={{
                    duration: 0.48,
                    delay: 0.14 + idx * 0.042,
                    ease: LUXURY_EASE,
                  }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              </span>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center text-[clamp(2.1rem,5vw,3.45rem)] font-light leading-none uppercase pl-[0.42em] aurelle-wordmark-sweep"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {WORDMARK_LETTERS.map((letter, idx) => (
              <span key={`sweep-${letter}-${idx}`} className="inline-block py-1 pr-[0.42em]">
                {letter}
              </span>
            ))}
          </div>
        </div>

        {/* Delicate expanding champagne hairline divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.56, delay: 0.44, ease: LUXURY_EASE }}
          className="mt-5 mb-4 h-px w-24 sm:w-28 origin-center"
          style={{
            background:
              'linear-gradient(90deg, rgba(198,164,106,0) 0%, rgba(158,125,70,0.88) 50%, rgba(198,164,106,0) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Brand tagline */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.5, ease: LUXURY_EASE }}
          className="text-[16px] sm:text-[18px] italic font-normal tracking-[0.04em] text-[#5C535A]"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          The Art of Being Timeless.
        </motion.p>
      </motion.div>
    </div>
  );
};
