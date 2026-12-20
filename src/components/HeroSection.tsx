import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { AURELLE_ASSETS } from '../data/jewellery';
import { DiamondGlint, LUXURY_EASE } from './EditorialMotion';

interface HeroSectionProps {
  ready: boolean;
  onExploreCollection: () => void;
  onDiscoverWorld: () => void;
}

const HEADLINE_WORDS = [
  { text: 'Elegance,', italic: false },
  { text: 'Beyond', italic: true },
  { text: 'Time.', italic: false },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  ready,
  onExploreCollection,
  onDiscoverWorld,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.1]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="home-float-host relative min-h-[100svh] w-full overflow-hidden bg-[#FAF8F5] flex items-center"
    >
      {/* Full-bleed campaign background with cinematic mask reveal & parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        initial={{ clipPath: 'inset(3.5% 2% 3.5% 2%)', opacity: 0.72 }}
        animate={
          ready
            ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
            : { clipPath: 'inset(3.5% 2% 3.5% 2%)', opacity: 0.72 }
        }
        transition={{ duration: 1.18, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 will-change-transform"
      >
        <div className="home-float-hover h-full w-full">
          <div className="home-float-hero h-full w-full">
            <div className="h-full w-full scale-[1.07]">
              <img
                src={AURELLE_ASSETS.heroCampaign}
                alt="Sculptural diamond and 18k champagne gold collar necklace draped across pearl-white silk and pale lavender marble."
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-[74%_45%] sm:object-[68%_center] lg:object-center"
              />
            </div>
          </div>
        </div>
        {/* Subtle left luminance veil for impeccable contrast on pearl silk */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(250,248,245,0.92) 0%, rgba(250,248,245,0.78) 36%, rgba(250,248,245,0.18) 62%, rgba(250,248,245,0.0) 100%)',
          }}
        />
        {/* Whisper-soft top pearl veil so uppercase nav stays crisp over the collar */}
        <div
          className="absolute inset-x-0 top-0 h-32 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(250,248,245,0.86) 0%, rgba(250,248,245,0.42) 55%, rgba(250,248,245,0) 100%)',
          }}
        />
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(250,248,245,0.95) 0%, rgba(250,248,245,0.88) 44%, rgba(250,248,245,0.68) 68%, rgba(250,248,245,0.22) 100%)',
          }}
        />
      </motion.div>

      {/* Delicate floating champagne light reflection & two optical facet glints */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="hero-light-drift absolute -top-1/3 left-1/4 w-[48vw] h-[160vh]"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(233,224,241,0.34) 45%, rgba(198,164,106,0.16) 55%, rgba(255,255,255,0) 100%)',
          }}
        />
        <DiamondGlint className="hidden md:block absolute top-[43%] left-[63%]" delay={0.8} size={22} color="#FFFFFF" />
        <DiamondGlint className="hidden md:block absolute top-[62%] left-[71%]" delay={3.9} size={15} color="#FAF8F5" />
      </div>



      {/* Editorial typography lockup */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 w-full mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 pt-28 pb-20 lg:py-32"
      >
        <div className="max-w-[540px] lg:max-w-[580px]">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.72, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="text-[10px] sm:text-[11px] font-medium tracking-[0.18em] sm:tracking-[0.28em] uppercase text-[#9E7D46] mb-6 flex items-center gap-3 whitespace-nowrap"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.68, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="hidden sm:inline-block w-8 h-px bg-[#C6A46A] origin-left"
              aria-hidden="true"
            />
            <span>The Signature Collection · Est. 2026</span>
          </motion.p>

          <h1
            className="text-[clamp(3rem,6.4vw,5.6rem)] font-light leading-[0.98] tracking-[-0.02em] text-[#242124] mb-7"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {HEADLINE_WORDS.map((word, idx) => (
              <span key={word.text} className="inline-block overflow-hidden mr-[0.24em] pb-1">
                <motion.span
                  initial={{ y: '108%', opacity: 0 }}
                  animate={ready ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                  transition={{
                    duration: 0.88,
                    delay: 0.34 + idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block ${word.italic ? 'italic text-[#30203C] font-normal' : ''}`}
                >
                  {word.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.82, delay: 0.66, ease: [0.16, 1, 0.3, 1] }}
            className="text-[15px] sm:text-[16px] leading-[1.75] text-[#4C454A] max-w-[430px] mb-10 font-light"
          >
            Discover exceptional pieces crafted to celebrate every extraordinary moment.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7"
          >
            <button
              type="button"
              onClick={onExploreCollection}
              className="editorial-btn-sheen group inline-flex items-center justify-center gap-3 bg-[#30203C] text-[#FAF8F5] border border-[#B58A45]/35 shadow-[0_14px_34px_-16px_rgba(48,32,60,0.48)] px-8 py-4 text-[11px] font-medium tracking-[0.22em] uppercase transition-all duration-300 hover:bg-[#242124] hover:border-[#C6A46A]/65 whitespace-nowrap shrink-0"
            >
              <span>Explore the Collection</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </button>

            <button
              type="button"
              onClick={onDiscoverWorld}
              className="nav-link-underline self-start sm:self-center text-[11px] font-medium tracking-[0.22em] uppercase text-[#30203C] hover:text-[#9E7D46] py-2 transition-colors whitespace-nowrap shrink-0"
            >
              Discover Our World
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Subtle vertical/horizontal scroll indicator + bottom right plate mark */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        transition={{ duration: 0.9, delay: 1.0, ease: LUXURY_EASE }}
        className="hidden sm:flex flex-col lg:flex-row items-center gap-3 absolute bottom-8 left-1/2 -translate-x-1/2 lg:left-14 lg:translate-x-0 z-10 pointer-events-none"
        aria-hidden="true"
      >
        <span className="relative block w-px h-10 lg:w-12 lg:h-px bg-[#30203C]/22 overflow-hidden">
          <motion.span
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 bg-[#C6A46A] lg:hidden"
          />
          <motion.span
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden lg:block absolute inset-0 bg-[#C6A46A]"
          />
        </span>
        <span className="text-[10px] tracking-[0.28em] uppercase text-[#665E64]">
          Scroll to Explore
        </span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 1.15, ease: LUXURY_EASE }}
        className="hidden lg:block absolute bottom-8 right-14 z-10 text-[10px] tracking-[0.26em] uppercase text-[#242124]/76 pointer-events-none tabular-nums"
      >
        Plate 01 · Verveine Collar
      </motion.p>
    </section>
  );
};
