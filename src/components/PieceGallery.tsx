import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn } from 'lucide-react';
import { AURELLE_ASSETS, buildPieceGallery } from '../data/jewellery';
import type { GalleryPlate, JewelleryPiece } from '../utils/catalog';
import { AurelleRoyalSeal } from './HeritageMarks';

interface PieceGalleryProps {
  piece: JewelleryPiece;
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Renders an individual gallery plate cleanly:
 * - Plates 01–04: dedicated full-resolution studio/royal-velvet/macro/fine-detail photographs with click-to-zoom
 * - Plate 05 (treasure-box): real open antique gold chest cradling the exact selected ornament
 */
const PlateVisual: React.FC<{
  plate: GalleryPlate;
  piece: JewelleryPiece;
  zoomed?: boolean;
  panOrigin?: string;
}> = ({ plate, piece, zoomed = false, panOrigin = '50% 50%' }) => {
  if (plate.kind === 'treasure-box') {
    const chestSrc = piece.chestImage ?? plate.src ?? AURELLE_ASSETS.chestOpen;
    const effectiveScale = zoomed ? 1.65 : 1;
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#081226]">
        <img
          src={chestSrc}
          alt={plate.alt}
          referrerPolicy="no-referrer"
          style={{
            transformOrigin: zoomed ? panOrigin : '49% 52%',
            transform: `scale(${effectiveScale})`,
          }}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out will-change-transform"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 86% 80% at 50% 54%, transparent 60%, rgba(6,12,26,0.46) 100%)',
          }}
        />
        <div className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-2 bg-[#081226]/78 border border-[#D6B77A]/45 px-2.5 py-1">
          <AurelleRoyalSeal size={18} tone="gold" />
          <span className="text-[9px] tracking-[0.2em] uppercase text-[#F8F3EA]/90">
            Heirloom Casket
          </span>
        </div>
      </div>
    );
  }

  const baseScale = plate.zoomScale ?? 1;
  const effectiveScale = zoomed ? Math.max(baseScale * 1.45, 1.85) : baseScale;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#081226]">
      <img
        src={plate.src}
        alt={plate.alt}
        referrerPolicy="no-referrer"
        style={{
          objectPosition: plate.focalPoint ?? '50% 50%',
          transformOrigin: zoomed ? panOrigin : (plate.focalPoint ?? '50% 50%'),
          transform: `scale(${effectiveScale})`,
        }}
        className="h-full w-full object-cover transition-transform duration-500 ease-out will-change-transform"
      />
      {(plate.kind === 'macro-craft' || plate.kind === 'fine-detail') && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 76% 76% at 50% 50%, transparent 62%, rgba(8,18,38,0.22) 100%)',
          }}
        />
      )}
    </div>
  );
};

export const PieceGallery: React.FC<PieceGalleryProps> = ({ piece }) => {
  const plates = buildPieceGallery(piece);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [panOrigin, setPanOrigin] = useState('50% 50%');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
    setZoomed(false);
    setLightboxOpen(false);
  }, [piece.id]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % plates.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + plates.length) % plates.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, plates.length]);

  const activePlate = plates[activeIndex] ?? plates[0];

  const handleNext = () => {
    setZoomed(false);
    setActiveIndex((prev) => (prev + 1) % plates.length);
  };

  const handlePrev = () => {
    setZoomed(false);
    setActiveIndex((prev) => (prev - 1 + plates.length) % plates.length);
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setPanOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 42) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <div className="w-full select-none">
      {/* Primary Editorial Stage */}
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden bg-[#081226] ${
          zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
        }`}
        onMouseMove={handlePointerMove}
        onMouseLeave={() => setZoomed(false)}
        onClick={() => setZoomed((z) => !z)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activePlate.id}
            initial={{ opacity: 0.2, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.2 }}
            transition={{ duration: 0.42, ease: LUXURY_EASE }}
            className="h-full w-full"
          >
            <PlateVisual
              plate={activePlate}
              piece={piece}
              zoomed={zoomed}
              panOrigin={panOrigin}
            />
          </motion.div>
        </AnimatePresence>

        {/* Left / Right navigation arrows */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          aria-label="Previous photograph"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center bg-[#081226]/65 text-[#F8F3EA] border border-[#D6B77A]/35 hover:border-[#D6B77A] hover:bg-[#081226]/85 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          aria-label="Next photograph"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center bg-[#081226]/65 text-[#F8F3EA] border border-[#D6B77A]/35 hover:border-[#D6B77A] hover:bg-[#081226]/85 transition-colors"
        >
          <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
        </button>

        {/* Top-right Zoom & Expand Affordances */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setZoomed((z) => !z);
            }}
            aria-label={zoomed ? 'Reset zoom' : 'Zoom photograph'}
            className="w-9 h-9 flex items-center justify-center bg-[#081226]/68 text-[#F8F3EA] border border-[#D6B77A]/35 hover:border-[#D6B77A] transition-colors"
          >
            <ZoomIn className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxOpen(true);
            }}
            aria-label="Expand gallery fullscreen"
            className="w-9 h-9 flex items-center justify-center bg-[#081226]/68 text-[#F8F3EA] border border-[#D6B77A]/35 hover:border-[#D6B77A] transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Plate caption & counter (quiet unboxed editorial metadata) */}
      <div className="px-6 sm:px-8 pt-4 pb-3 border-b border-[#30203C]/10 bg-[#FAF8F5]">
        <div className="flex items-baseline justify-between gap-4 text-[10px] tracking-[0.2em] uppercase text-[#9E7D46] tabular-nums mb-1">
          <span className="whitespace-nowrap shrink-0">
            {activePlate.index} / 0{plates.length} · {activePlate.title}
          </span>
          {activePlate.specLine && (
            <span className="hidden sm:inline text-[#665E64] tracking-[0.14em] truncate text-right">
              {activePlate.specLine}
            </span>
          )}
        </div>
        <p className="text-[12.5px] leading-[1.55] text-[#665E64] font-light">
          {activePlate.caption}
        </p>
      </div>

      {/* 5-Image Thumbnail Filmstrip (all 5 unique plates fit cleanly in one balanced row) */}
      <div
        className="px-6 sm:px-8 py-4 bg-[#F2EDE5]/55 grid grid-cols-5 gap-2 sm:gap-2.5"
        role="tablist"
        aria-label="Product gallery views"
      >
        {plates.map((plate, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={plate.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`View ${plate.index}: ${plate.title}`}
              onClick={() => {
                setZoomed(false);
                setActiveIndex(idx);
              }}
              className={`relative w-full aspect-[4/3] overflow-hidden border transition-all duration-200 ${
                active
                  ? 'border-[#B58A45] shadow-[0_6px_16px_-6px_rgba(181,138,69,0.55)] opacity-100'
                  : 'border-[#30203C]/18 opacity-78 hover:opacity-100 hover:border-[#B58A45]/70'
              }`}
            >
              <img
                src={plate.src}
                alt=""
                referrerPolicy="no-referrer"
                style={
                  plate.focalPoint || plate.zoomScale
                    ? {
                        objectPosition: plate.focalPoint ?? '50% 50%',
                        transformOrigin: plate.focalPoint ?? '50% 50%',
                        transform: plate.zoomScale
                          ? `scale(${Math.min(plate.zoomScale, 2.25)})`
                          : undefined,
                      }
                    : undefined
                }
                className="h-full w-full object-cover object-center"
              />
              {active && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#B58A45]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            key="piece-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxOpen(false);
            }}
            className="fixed inset-0 z-[98] bg-[#0B1936]/96 flex flex-col items-center justify-center p-5 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={`${piece.name} enlarged photograph`}
          >
            <div className="w-full max-w-5xl flex items-center justify-between mb-4">
              <div className="text-[11px] tracking-[0.24em] uppercase text-[#D6B77A] tabular-nums">
                {piece.name} · {activePlate.index} / 0{plates.length} · {activePlate.title}
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen view"
                className="w-10 h-10 flex items-center justify-center text-[#F8F3EA] hover:text-[#D6B77A]"
              >
                <X className="w-5 h-5" strokeWidth={1.4} />
              </button>
            </div>

            <div className="relative w-full max-w-4xl aspect-[4/3] max-h-[76svh] border border-[#B58A45]/35 overflow-hidden bg-[#081226]">
              <PlateVisual plate={activePlate} piece={piece} />
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous fullscreen image"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-[#081226]/72 text-[#F8F3EA] border border-[#D6B77A]/40 hover:border-[#D6B77A]"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next fullscreen image"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-[#081226]/72 text-[#F8F3EA] border border-[#D6B77A]/40 hover:border-[#D6B77A]"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <p className="mt-4 text-[13px] text-[#F8F3EA]/78 font-light text-center max-w-xl">
              {activePlate.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
