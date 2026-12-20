import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { AURELLE_ASSETS } from '../data/jewellery';
import {
  ChampagneRule,
  DiamondGlint,
  EditorialMaskLine,
  LUXURY_EASE,
} from './EditorialMotion';

interface CampaignSectionProps {
  onExploreWorld: () => void;
}

export const CampaignSection: React.FC<CampaignSectionProps> = ({ onExploreWorld }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-9%', '9%']);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.07, 1.12]);

  return (
    <section
      id="campaign"
      ref={sectionRef}
      className="home-float-host relative min-h-[80vh] lg:min-h-[88vh] w-full overflow-hidden bg-[#1D1325] text-[#FAF8F5] flex items-center"
    >
      {/* Full-bleed dark velvet haute joaillerie campaign photograph with cinema reveal */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        initial={{ clipPath: 'inset(5% 0% 5% 0%)' }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 1.2, ease: LUXURY_EASE }}
        className="absolute inset-0 will-change-transform"
      >
        <div className="home-float-hover h-full w-full">
          <div className="home-float-5 h-full w-full">
            <div className="h-full w-full scale-[1.07]">
              <img
                src={AURELLE_ASSETS.editorialCampaign}
                alt="Exquisite diamond tennis bracelet and openwork champagne gold cuff resting on deep plum velvet."
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-[72%_center] lg:object-center"
              />
            </div>
          </div>
        </div>
        {/* Measured scrim guaranteeing WCAG contrast across dark velvet & champagne highlights */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(92deg, rgba(28,17,37,0.92) 0%, rgba(48,32,60,0.72) 44%, rgba(28,17,37,0.24) 100%)',
          }}
        />
      </motion.div>

      {/* Restrained optical glints breathing along the bracelet & cuff highlights */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <DiamondGlint className="hidden md:block absolute top-[45%] left-[60%]" delay={0.6} size={20} color="#FFFFFF" />
        <DiamondGlint className="hidden md:block absolute top-[43%] left-[79%]" delay={3.4} size={16} color="#FAF8F5" />
      </div>

      <div className="relative z-10 w-full mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 py-24">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, ease: LUXURY_EASE }}
            className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#C6A46A] mb-6 flex items-center gap-3"
          >
            <span className="inline-block w-8 h-px bg-[#C6A46A]" aria-hidden="true" />
            <span>Chapter VI · The High Jewellery Campaign</span>
          </motion.p>

          <h2
            className="text-[clamp(2.85rem,5.7vw,5.25rem)] font-light leading-[1.0] tracking-[-0.015em] text-[#FAF8F5] mb-6"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            <EditorialMaskLine>An Affair</EditorialMaskLine>
            <EditorialMaskLine delay={0.1}>
              With <span className="italic text-[#E9E0F1]">Elegance.</span>
            </EditorialMaskLine>
          </h2>

          <ChampagneRule className="w-16 mb-7" delay={0.2} />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, delay: 0.22, ease: LUXURY_EASE }}
            className="text-[16px] sm:text-[18px] leading-[1.7] text-[#E9E0F1]/90 font-light max-w-md mb-11"
          >
            Some moments deserve to shine forever.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, delay: 0.3, ease: LUXURY_EASE }}
          >
            <button
              type="button"
              onClick={onExploreWorld}
              data-cursor="Enter"
              className="editorial-btn-sheen group inline-flex items-center gap-3 border border-[#D6B77A]/80 bg-[#30203C]/72 text-[#FAF8F5] px-8 py-4 text-[11px] font-medium tracking-[0.22em] uppercase transition-colors duration-300 hover:bg-[#C6A46A] hover:border-[#C6A46A] hover:text-[#242124] whitespace-nowrap shrink-0"
            >
              <span>Explore the World of Aurelle</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Quiet bottom-right campaign monograph caption */}
      <p className="hidden lg:block absolute bottom-8 right-14 z-10 text-[10px] tracking-[0.26em] uppercase text-[#E9E0F1]/82 pointer-events-none tabular-nums">
        Plate V · Rivière &amp; Nocturne Suite · 2026
      </p>
    </section>
  );
};
