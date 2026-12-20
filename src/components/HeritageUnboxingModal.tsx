import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { AURELLE_ASSETS } from '../data/jewellery';
import { formatINR, type JewelleryPiece } from '../utils/catalog';
import {
  AntiqueEngravedDivider,
  AurelleRoyalSeal,
  HeritageFrameCorners,
} from './HeritageMarks';

interface HeritageUnboxingModalProps {
  piece: JewelleryPiece | null;
  onComplete: (piece: JewelleryPiece) => void;
  onClose: () => void;
}

type SceneStep = 'entering' | 'opening' | 'revealed';

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const HINGE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const HeritageUnboxingModal: React.FC<HeritageUnboxingModalProps> = ({
  piece,
  onComplete,
  onClose,
}) => {
  const [scene, setScene] = useState<SceneStep>('entering');

  useEffect(() => {
    if (!piece) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onComplete(piece);
      return;
    }

    setScene('entering');
    document.documentElement.classList.add('overflow-hidden');

    const openTimer = window.setTimeout(() => {
      setScene('opening');
    }, 680);

    const revealTimer = window.setTimeout(() => {
      setScene('revealed');
    }, 1520);

    const finishTimer = window.setTimeout(() => {
      onComplete(piece);
    }, 3450);

    return () => {
      document.documentElement.classList.remove('overflow-hidden');
      window.clearTimeout(openTimer);
      window.clearTimeout(revealTimer);
      window.clearTimeout(finishTimer);
    };
  }, [piece, onComplete]);

  useEffect(() => {
    if (!piece) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [piece, onClose]);

  const chestWithPieceSrc = piece
    ? (piece.chestImage ?? piece.royalImage ?? piece.image ?? AURELLE_ASSETS.chestOpen)
    : '';
  const isOpeningOrRevealed = scene === 'opening' || scene === 'revealed';
  const isRevealed = scene === 'revealed';

  return (
    <AnimatePresence>
      {piece && (
        <motion.div
          key={`unboxing-${piece.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: LUXURY_EASE }}
          className="fixed inset-0 z-[92] midnight-velvet-stage flex flex-col items-center justify-center px-5 py-8 sm:px-10 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label={`Unboxing ${piece.name}`}
        >
          {/* Subtle heritage frame lines along viewport edges */}
          <div className="pointer-events-none absolute inset-4 sm:inset-7 border border-[#B58A45]/20">
            <HeritageFrameCorners color="#D6B77A" />
          </div>

          {/* Warm radial interior atmosphere glow */}
          <motion.div
            initial={{ opacity: 0.2, scale: 0.9 }}
            animate={{
              opacity: isOpeningOrRevealed ? 0.9 : 0.35,
              scale: isRevealed ? 1.15 : 1,
            }}
            transition={{ duration: 1.2, ease: LUXURY_EASE }}
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[780px] aspect-square rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(214,183,122,0.22) 0%, rgba(181,138,69,0.08) 38%, rgba(8,18,38,0) 70%)',
            }}
            aria-hidden="true"
          />

          {/* Top bar: Heritage stamp + Skip & Close */}
          <div className="relative z-20 w-full max-w-4xl flex items-center justify-between mb-4 sm:mb-6">
            <div className="flex items-center gap-3">
              <AurelleRoyalSeal size={30} tone="gold" />
              <span className="text-[10px] tracking-[0.26em] uppercase text-[#D6B77A]">
                Made to be treasured
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close unboxing"
              className="w-10 h-10 flex items-center justify-center text-[#F8F3EA]/80 hover:text-[#D6B77A] transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.35} />
            </button>
          </div>

          {/* Center 3D Treasure Box Stage */}
          <div className="relative z-10 flex-1 w-full max-w-[660px] flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: isRevealed ? 1.03 : 1 }}
              transition={{ duration: 0.95, ease: LUXURY_EASE }}
              className="relative w-full aspect-[4/3] max-h-[54svh] chest-3d-stage"
            >
              {/* Grounded walnut shadow beneath treasure chest (radial gradient, zero blur filter) */}
              <div
                className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 w-[82%] h-12"
                style={{
                  background:
                    'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0) 72%)',
                }}
                aria-hidden="true"
              />

              {/* Layer 1: Open Antique Gold Treasure Chest with the EXACT ornament physically nestled inside */}
              <motion.div
                initial={{ opacity: 0.2, scale: 1 }}
                animate={{
                  opacity: isOpeningOrRevealed ? 1 : 0,
                  scale: isRevealed ? 1.04 : 1,
                }}
                transition={{ duration: 1.05, ease: LUXURY_EASE }}
                className="absolute inset-0 overflow-hidden border border-[#D6B77A]/55 bg-[#081226] shadow-[0_32px_90px_rgba(0,0,0,0.72)]"
              >
                <img
                  src={chestWithPieceSrc}
                  alt={`${piece.name} nestled inside the Aurelle antique gold heritage treasure chest`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                {/* Soft golden interior illumination blooming warmly from the velvet cavity */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isOpeningOrRevealed ? 1 : 0 }}
                  transition={{ duration: 0.95, delay: 0.18, ease: LUXURY_EASE }}
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse 44% 34% at 49% 52%, rgba(255,236,186,0.26) 0%, rgba(181,138,69,0.08) 46%, rgba(8,18,38,0) 76%)',
                  }}
                />
                {/* Controlled golden light sweep passing across the revealed ornament inside the chest */}
                {isRevealed && (
                  <div
                    className="heritage-gold-sweep absolute inset-y-0 left-0 w-1/2 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent 0%, rgba(255,244,214,0.34) 50%, transparent 100%)',
                    }}
                  />
                )}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse 84% 78% at 50% 54%, transparent 58%, rgba(6,12,26,0.52) 100%)',
                  }}
                />
              </motion.div>

              {/* Layer 2: Closed Treasure Box 3D Hinged Lid Assembly (rotates backward around rear hinge) */}
              <motion.div
                initial={{ rotateX: 0, opacity: 1, y: 0 }}
                animate={
                  isOpeningOrRevealed
                    ? { rotateX: -108, opacity: 0, y: -34 }
                    : { rotateX: 0, opacity: 1, y: 0 }
                }
                transition={{ duration: 0.95, ease: HINGE_EASE }}
                style={{
                  transformOrigin: '50% 18%',
                  transformStyle: 'preserve-3d',
                  backfaceVisibility: 'hidden',
                }}
                className="absolute inset-0 z-10 overflow-hidden border border-[#B58A45]/35 shadow-[0_30px_80px_rgba(0,0,0,0.62)]"
              >
                <img
                  src={AURELLE_ASSETS.chestClosed}
                  alt="Closed Aurelle antique gold carved jewellery treasure chest"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                {/* Antique gold specular reflection sweeping across the closed lid */}
                <motion.div
                  initial={{ x: '-110%', opacity: 0 }}
                  animate={{ x: '210%', opacity: [0, 0.72, 0] }}
                  transition={{ duration: 0.85, delay: 0.12, ease: HINGE_EASE }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2"
                  style={{
                    background:
                      'linear-gradient(108deg, transparent 15%, rgba(255,244,212,0.45) 50%, transparent 85%)',
                  }}
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse 84% 78% at 50% 54%, transparent 58%, rgba(6,12,26,0.52) 100%)',
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Poetic Caption & Piece Reveal Lockup */}
            <div className="mt-7 sm:mt-8 text-center w-full max-w-md min-h-[118px] flex flex-col items-center justify-start">
              <AntiqueEngravedDivider tone="light" className="mb-4 max-w-[240px]" />

              <motion.p
                key={`label-${scene}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                className="text-[10px] tracking-[0.26em] uppercase text-[#D6B77A] mb-1.5"
              >
                {scene === 'entering'
                  ? 'Heritage Archive · Unboxing'
                  : scene === 'opening'
                  ? 'Unveiling Your Piece'
                  : `${piece.categoryLabel} · ${formatINR(piece.priceInr)}`}
              </motion.p>

              <h2
                className="text-2xl sm:text-3xl font-light text-[#F8F3EA] tracking-tight"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {piece.name}
              </h2>

              <p
                className="mt-1.5 text-[14px] italic text-[#F8F3EA]/84"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Some treasures are worn. Some are passed down.
              </p>

              {isRevealed && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: LUXURY_EASE }}
                  onClick={() => onComplete(piece)}
                  className="mt-4 inline-flex items-center gap-2.5 border border-[#D6B77A]/75 bg-[#B58A45]/22 px-6 py-2.5 text-[10px] font-medium tracking-[0.24em] uppercase text-[#F8F3EA] hover:bg-[#B58A45]/38 hover:border-[#D6B77A] transition-colors whitespace-nowrap"
                >
                  <span>Explore 5-Image Showcase</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
