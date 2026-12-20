import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS } from '../data/jewellery';
import type { CategoryId } from '../utils/catalog';
import { BraceletAtelierPlate } from './AtelierArtwork';
import {
  ChampagneRule,
  EditorialImageReveal,
  EditorialMaskLine,
  LUXURY_EASE,
} from './EditorialMotion';

interface SignatureCollectionProps {
  onSelectCollection: (categoryId: CategoryId) => void;
}

interface PlateCaptionProps {
  index: string;
  shortTitle: string;
  title: string;
  subtitle: string;
}

const PlateCaption: React.FC<PlateCaptionProps> = ({
  index,
  shortTitle,
  title,
  subtitle,
}) => (
  <div className="mt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#30203C]/16 transition-colors duration-500 group-hover:border-[#B58A45]/75">
    <div className="min-w-0">
      <p className="text-[10px] tracking-[0.26em] uppercase text-[#9E7D46] lining-nums tabular-nums mb-2.5">
        {index} · {shortTitle}
      </p>
      <h3
        className="text-3xl sm:text-[2.15rem] font-light leading-[1.06] text-[#242124] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5"
        style={{ fontFamily: 'var(--font-serif)' }}
      >
        {title}
      </h3>
      <p className="mt-2 text-[14px] text-[#665E64] font-light">{subtitle}</p>
    </div>

    <span className="inline-flex items-center gap-2.5 text-[10.5px] font-medium tracking-[0.22em] uppercase text-[#30203C] group-hover:text-[#9E7D46] transition-colors whitespace-nowrap shrink-0 pb-0.5">
      <span className="relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:bg-[#C6A46A] after:origin-right after:scale-x-0 after:transition-transform after:duration-500 group-hover:after:origin-left group-hover:after:scale-x-100">
        Discover More
      </span>
      <ArrowUpRight
        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        strokeWidth={1.35}
      />
    </span>
  </div>
);

export const SignatureCollection: React.FC<SignatureCollectionProps> = ({
  onSelectCollection,
}) => {
  const [diamondEdit, goldenHeirlooms, artEarrings, eternalBracelets] = COLLECTIONS;
  const gridRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start'],
  });

  // Gentle counter-parallax between asymmetric columns for tactile monograph depth
  const rightColumnY = useTransform(scrollYProgress, [0, 1], [36, -28]);
  const plateColumnY = useTransform(scrollYProgress, [0, 1], [28, -22]);

  return (
    <section
      id="collections"
      className="relative bg-[#FAF8F5] py-24 sm:py-32 lg:py-40 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Editorial Header */}
        <div className="mb-16 lg:mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-9">
            <div className="max-w-xl">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.75, ease: LUXURY_EASE }}
                className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#9E7D46] mb-5"
              >
                Chapter II · The Signature Collection
              </motion.p>
              <h2
                className="text-[clamp(2.6rem,4.9vw,4.35rem)] font-light leading-[1.03] tracking-[-0.015em] text-[#242124]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                <EditorialMaskLine>
                  Curated to <span className="italic text-[#30203C]">Captivate.</span>
                </EditorialMaskLine>
              </h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.85, delay: 0.14, ease: LUXURY_EASE }}
              className="max-w-[340px]"
            >
              <p className="text-[15px] leading-[1.75] text-[#665E64] font-light">
                Discover the pieces that define timeless sophistication.
              </p>
              <p className="mt-3 text-[10px] tracking-[0.24em] uppercase text-[#9E7D46] tabular-nums">
                Four Signature Edits · 2026
              </p>
            </motion.div>
          </div>
          <ChampagneRule />
        </div>

        {/* Asymmetric Editorial Grid */}
        <div ref={gridRef}>
          {/* Row 1: 7-col Diamond Edit / 5-col offset Golden Heirlooms */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <article className="lg:col-span-7 group">
              <button
                type="button"
                onClick={() => onSelectCollection(diamondEdit.id)}
                data-cursor="Explore"
                className="block w-full text-left focus-visible:outline-offset-4"
              >
                <EditorialImageReveal
                  direction="up"
                  className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[11/10] w-full overflow-hidden bg-[#F2EDE5] shadow-[0_14px_34px_-22px_rgba(48,32,60,0.22)] transition-shadow duration-700 group-hover:shadow-[0_32px_68px_-22px_rgba(48,32,60,0.44)]"
                >
                  <div className="home-float-hover h-full w-full">
                    <div className="home-float-1 h-full w-full">
                      <div className="h-full w-full scale-[1.07]">
                        <img
                          src={diamondEdit.image}
                          alt={diamondEdit.imageAlt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#30203C]/18 via-[#30203C]/0 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                </EditorialImageReveal>
                <PlateCaption
                  index={diamondEdit.index}
                  shortTitle={diamondEdit.shortTitle}
                  title={diamondEdit.title}
                  subtitle={diamondEdit.subtitle}
                />
              </button>
            </article>

            <motion.article
              style={{ y: rightColumnY }}
              className="lg:col-span-5 lg:mt-24 group will-change-transform"
            >
              <button
                type="button"
                onClick={() => onSelectCollection(goldenHeirlooms.id)}
                data-cursor="Explore"
                className="block w-full text-left focus-visible:outline-offset-4"
              >
                <EditorialImageReveal
                  delay={0.14}
                  direction="up"
                  className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2EDE5] shadow-[0_14px_34px_-22px_rgba(88,60,20,0.22)] transition-shadow duration-700 group-hover:shadow-[0_32px_68px_-20px_rgba(120,82,24,0.4)]"
                >
                  <div className="home-float-hover h-full w-full">
                    <div className="home-float-2 h-full w-full">
                      <div className="h-full w-full scale-[1.07]">
                        <img
                          src={goldenHeirlooms.image}
                          alt={goldenHeirlooms.imageAlt}
                          referrerPolicy="no-referrer"
                          className="golden-heirloom-contrast h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                        />
                      </div>
                    </div>
                  </div>
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(ellipse 68% 68% at 50% 50%, rgba(255,215,130,0.06) 0%, transparent 52%, rgba(36,24,14,0.18) 100%)',
                    }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#38251B]/22 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                </EditorialImageReveal>
                <PlateCaption
                  index={goldenHeirlooms.index}
                  shortTitle={goldenHeirlooms.shortTitle}
                  title={goldenHeirlooms.title}
                  subtitle={goldenHeirlooms.subtitle}
                />
              </button>
            </motion.article>
          </div>

          {/* Row 2: 5-col Atelier Plate / 7-col Art of Earrings */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mt-16 lg:mt-28 items-start">
            <motion.article
              style={{ y: plateColumnY }}
              className="lg:col-span-5 lg:mt-14 order-2 lg:order-1 group will-change-transform"
            >
              <button
                type="button"
                onClick={() => onSelectCollection(eternalBracelets.id)}
                data-cursor="Explore"
                className="block w-full text-left focus-visible:outline-offset-4"
              >
                <EditorialImageReveal
                  delay={0.12}
                  direction="center"
                  className="relative aspect-[4/4.3] w-full overflow-hidden"
                >
                  <BraceletAtelierPlate />
                </EditorialImageReveal>
                <PlateCaption
                  index="03"
                  shortTitle={eternalBracelets.shortTitle}
                  title={eternalBracelets.title}
                  subtitle={eternalBracelets.subtitle}
                />
              </button>
            </motion.article>

            <article className="lg:col-span-7 order-1 lg:order-2 group">
              <button
                type="button"
                onClick={() => onSelectCollection(artEarrings.id)}
                data-cursor="Explore"
                className="block w-full text-left focus-visible:outline-offset-4"
              >
                <EditorialImageReveal
                  direction="up"
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9E0F1]/40 shadow-[0_14px_34px_-22px_rgba(48,32,60,0.22)] transition-shadow duration-700 group-hover:shadow-[0_32px_68px_-22px_rgba(48,32,60,0.44)]"
                >
                  <div className="home-float-hover h-full w-full">
                    <div className="home-float-3 h-full w-full">
                      <div className="h-full w-full scale-[1.07]">
                        <img
                          src={artEarrings.image}
                          alt={artEarrings.imageAlt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#30203C]/18 via-[#30203C]/0 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                </EditorialImageReveal>
                <PlateCaption
                  index="04"
                  shortTitle={artEarrings.shortTitle}
                  title={artEarrings.title}
                  subtitle={artEarrings.subtitle}
                />
              </button>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};
