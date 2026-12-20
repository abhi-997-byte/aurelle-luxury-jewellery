import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';
import { JEWELLERY_PIECES } from '../data/jewellery';
import { formatINR } from '../utils/catalog';
import {
  ChampagneRule,
  DiamondGlint,
  EditorialMaskLine,
  LUXURY_EASE,
} from './EditorialMotion';

interface MasterpieceSpotlightProps {
  isWishlisted: boolean;
  onDiscoverPiece: () => void;
  onToggleWishlist: () => void;
}

export const MasterpieceSpotlight: React.FC<MasterpieceSpotlightProps> = ({
  isWishlisted,
  onDiscoverPiece,
  onToggleWishlist,
}) => {
  const piece = JEWELLERY_PIECES[0];
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '7%']);
  const frameY = useTransform(scrollYProgress, [0, 1], [24, -18]);

  return (
    <section
      id="masterpiece"
      ref={containerRef}
      className="relative bg-[#F2EDE5] py-28 sm:py-32 lg:py-40 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-stretch">
          {/* Left: Magazine gatefold portrait with offset architectural champagne frame */}
          <div className="lg:col-span-6 relative">
            <motion.div
              style={{ y: frameY }}
              className="hidden sm:block pointer-events-none absolute -top-5 -left-5 right-6 bottom-6 border border-[#C6A46A]/45 will-change-transform"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0.35, clipPath: 'inset(10% 0% 0% 0%)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 1.15, ease: LUXURY_EASE }}
              className="relative aspect-[3/4] lg:h-full lg:min-h-[680px] w-full overflow-hidden bg-[#FAF8F5] group shadow-[0_16px_38px_-24px_rgba(48,32,60,0.24)] transition-shadow duration-700 hover:shadow-[0_34px_70px_-22px_rgba(48,32,60,0.44)]"
              data-cursor="Inspect"
              onClick={onDiscoverPiece}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onDiscoverPiece();
                }
              }}
              aria-label={`Inspect ${piece.name}`}
            >
              <div className="home-float-hover h-full w-full">
                <div className="home-float-4 h-full w-full">
                  <motion.img
                    style={{ y: imgY, scale: 1.11 }}
                    src={piece.image}
                    alt={piece.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover will-change-transform transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.13]"
                  />
                </div>
              </div>
              {/* Single optical diamond glint on the oval crown */}
              <DiamondGlint
                className="hidden sm:block absolute top-[35%] left-[44%]"
                delay={1.4}
                size={20}
                color="#FFFFFF"
              />
            </motion.div>
            <p className="hidden sm:flex items-center justify-between mt-4 text-[10px] tracking-[0.24em] uppercase text-[#665E64] tabular-nums">
              <span>Plate III · Masterpiece Study</span>
              <span>950 Platinum &amp; 18k Gold</span>
            </p>
          </div>

          {/* Right: Editorial luxury magazine specification column */}
          <div className="lg:col-span-6 flex flex-col justify-center lg:py-10 lg:pl-4">
            <div className="max-w-lg">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, ease: LUXURY_EASE }}
                className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#9E7D46] mb-6"
              >
                Chapter III · The Iconic Collection
              </motion.p>

              <h2
                className="text-[clamp(2.65rem,4.9vw,4.6rem)] font-light leading-[1.01] tracking-[-0.015em] text-[#242124]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                <EditorialMaskLine>Celestia</EditorialMaskLine>
                <EditorialMaskLine delay={0.1}>
                  <span className="italic text-[#30203C]">Diamond</span> Ring
                </EditorialMaskLine>
              </h2>

              <div className="my-8 flex items-center gap-5">
                <ChampagneRule className="w-16 shrink-0" delay={0.18} />
                <motion.span
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.8, delay: 0.22, ease: LUXURY_EASE }}
                  className="text-3xl sm:text-[2.1rem] font-light text-[#30203C] lining-nums tabular-nums tracking-[0.01em]"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {formatINR(piece.priceInr)}
                </motion.span>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, delay: 0.16, ease: LUXURY_EASE }}
                className="text-[16px] leading-[1.85] text-[#4C454A] font-light mb-10"
              >
                An exquisite expression of brilliance, where exceptional craftsmanship meets
                timeless design. Poised atop a hidden pavé gallery so light enters uninterrupted
                from every facet.
              </motion.p>

              {/* Refined unboxed metadata specifications */}
              <motion.dl
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, delay: 0.24, ease: LUXURY_EASE }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8 border-t border-b border-[#B58A45]/30 py-7 mb-11"
              >
                <div>
                  <dt className="text-[10px] tracking-[0.24em] uppercase text-[#665E64] mb-1.5">
                    Primary Stone
                  </dt>
                  <dd className="text-[14.5px] text-[#242124] tabular-nums">
                    {piece.stone}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] tracking-[0.24em] uppercase text-[#665E64] mb-1.5">
                    Precious Metal
                  </dt>
                  <dd className="text-[14.5px] text-[#242124]">{piece.metal}</dd>
                </div>
                <div>
                  <dt className="text-[10px] tracking-[0.24em] uppercase text-[#665E64] mb-1.5">
                    Atelier Hours
                  </dt>
                  <dd className="text-[14.5px] text-[#242124] tabular-nums">
                    42 Hours · Hand-Set
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] tracking-[0.24em] uppercase text-[#665E64] mb-1.5">
                    Presentation
                  </dt>
                  <dd className="text-[14.5px] text-[#242124]">
                    Antique-Gold Velvet Chest
                  </dd>
                </div>
              </motion.dl>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.3, ease: LUXURY_EASE }}
                className="flex flex-wrap items-center gap-5"
              >
                <button
                  type="button"
                  onClick={onDiscoverPiece}
                  className="editorial-btn-sheen group inline-flex items-center gap-3 bg-[#30203C] text-[#FAF8F5] border border-[#B58A45]/35 shadow-[0_14px_34px_-16px_rgba(48,32,60,0.48)] px-8 py-4 text-[11px] font-medium tracking-[0.22em] uppercase transition-all duration-300 hover:bg-[#242124] hover:border-[#C6A46A]/65 whitespace-nowrap shrink-0"
                >
                  <span>Discover the Piece</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </button>

                <button
                  type="button"
                  onClick={onToggleWishlist}
                  aria-label={
                    isWishlisted
                      ? 'Remove Celestia Diamond Ring from wishlist'
                      : 'Save Celestia Diamond Ring to wishlist'
                  }
                  className="inline-flex items-center gap-2.5 px-4 py-3.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[#30203C] hover:text-[#9E7D46] transition-colors whitespace-nowrap shrink-0"
                >
                  <Heart
                    className="w-4 h-4 transition-transform duration-300 hover:scale-110"
                    strokeWidth={1.4}
                    fill={isWishlisted ? '#C6A46A' : 'none'}
                    color={isWishlisted ? '#9E7D46' : 'currentColor'}
                  />
                  <span>{isWishlisted ? 'Saved' : 'Save Piece'}</span>
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
