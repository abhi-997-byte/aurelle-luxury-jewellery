import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BrandStoryFacetPlate } from './AtelierArtwork';
import { ChampagneRule, EditorialMaskLine, LUXURY_EASE } from './EditorialMotion';

interface BrandStoryProps {
  onOpenWorld: () => void;
}

export const BrandStory: React.FC<BrandStoryProps> = ({ onOpenWorld }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const plateY = useTransform(scrollYProgress, [0, 1], ['5%', '-6%']);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative bg-[#FAF8F5] py-28 sm:py-32 lg:py-40 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-stretch">
          {/* Left: Dramatic editorial storytelling typography */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="max-w-xl">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.75, ease: LUXURY_EASE }}
                className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#9E7D46] mb-6"
              >
                Chapter IV · The Aurelle Philosophy
              </motion.p>

              <h2
                className="text-[clamp(2.8rem,5.2vw,4.95rem)] font-light leading-[1.0] tracking-[-0.015em] text-[#242124] mb-10"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                <EditorialMaskLine>More Than</EditorialMaskLine>
                <EditorialMaskLine delay={0.1}>
                  Jewellery. <span className="italic text-[#30203C]">A Legacy.</span>
                </EditorialMaskLine>
              </h2>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, delay: 0.16, ease: LUXURY_EASE }}
                className="text-[16px] sm:text-[17px] leading-[1.9] text-[#4C454A] font-light mb-10 max-w-[490px]"
              >
                Every AURELLE creation begins with an appreciation for beauty, an obsession with
                detail, and a commitment to timeless craftsmanship. Each piece is designed to become
                part of your story.
              </motion.p>

              <ChampagneRule className="max-w-[490px] mb-9" delay={0.2} />

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, delay: 0.24, ease: LUXURY_EASE }}
                className="grid grid-cols-2 sm:grid-cols-3 gap-7 mb-11 max-w-[490px]"
              >
                <div>
                  <span
                    className="block text-[2.4rem] leading-none text-[#30203C] font-light lining-nums tabular-nums mb-2"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    58
                  </span>
                  <span className="text-[10.5px] tracking-[0.2em] uppercase text-[#665E64]">
                    Ideal Facets
                  </span>
                </div>
                <div>
                  <span
                    className="block text-[2.4rem] leading-none text-[#30203C] font-light lining-nums tabular-nums mb-2"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    18k
                  </span>
                  <span className="text-[10.5px] tracking-[0.2em] uppercase text-[#665E64]">
                    Champagne Gold
                  </span>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span
                    className="block text-[2.4rem] leading-none text-[#9E7D46] font-light lining-nums tabular-nums mb-2"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    2026
                  </span>
                  <span className="text-[10.5px] tracking-[0.2em] uppercase text-[#665E64]">
                    Founding Edition
                  </span>
                </div>
              </motion.div>

              <button
                type="button"
                onClick={onOpenWorld}
                className="group inline-flex items-center gap-4 text-[11px] font-medium tracking-[0.24em] uppercase text-[#30203C] hover:text-[#9E7D46] transition-colors"
              >
                <span className="block h-px w-8 bg-[#C6A46A] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-14" />
                <span>Read the Maison Chronicle</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </button>
            </div>
          </div>

          {/* Right: Scroll-rotating Maison Archival Facet Study with parallax */}
          <motion.div
            style={{ y: plateY }}
            className="lg:col-span-6 will-change-transform"
          >
            <BrandStoryFacetPlate />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
