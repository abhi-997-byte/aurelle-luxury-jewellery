import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CRAFTSMANSHIP_PANELS } from '../data/jewellery';
import { CraftsmanshipIllustration } from './AtelierArtwork';
import { ChampagneRule, EditorialMaskLine, LUXURY_EASE } from './EditorialMotion';

export const CraftsmanshipSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Subtle staggered vertical parallax breaking flat 3-card symmetry
  const offset0 = useTransform(scrollYProgress, [0, 1], [18, -14]);
  const offset1 = useTransform(scrollYProgress, [0, 1], [42, -26]);
  const offset2 = useTransform(scrollYProgress, [0, 1], [12, -20]);
  const offsets = [offset0, offset1, offset2];

  return (
    <section
      id="craftsmanship"
      ref={sectionRef}
      className="relative bg-[#F2EDE5] py-28 sm:py-32 lg:py-44 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="text-center max-w-2xl mx-auto mb-20 lg:mb-24">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, ease: LUXURY_EASE }}
            className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#9E7D46] mb-5"
          >
            Chapter V · The Craftsmanship Experience
          </motion.p>
          <h2
            className="text-[clamp(2.5rem,4.7vw,4.2rem)] font-light leading-[1.06] tracking-[-0.015em] text-[#242124]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            <EditorialMaskLine>Where Artistry</EditorialMaskLine>
            <EditorialMaskLine delay={0.1}>
              Becomes <span className="italic text-[#30203C]">Eternal.</span>
            </EditorialMaskLine>
          </h2>
          <div className="mt-7 flex justify-center">
            <ChampagneRule className="w-20" delay={0.22} />
          </div>
        </div>

        {/* Staggered monograph atelier plates breaking generic equal-height grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-9 items-start">
          {CRAFTSMANSHIP_PANELS.map((panel, idx) => {
            const isPlum = panel.theme === 'plum';
            const isIvory = panel.theme === 'ivory';

            const surfaceClass = isPlum
              ? 'bg-[#30203C] text-[#FAF8F5]'
              : isIvory
              ? 'bg-[#E9E0F1]/60 text-[#242124]'
              : 'bg-[#FAF8F5] text-[#242124]';

            const mutedClass = isPlum ? 'text-[#E9E0F1]/82' : 'text-[#665E64]';
            const dividerClass = isPlum ? 'border-[#FAF8F5]/16' : 'border-[#B58A45]/22';
            const tickColor = isPlum ? 'border-[#D6B77A]/60' : 'border-[#B58A45]/65';
            const goldTextClass = isPlum ? 'text-[#D6B77A]' : 'text-[#9E7D46]';

            return (
              <motion.article
                key={panel.number}
                style={{ y: offsets[idx] }}
                className={`group relative flex flex-col justify-between min-h-[470px] p-9 sm:p-11 will-change-transform transition-shadow duration-700 hover:shadow-[0_24px_60px_-28px_rgba(48,32,60,0.28)] ${
                  idx === 1 ? 'lg:mt-14' : ''
                } ${surfaceClass}`}
              >
                {/* Delicate architectural corner registration ticks */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-4 left-4 w-3 h-3 border-t border-l ${tickColor} transition-all duration-500 group-hover:w-5 group-hover:h-5`}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-4 right-4 w-3 h-3 border-b border-r ${tickColor} transition-all duration-500 group-hover:w-5 group-hover:h-5`}
                />

                <div>
                  <div className={`flex items-start justify-between border-b pb-6 mb-8 ${dividerClass}`}>
                    <span
                      className={`text-[3.2rem] font-light leading-none lining-nums tabular-nums ${goldTextClass}`}
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {panel.number}
                    </span>
                    <span className={`text-[10px] tracking-[0.24em] uppercase pt-2 ${mutedClass}`}>
                      {panel.subtitle}
                    </span>
                  </div>

                  {/* Animated stroke-draw engraving illustration */}
                  <div className="py-7 flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]">
                    <CraftsmanshipIllustration variant={panel.illustration} light={isPlum} />
                  </div>

                  <h3
                    className="mt-5 text-[1.9rem] font-light leading-tight"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {panel.title}
                  </h3>

                  <p className={`mt-4 text-[14.5px] leading-[1.8] font-light ${mutedClass}`}>
                    {panel.description}
                  </p>
                </div>

                <div className={`mt-11 pt-5 border-t flex items-baseline justify-between gap-4 ${dividerClass}`}>
                  <span
                    className={`text-xl italic lining-nums tabular-nums ${goldTextClass}`}
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {panel.metric}
                  </span>
                  <span className={`text-[11px] font-light text-right ${mutedClass}`}>
                    {panel.metricLabel}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
