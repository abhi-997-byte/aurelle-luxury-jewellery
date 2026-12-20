import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Heart, Minus, Plus, Search, ShieldCheck, Trash2, X } from 'lucide-react';
import { CARE_TOPICS, COLLECTIONS, JEWELLERY_PIECES, type CareTopicKey } from '../data/jewellery';
import {
  calculateBagSubtotal,
  calculateOrderSummary,
  filterPieces,
  formatINR,
  generateOrderReference,
  validateCheckoutDetails,
  type BagItem,
  type CategoryId,
  type CheckoutDetails,
  type JewelleryPiece,
  type OrderRecord,
  type PaymentMethod,
} from '../utils/catalog';
import { BraceletAtelierPlate } from './AtelierArtwork';
import { PieceGallery } from './PieceGallery';
import { AntiqueEngravedDivider, AurelleRoyalSeal } from './HeritageMarks';

/* Shared backdrop animation */
const backdropAnim = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.28 },
};

const drawerAnim = {
  initial: { x: '100%' },
  animate: { x: 0 },
  exit: { x: '100%' },
  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
};

/* ---------- Search Overlay ---------- */
interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  onSelectPiece: (piece: JewelleryPiece) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  open,
  onClose,
  onSelectPiece,
}) => {
  const [query, setQuery] = useState('');
  const results = filterPieces(JEWELLERY_PIECES, query);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="search-overlay"
          {...backdropAnim}
          className="fixed inset-0 z-[80] bg-[#FAF8F5]/98 backdrop-blur-lg flex flex-col overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Search Aurelle collections"
        >
          <div className="mx-auto w-full max-w-4xl px-5 sm:px-8 py-10">
            <div className="flex items-center justify-between mb-12">
              <span className="text-[11px] tracking-[0.26em] uppercase text-[#9E7D46]">
                Search the House
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-11 h-11 flex items-center justify-center text-[#242124] hover:text-[#9E7D46] transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.4} />
              </button>
            </div>

            <div className="flex items-center gap-4 border-b border-[#30203C]/30 pb-4 mb-10">
              <Search className="w-5 h-5 text-[#9E7D46] shrink-0" strokeWidth={1.4} />
              <label htmlFor="global-search-input" className="sr-only">
                Search jewellery by name, stone, or metal
              </label>
              <input
                id="global-search-input"
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Celestia, pearls, champagne gold, bracelets..."
                className="w-full bg-transparent text-2xl sm:text-3xl font-light text-[#242124] placeholder:text-[#665E64]/50 focus:outline-none"
                style={{ fontFamily: 'var(--font-serif)' }}
              />
            </div>

            <p className="text-[11px] tracking-[0.22em] uppercase text-[#665E64] mb-6 tabular-nums">
              {results.length} {results.length === 1 ? 'Creation' : 'Creations'}
            </p>

            {results.length === 0 ? (
              <div className="py-16 text-center border border-[#30203C]/10 bg-[#F2EDE5]/60">
                <p
                  className="text-2xl font-light text-[#30203C] mb-2"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  No creations match “{query}”
                </p>
                <p className="text-[14px] text-[#665E64] font-light">
                  Try searching for Diamond, Pearl, Gold, Collar, or Cuff.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-16">
                {results.map((piece) => (
                  <button
                    key={piece.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectPiece(piece);
                    }}
                    className="group flex items-center gap-5 border-b border-[#30203C]/12 pb-5 text-left hover:border-[#C6A46A] transition-colors"
                  >
                    <div className="w-20 h-24 shrink-0 overflow-hidden bg-[#081226]">
                      {(piece.royalImage ?? piece.image) ? (
                        <img
                          src={piece.royalImage ?? piece.image}
                          alt={piece.imageAlt}
                          referrerPolicy="no-referrer"
                          style={
                            piece.royalFocalPoint
                              ? {
                                  objectPosition: piece.royalFocalPoint,
                                  transformOrigin: piece.royalFocalPoint,
                                  transform: piece.royalZoomScale
                                    ? `scale(${piece.royalZoomScale})`
                                    : undefined,
                                }
                              : undefined
                          }
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <BraceletAtelierPlate className="!p-2" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#9E7D46] mb-1">
                        {piece.categoryLabel}
                      </p>
                      <h3
                        className="text-xl font-light text-[#242124] truncate group-hover:text-[#30203C]"
                        style={{ fontFamily: 'var(--font-serif)' }}
                      >
                        {piece.name}
                      </h3>
                      <p className="mt-1 text-[13px] text-[#665E64] tabular-nums">
                        {formatINR(piece.priceInr)}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#9E7D46] shrink-0 transition-transform group-hover:translate-x-1" strokeWidth={1.4} />
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ---------- Collection Browse Drawer ---------- */
interface CollectionDrawerProps {
  categoryId: CategoryId | null;
  wishlist: string[];
  onClose: () => void;
  onSelectPiece: (piece: JewelleryPiece) => void;
  onToggleWishlist: (pieceId: string) => void;
}

export const CollectionDrawer: React.FC<CollectionDrawerProps> = ({
  categoryId,
  wishlist,
  onClose,
  onSelectPiece,
  onToggleWishlist,
}) => {
  const meta = COLLECTIONS.find((c) => c.id === categoryId) ?? null;
  const pieces = categoryId ? filterPieces(JEWELLERY_PIECES, '', categoryId) : [];

  return (
    <AnimatePresence>
      {meta && (
        <div className="fixed inset-0 z-[80] flex justify-end" role="dialog" aria-modal="true" aria-label={meta.title}>
          <motion.div {...backdropAnim} onClick={onClose} className="absolute inset-0 bg-[#1D1325]/52" />
          <motion.div {...drawerAnim} className="relative z-10 w-full max-w-xl bg-[#FAF8F5] text-[#242124] h-full overflow-y-auto flex flex-col justify-between shadow-2xl">
            <div className="p-6 sm:p-10">
              <div className="flex items-start justify-between gap-4 border-b border-[#30203C]/12 pb-6 mb-8">
                <div>
                  <p className="text-[11px] tracking-[0.24em] uppercase text-[#9E7D46] tabular-nums mb-2">
                    Collection {meta.index}
                  </p>
                  <h2
                    className="text-3xl sm:text-4xl font-light text-[#242124]"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {meta.title}
                  </h2>
                  <p className="mt-2 text-[14px] leading-[1.7] text-[#665E64] font-light max-w-md">
                    {meta.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close collection drawer"
                  className="w-10 h-10 flex items-center justify-center text-[#242124] hover:text-[#9E7D46] shrink-0"
                >
                  <X className="w-5 h-5" strokeWidth={1.4} />
                </button>
              </div>

              <div className="space-y-8">
                {pieces.map((piece) => {
                  const saved = wishlist.includes(piece.id);
                  return (
                    <div
                      key={piece.id}
                      className="group grid grid-cols-1 sm:grid-cols-12 gap-5 border-b border-[#30203C]/10 pb-8 items-center"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectPiece(piece)}
                        className="sm:col-span-5 aspect-[4/5] overflow-hidden bg-[#081226] block text-left"
                      >
                        {(piece.royalImage ?? piece.image) ? (
                          <img
                            src={piece.royalImage ?? piece.image}
                            alt={piece.imageAlt}
                            referrerPolicy="no-referrer"
                            style={
                              piece.royalFocalPoint
                                ? {
                                    objectPosition: piece.royalFocalPoint,
                                    transformOrigin: piece.royalFocalPoint,
                                    transform: piece.royalZoomScale
                                      ? `scale(${piece.royalZoomScale})`
                                      : undefined,
                                  }
                                : undefined
                            }
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <BraceletAtelierPlate />
                        )}
                      </button>

                      <div className="sm:col-span-7 flex flex-col justify-between">
                        <div>
                          <p className="text-[10px] tracking-[0.22em] uppercase text-[#9E7D46] mb-1.5">
                            {piece.line}
                          </p>
                          <h3
                            className="text-2xl font-light text-[#242124] mb-1.5"
                            style={{ fontFamily: 'var(--font-serif)' }}
                          >
                            {piece.name}
                          </h3>
                          <p className="text-[14px] text-[#30203C] tabular-nums mb-3">
                            {formatINR(piece.priceInr)}
                          </p>
                          <p className="text-[13.5px] leading-[1.65] text-[#665E64] font-light mb-5">
                            {piece.summary}
                          </p>
                        </div>

                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => onSelectPiece(piece)}
                            className="bg-[#30203C] text-[#FAF8F5] px-5 py-2.5 text-[10px] font-medium tracking-[0.22em] uppercase hover:bg-[#242124] transition-colors whitespace-nowrap"
                          >
                            View Piece
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleWishlist(piece.id)}
                            aria-label={saved ? `Remove ${piece.name} from wishlist` : `Save ${piece.name} to wishlist`}
                            className="w-10 h-10 flex items-center justify-center border border-[#30203C]/15 hover:border-[#C6A46A] transition-colors"
                          >
                            <Heart
                              className="w-4 h-4"
                              strokeWidth={1.4}
                              fill={saved ? '#C6A46A' : 'none'}
                              color={saved ? '#9E7D46' : '#242124'}
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* ---------- Piece Detail Drawer ---------- */
interface PieceDetailDrawerProps {
  piece: JewelleryPiece | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (pieceId: string) => void;
  onAddToBag: (piece: JewelleryPiece, size: string) => void;
}

export const PieceDetailDrawer: React.FC<PieceDetailDrawerProps> = ({
  piece,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToBag,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>('');

  useEffect(() => {
    if (piece) {
      setSelectedSize(piece.sizes[0] ?? 'One Size');
    }
  }, [piece]);

  return (
    <AnimatePresence>
      {piece && (
        <div className="fixed inset-0 z-[85] flex justify-end" role="dialog" aria-modal="true" aria-label={piece.name}>
          <motion.div {...backdropAnim} onClick={onClose} className="absolute inset-0 bg-[#1D1325]/52" />
          <motion.div {...drawerAnim} className="relative z-10 w-full max-w-xl bg-[#FAF8F5] text-[#242124] h-full overflow-y-auto shadow-2xl">
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-6 sm:px-8 py-4 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#B58A45]/22">
              <div className="flex items-center gap-2.5 min-w-0">
                <AurelleRoyalSeal size={22} tone="gold" />
                <span className="text-[10px] tracking-[0.24em] uppercase text-[#9E7D46] truncate">
                  {piece.line}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close piece details"
                className="w-10 h-10 flex items-center justify-center text-[#242124] hover:text-[#9E7D46] shrink-0"
              >
                <X className="w-5 h-5" strokeWidth={1.4} />
              </button>
            </div>

            {/* Interactive 5-image Royal Velvet Editorial Gallery */}
            <PieceGallery piece={piece} />

            <div className="p-6 sm:p-10">
              <div className="flex items-center justify-between gap-4 mb-2">
                <p className="text-[11px] tracking-[0.24em] uppercase text-[#665E64]">
                  {piece.categoryLabel}
                </p>
                <span className="text-[9.5px] tracking-[0.26em] uppercase text-[#9E7D46]">
                  Made to be Treasured.
                </span>
              </div>
              <h2
                className="text-3xl sm:text-4xl font-light text-[#242124] mb-2"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {piece.name}
              </h2>
              <p className="text-xl font-light text-[#30203C] lining-nums tabular-nums mb-5">
                {formatINR(piece.priceInr)}
              </p>

              <AntiqueEngravedDivider className="mb-6" />

              <p className="text-[15px] leading-[1.8] text-[#4C454A] font-light mb-8">
                {piece.description}
              </p>

              {/* Size Selector */}
              <div className="mb-8">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#665E64] mb-3">
                  Select Size
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {piece.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[48px] px-4 py-2.5 text-[12px] tracking-[0.08em] tabular-nums border transition-colors ${
                          active
                            ? 'bg-[#30203C] text-[#FAF8F5] border-[#30203C]'
                            : 'bg-transparent text-[#242124] border-[#30203C]/20 hover:border-[#C6A46A]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Specifications */}
              <dl className="space-y-3 border-t border-b border-[#B58A45]/25 py-5 mb-8 text-[13.5px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#665E64]">Metal</dt>
                  <dd className="text-[#242124] text-right">{piece.metal}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#665E64]">Gemstones</dt>
                  <dd className="text-[#242124] text-right tabular-nums">{piece.stone}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#665E64]">Craft Note</dt>
                  <dd className="text-[#242124] text-right">{piece.craftNote}</dd>
                </div>
                {piece.heritageDimension && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#665E64]">Atelier Scale</dt>
                    <dd className="text-[#242124] text-right tabular-nums">{piece.heritageDimension}</dd>
                  </div>
                )}
              </dl>

              <div className="flex items-stretch gap-3">
                <button
                  type="button"
                  onClick={() => onAddToBag(piece, selectedSize)}
                  className="flex-1 bg-[#30203C] text-[#FAF8F5] py-4 px-6 text-[11px] font-medium tracking-[0.22em] uppercase hover:bg-[#242124] transition-colors whitespace-nowrap"
                >
                  Add to Bag
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(piece.id)}
                  aria-label={isWishlisted ? `Remove ${piece.name} from wishlist` : `Save ${piece.name} to wishlist`}
                  className="w-14 flex items-center justify-center border border-[#30203C]/25 hover:border-[#C6A46A] transition-colors"
                >
                  <Heart
                    className="w-[18px] h-[18px]"
                    strokeWidth={1.4}
                    fill={isWishlisted ? '#C6A46A' : 'none'}
                    color={isWishlisted ? '#9E7D46' : '#242124'}
                  />
                </button>
              </div>
              <p className="mt-4 text-[12px] text-[#665E64] font-light text-center">
                Complimentary insured delivery and carved antique-gold velvet keepsake presentation.
              </p>

              <div className="mt-8 pt-6 border-t border-[#B58A45]/20 flex flex-col items-center text-center gap-3">
                <AurelleRoyalSeal size={36} tone="gold" />
                <p
                  className="text-[16px] italic text-[#38251B]/85"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  “Some treasures are worn. Some are passed down.”
                </p>
                <span className="text-[9.5px] tracking-[0.28em] uppercase text-[#9E7D46]">
                  Aurelle Heritage Seal
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* ---------- Wishlist Drawer ---------- */
interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  onClose: () => void;
  onRemove: (pieceId: string) => void;
  onMoveToBag: (piece: JewelleryPiece) => void;
  onInspect: (piece: JewelleryPiece) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  wishlistIds,
  onClose,
  onRemove,
  onMoveToBag,
  onInspect,
}) => {
  const savedPieces = JEWELLERY_PIECES.filter((p) => wishlistIds.includes(p.id));

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex justify-end" role="dialog" aria-modal="true" aria-label="Saved wishlist">
          <motion.div {...backdropAnim} onClick={onClose} className="absolute inset-0 bg-[#1D1325]/52" />
          <motion.div {...drawerAnim} className="relative z-10 w-full max-w-md bg-[#FAF8F5] text-[#242124] h-full flex flex-col justify-between shadow-2xl">
            <div className="p-6 sm:p-8 border-b border-[#30203C]/12 flex items-center justify-between">
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#9E7D46]">Curated Edit</p>
                <h2
                  className="text-3xl font-light text-[#242124]"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  Wishlist
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close wishlist"
                className="w-10 h-10 flex items-center justify-center hover:text-[#9E7D46]"
              >
                <X className="w-5 h-5" strokeWidth={1.4} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 sm:p-8">
              {savedPieces.length === 0 ? (
                <div className="py-20 text-center">
                  <Heart className="w-7 h-7 text-[#C6A46A]/65 mx-auto mb-4" strokeWidth={1.2} />
                  <p
                    className="text-2xl font-light text-[#30203C] mb-2"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    Your edit is empty
                  </p>
                  <p className="text-[14px] text-[#665E64] font-light">
                    Save favourite pieces to revisit them whenever inspiration calls.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {savedPieces.map((piece) => (
                    <div key={piece.id} className="flex gap-4 border-b border-[#30203C]/10 pb-6">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onInspect(piece);
                        }}
                        className="w-20 h-24 bg-[#081226] overflow-hidden shrink-0"
                      >
                        {(piece.royalImage ?? piece.image) ? (
                          <img src={piece.royalImage ?? piece.image} alt={piece.imageAlt} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                        ) : (
                          <BraceletAtelierPlate className="!p-1.5" />
                        )}
                      </button>
                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div>
                          <h3
                            className="text-xl font-light text-[#242124] truncate"
                            style={{ fontFamily: 'var(--font-serif)' }}
                          >
                            {piece.name}
                          </h3>
                          <p className="text-[13px] text-[#665E64] tabular-nums">{formatINR(piece.priceInr)}</p>
                        </div>
                        <div className="flex items-center gap-4 mt-3">
                          <button
                            type="button"
                            onClick={() => onMoveToBag(piece)}
                            className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#30203C] hover:text-[#9E7D46] underline underline-offset-4"
                          >
                            Add to Bag
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemove(piece.id)}
                            aria-label={`Remove ${piece.name} from wishlist`}
                            className="text-[10px] tracking-[0.2em] uppercase text-[#665E64] hover:text-[#641E35]"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* ---------- Shopping Bag & Complete Luxury Checkout Drawer ---------- */
const ORDERS_STORAGE_KEY = 'aurelle_orders_v1';

const PAYMENT_LABELS: Record<PaymentMethod, { title: string; subtitle: string }> = {
  upi: { title: 'UPI / QR', subtitle: 'GPay, PhonePe, Paytm' },
  card: { title: 'Credit / Debit Card', subtitle: 'Visa, Mastercard, Amex' },
  netbanking: { title: 'Net Banking', subtitle: 'All major Indian banks' },
};

const EMPTY_CHECKOUT: CheckoutDetails = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  pincode: '',
  giftNote: '',
  paymentMethod: 'upi',
};

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (pieceId: string, size: string, delta: number) => void;
  onClearBag: () => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onClearBag,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [form, setForm] = useState<CheckoutDetails>(EMPTY_CHECKOUT);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutDetails, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [latestOrder, setLatestOrder] = useState<OrderRecord | null>(null);

  const subtotal = calculateBagSubtotal(items, JEWELLERY_PIECES);
  const summary = calculateOrderSummary(subtotal);

  useEffect(() => {
    if (!open) {
      setSubmitting(false);
      if (step === 'confirmed') {
        setStep('bag');
        setForm(EMPTY_CHECKOUT);
        setErrors({});
      } else if (items.length === 0) {
        setStep('bag');
      }
    }
  }, [open, items.length, step]);

  const updateField = <K extends keyof CheckoutDetails>(field: K, value: CheckoutDetails[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutDetails(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    const orderItems = items
      .map((item) => {
        const piece = JEWELLERY_PIECES.find((p) => p.id === item.pieceId);
        if (!piece) return null;
        return {
          pieceId: piece.id,
          name: piece.name,
          size: item.size,
          quantity: item.quantity,
          unitPriceInr: piece.priceInr,
          image: piece.chestImage ?? piece.royalImage ?? piece.image,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const record: OrderRecord = {
      orderRef: generateOrderReference(),
      createdAtIso: new Date().toISOString(),
      items: orderItems,
      customerName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      addressLine: `${form.address.trim()}, ${form.city.trim()} – ${form.pincode.replace(/\D/g, '')}`,
      paymentMethod: form.paymentMethod,
      giftNote: form.giftNote.trim() || undefined,
      subtotalInr: summary.subtotalInr,
      gstInr: summary.gstInr,
      shippingInr: summary.shippingInr,
      totalInr: summary.totalInr,
    };

    window.setTimeout(() => {
      try {
        const existingRaw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
        const existing = existingRaw ? (JSON.parse(existingRaw) as OrderRecord[]) : [];
        window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 20)));
      } catch {
        // Ignore storage quota restrictions
      }
      setLatestOrder(record);
      setSubmitting(false);
      setStep('confirmed');
      onClearBag();
    }, 650);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={
            step === 'checkout'
              ? 'Secure Checkout'
              : step === 'confirmed'
              ? 'Order Confirmed'
              : 'Shopping bag'
          }
        >
          <motion.div {...backdropAnim} onClick={onClose} className="absolute inset-0 bg-[#1D1325]/52" />
          <motion.div {...drawerAnim} className="relative z-10 w-full max-w-md bg-[#FAF8F5] text-[#242124] h-full flex flex-col justify-between shadow-2xl">
            {/* Drawer Header */}
            <div className="p-6 sm:p-7 border-b border-[#B58A45]/22 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#9E7D46]">
                  {step === 'bag'
                    ? 'Private Selection'
                    : step === 'checkout'
                    ? 'Step 2 of 2 · Delivery & Payment'
                    : 'Aurelle Heirloom Order'}
                </p>
                <h2
                  className="text-3xl font-light text-[#242124] truncate"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {step === 'bag'
                    ? 'Shopping Bag'
                    : step === 'checkout'
                    ? 'Checkout'
                    : 'Order Confirmed'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="w-10 h-10 flex items-center justify-center hover:text-[#9E7D46] shrink-0"
              >
                <X className="w-5 h-5" strokeWidth={1.4} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-7">
              {step === 'confirmed' && latestOrder ? (
                <div className="py-4 text-center">
                  <div className="flex flex-col items-center mb-5">
                    <AurelleRoyalSeal size={48} tone="gold" className="mb-3" />
                    <div className="w-9 h-9 border border-[#B58A45] bg-[#B58A45]/12 flex items-center justify-center text-[#9E7D46] mb-3">
                      <Check className="w-4 h-4" strokeWidth={1.8} />
                    </div>
                    <p className="text-[10px] tracking-[0.26em] uppercase text-[#9E7D46] mb-1 tabular-nums">
                      Ref · {latestOrder.orderRef}
                    </p>
                    <h3
                      className="text-3xl font-light text-[#30203C]"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      Thank You, {latestOrder.customerName.split(' ')[0]}
                    </h3>
                  </div>

                  <AntiqueEngravedDivider className="mb-5" />

                  <p className="text-[13.5px] leading-[1.7] text-[#4C454A] font-light mb-6">
                    Your pieces are reserved inside our carved antique-gold treasure chest lined in midnight royal blue velvet. A confirmation note has been prepared for{' '}
                    <span className="text-[#242124] font-normal">{latestOrder.email}</span>.
                  </p>

                  {/* Saved Order Summary Card */}
                  <div className="text-left border border-[#B58A45]/28 bg-[#F8F3EA] p-4 sm:p-5 space-y-4 mb-6">
                    <div className="space-y-3 border-b border-[#B58A45]/20 pb-3.5">
                      {latestOrder.items.map((item) => (
                        <div key={`${item.pieceId}-${item.size}`} className="flex items-center gap-3">
                          <div className="w-14 h-11 bg-[#081226] overflow-hidden shrink-0 border border-[#B58A45]/30">
                            {item.image && (
                              <img src={item.image} alt={item.name} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[13px] font-medium text-[#242124] truncate">{item.name}</p>
                            <p className="text-[11px] text-[#665E64] tabular-nums">
                              Size {item.size} · Qty {item.quantity}
                            </p>
                          </div>
                          <span className="text-[12.5px] text-[#30203C] tabular-nums shrink-0">
                            {formatINR(item.unitPriceInr * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <dl className="space-y-1.5 text-[12px]">
                      <div className="flex justify-between">
                        <dt className="text-[#665E64]">Subtotal</dt>
                        <dd className="text-[#242124] tabular-nums">{formatINR(latestOrder.subtotalInr)}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-[#665E64]">GST (3% Jewellery)</dt>
                        <dd className="text-[#242124] tabular-nums">{formatINR(latestOrder.gstInr)}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-[#665E64]">Insured Delivery & Chest</dt>
                        <dd className="text-[#9E7D46]">Complimentary</dd>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-[#B58A45]/20 text-[13.5px] font-medium">
                        <dt className="text-[#30203C]">Total</dt>
                        <dd className="text-[#30203C] tabular-nums">{formatINR(latestOrder.totalInr)}</dd>
                      </div>
                    </dl>

                    <div className="pt-3 border-t border-[#B58A45]/20 space-y-1.5 text-[12px]">
                      <p className="text-[9.5px] tracking-[0.22em] uppercase text-[#9E7D46]">Delivery To</p>
                      <p className="text-[#242124] font-normal">{latestOrder.customerName} · {latestOrder.phone}</p>
                      <p className="text-[#665E64] font-light">{latestOrder.addressLine}</p>
                      <p className="text-[#665E64] font-light">
                        Payment Method: <span className="text-[#242124]">{PAYMENT_LABELS[latestOrder.paymentMethod].title}</span>
                      </p>
                      {latestOrder.giftNote && (
                        <p className="text-[#38251B] italic pt-1" style={{ fontFamily: 'var(--font-serif)' }}>
                          “{latestOrder.giftNote}”
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="text-[11px] text-[#665E64] font-light mb-5">
                    Showcase checkout complete — no real payment was charged.
                  </p>

                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full bg-[#30203C] text-[#FAF8F5] py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase hover:bg-[#242124] transition-colors"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : step === 'checkout' ? (
                <form id="aurelle-checkout-form" onSubmit={handleCompleteOrder} noValidate className="space-y-5">
                  <button
                    type="button"
                    onClick={() => setStep('bag')}
                    className="inline-flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase text-[#665E64] hover:text-[#30203C] transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Return to Bag</span>
                  </button>

                  {/* Contact & Delivery */}
                  <div className="space-y-3.5">
                    <p className="text-[10px] tracking-[0.24em] uppercase text-[#9E7D46]">
                      Recipient Details
                    </p>

                    <div>
                      <label htmlFor="checkout-name" className="block text-[11px] tracking-[0.12em] uppercase text-[#4C454A] mb-1">
                        Full Name *
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="Ananya Mehta"
                        className="w-full bg-transparent border border-[#30203C]/22 px-3.5 py-2.5 text-[14px] text-[#242124] focus:outline-none focus:border-[#B58A45]"
                      />
                      {errors.fullName && <p className="mt-1 text-[11.5px] text-[#641E35]">{errors.fullName}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor="checkout-email" className="block text-[11px] tracking-[0.12em] uppercase text-[#4C454A] mb-1">
                          Email *
                        </label>
                        <input
                          id="checkout-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          placeholder="name@example.com"
                          className="w-full bg-transparent border border-[#30203C]/22 px-3.5 py-2.5 text-[14px] text-[#242124] focus:outline-none focus:border-[#B58A45]"
                        />
                        {errors.email && <p className="mt-1 text-[11.5px] text-[#641E35]">{errors.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="checkout-phone" className="block text-[11px] tracking-[0.12em] uppercase text-[#4C454A] mb-1">
                          Mobile *
                        </label>
                        <input
                          id="checkout-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          placeholder="+91 98201 12345"
                          className="w-full bg-transparent border border-[#30203C]/22 px-3.5 py-2.5 text-[14px] text-[#242124] focus:outline-none focus:border-[#B58A45]"
                        />
                        {errors.phone && <p className="mt-1 text-[11.5px] text-[#641E35]">{errors.phone}</p>}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="checkout-address" className="block text-[11px] tracking-[0.12em] uppercase text-[#4C454A] mb-1">
                        Delivery Address *
                      </label>
                      <input
                        id="checkout-address"
                        type="text"
                        value={form.address}
                        onChange={(e) => updateField('address', e.target.value)}
                        placeholder="Residence / Street / Apartment"
                        className="w-full bg-transparent border border-[#30203C]/22 px-3.5 py-2.5 text-[14px] text-[#242124] focus:outline-none focus:border-[#B58A45]"
                      />
                      {errors.address && <p className="mt-1 text-[11.5px] text-[#641E35]">{errors.address}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor="checkout-city" className="block text-[11px] tracking-[0.12em] uppercase text-[#4C454A] mb-1">
                          City *
                        </label>
                        <input
                          id="checkout-city"
                          type="text"
                          value={form.city}
                          onChange={(e) => updateField('city', e.target.value)}
                          placeholder="Mumbai"
                          className="w-full bg-transparent border border-[#30203C]/22 px-3.5 py-2.5 text-[14px] text-[#242124] focus:outline-none focus:border-[#B58A45]"
                        />
                        {errors.city && <p className="mt-1 text-[11.5px] text-[#641E35]">{errors.city}</p>}
                      </div>
                      <div>
                        <label htmlFor="checkout-pincode" className="block text-[11px] tracking-[0.12em] uppercase text-[#4C454A] mb-1">
                          PIN Code *
                        </label>
                        <input
                          id="checkout-pincode"
                          type="text"
                          inputMode="numeric"
                          maxLength={6}
                          value={form.pincode}
                          onChange={(e) => updateField('pincode', e.target.value.replace(/\D/g, ''))}
                          placeholder="400026"
                          className="w-full bg-transparent border border-[#30203C]/22 px-3.5 py-2.5 text-[14px] text-[#242124] tabular-nums focus:outline-none focus:border-[#B58A45]"
                        />
                        {errors.pincode && <p className="mt-1 text-[11.5px] text-[#641E35]">{errors.pincode}</p>}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="checkout-gift" className="block text-[11px] tracking-[0.12em] uppercase text-[#4C454A] mb-1">
                        Keepsake Card Note (Optional)
                      </label>
                      <input
                        id="checkout-gift"
                        type="text"
                        value={form.giftNote}
                        onChange={(e) => updateField('giftNote', e.target.value)}
                        placeholder="Handwritten message enclosed inside the velvet chest"
                        className="w-full bg-transparent border border-[#30203C]/22 px-3.5 py-2.5 text-[13.5px] text-[#242124] focus:outline-none focus:border-[#B58A45]"
                      />
                    </div>
                  </div>

                  {/* Payment Selection */}
                  <div className="pt-2 space-y-2.5">
                    <p className="text-[10px] tracking-[0.24em] uppercase text-[#9E7D46]">
                      Payment Method
                    </p>
                    <div className="space-y-2" role="radiogroup" aria-label="Payment method">
                      {(['upi', 'card', 'netbanking'] as PaymentMethod[]).map((method) => {
                        const active = form.paymentMethod === method;
                        return (
                          <button
                            key={method}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => updateField('paymentMethod', method)}
                            className={`w-full flex items-center justify-between px-4 py-3 border text-left transition-colors ${
                              active
                                ? 'border-[#B58A45] bg-[#F8F3EA]'
                                : 'border-[#30203C]/16 hover:border-[#B58A45]/60'
                            }`}
                          >
                            <div>
                              <p className="text-[13px] font-medium text-[#242124]">
                                {PAYMENT_LABELS[method].title}
                              </p>
                              <p className="text-[11px] text-[#665E64]">
                                {PAYMENT_LABELS[method].subtitle}
                              </p>
                            </div>
                            <span
                              className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                active ? 'border-[#B58A45]' : 'border-[#30203C]/30'
                              }`}
                            >
                              {active && <span className="w-2 h-2 rounded-full bg-[#B58A45]" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Compact Order Breakdown */}
                  <div className="border-t border-[#B58A45]/25 pt-4 space-y-1.5 text-[12.5px]">
                    <div className="flex justify-between">
                      <span className="text-[#665E64]">Items Subtotal</span>
                      <span className="tabular-nums text-[#242124]">{formatINR(summary.subtotalInr)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#665E64]">GST (3% Fine Jewellery)</span>
                      <span className="tabular-nums text-[#242124]">{formatINR(summary.gstInr)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#665E64]">Antique Gold Chest & Insured Courier</span>
                      <span className="text-[#9E7D46]">Complimentary</span>
                    </div>
                  </div>
                </form>
              ) : items.length === 0 ? (
                <div className="py-20 text-center">
                  <p
                    className="text-2xl font-light text-[#30203C] mb-2"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    Your bag is empty
                  </p>
                  <p className="text-[14px] text-[#665E64] font-light">
                    Explore our signature collections to curate your personal selection.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => {
                    const piece = JEWELLERY_PIECES.find((p) => p.id === item.pieceId);
                    if (!piece) return null;
                    const thumbSrc = piece.chestImage ?? piece.royalImage ?? piece.image;
                    return (
                      <div key={`${item.pieceId}-${item.size}`} className="flex gap-4 border-b border-[#30203C]/10 pb-6">
                        <div className="w-20 h-20 bg-[#081226] overflow-hidden shrink-0 border border-[#B58A45]/25">
                          {thumbSrc ? (
                            <img src={thumbSrc} alt={piece.imageAlt} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                          ) : (
                            <BraceletAtelierPlate className="!p-1.5" />
                          )}
                        </div>
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div>
                            <h3
                              className="text-xl font-light text-[#242124] truncate"
                              style={{ fontFamily: 'var(--font-serif)' }}
                            >
                              {piece.name}
                            </h3>
                            <p className="text-[12px] text-[#665E64] tabular-nums">
                              Size {item.size} · {formatINR(piece.priceInr)}
                            </p>
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <div className="inline-flex items-center border border-[#30203C]/20">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.pieceId, item.size, -1)}
                                aria-label={`Decrease quantity of ${piece.name}`}
                                className="w-8 h-8 flex items-center justify-center hover:text-[#9E7D46]"
                              >
                                <Minus className="w-3 h-3" strokeWidth={1.5} />
                              </button>
                              <span className="w-8 text-center text-[12px] tabular-nums">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.pieceId, item.size, 1)}
                                aria-label={`Increase quantity of ${piece.name}`}
                                className="w-8 h-8 flex items-center justify-center hover:text-[#9E7D46]"
                              >
                                <Plus className="w-3 h-3" strokeWidth={1.5} />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.pieceId, item.size, -item.quantity)}
                              aria-label={`Remove ${piece.name} from bag`}
                              className="p-2 text-[#665E64] hover:text-[#641E35]"
                            >
                              <Trash2 className="w-4 h-4" strokeWidth={1.35} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <p className="text-[11.5px] text-[#665E64] font-light flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#B58A45] shrink-0" strokeWidth={1.4} />
                    <span>Includes carved antique-gold treasure chest and insured white-glove delivery.</span>
                  </p>
                </div>
              )}
            </div>

            {/* Footer Action Bar */}
            {items.length > 0 && step === 'bag' && (
              <div className="p-6 sm:p-7 border-t border-[#B58A45]/25 bg-[#F2EDE5]/65">
                <div className="flex items-baseline justify-between mb-1">
                  <span className="text-[11px] tracking-[0.22em] uppercase text-[#665E64]">
                    Subtotal
                  </span>
                  <span
                    className="text-2xl font-light text-[#30203C] lining-nums tabular-nums"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {formatINR(subtotal)}
                  </span>
                </div>
                <p className="text-[11.5px] text-[#665E64] font-light mb-4">
                  GST (3%) calculated at checkout · Insured delivery complimentary.
                </p>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="editorial-btn-sheen w-full bg-[#30203C] text-[#FAF8F5] border border-[#B58A45]/35 py-4 text-[11px] font-medium tracking-[0.22em] uppercase hover:bg-[#242124] hover:border-[#C6A46A]/65 transition-all"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}

            {items.length > 0 && step === 'checkout' && (
              <div className="p-6 sm:p-7 border-t border-[#B58A45]/25 bg-[#F2EDE5]/65">
                <div className="flex items-baseline justify-between mb-3">
                  <span className="text-[11px] tracking-[0.22em] uppercase text-[#665E64]">
                    Total Payable
                  </span>
                  <span
                    className="text-2xl font-light text-[#30203C] lining-nums tabular-nums"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {formatINR(summary.totalInr)}
                  </span>
                </div>
                <button
                  type="submit"
                  form="aurelle-checkout-form"
                  disabled={submitting}
                  className="editorial-btn-sheen w-full bg-[#30203C] text-[#FAF8F5] border border-[#B58A45]/35 py-4 text-[11px] font-medium tracking-[0.22em] uppercase hover:bg-[#242124] hover:border-[#C6A46A]/65 disabled:opacity-65 transition-all"
                >
                  {submitting ? 'Confirming Reservation...' : `Complete Order · ${formatINR(summary.totalInr)}`}
                </button>
                <p className="mt-2.5 text-[10.5px] text-[#665E64] font-light text-center">
                  Editorial showcase preview — no real charge will be made.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* ---------- Editorial Care & World Drawer ---------- */
interface CareTopicDrawerProps {
  topicKey: CareTopicKey | null;
  onClose: () => void;
}

export const CareTopicDrawer: React.FC<CareTopicDrawerProps> = ({ topicKey, onClose }) => {
  const topic = topicKey ? CARE_TOPICS[topicKey] : null;

  return (
    <AnimatePresence>
      {topic && (
        <div className="fixed inset-0 z-[80] flex justify-end" role="dialog" aria-modal="true" aria-label={topic.title}>
          <motion.div {...backdropAnim} onClick={onClose} className="absolute inset-0 bg-[#1D1325]/52" />
          <motion.div {...drawerAnim} className="relative z-10 w-full max-w-md bg-[#30203C] text-[#FAF8F5] h-full p-8 sm:p-12 flex flex-col justify-between overflow-y-auto shadow-2xl">
            <div>
              <div className="flex items-center justify-between mb-12">
                <span className="text-[10px] tracking-[0.28em] uppercase text-[#D6B77A]">
                  {topic.eyebrow}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close panel"
                  className="w-10 h-10 flex items-center justify-center text-[#FAF8F5] hover:text-[#D6B77A]"
                >
                  <X className="w-5 h-5" strokeWidth={1.3} />
                </button>
              </div>

              <h2
                className="text-4xl font-light text-[#FAF8F5] leading-tight mb-6"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {topic.title}
              </h2>
              <p className="text-[15px] leading-[1.85] text-[#E9E0F1]/86 font-light mb-10">
                {topic.body}
              </p>

              <dl className="space-y-6 border-t border-[#FAF8F5]/16 pt-8">
                {topic.details.map((item) => (
                  <div key={item.label} className="border-b border-[#FAF8F5]/12 pb-5">
                    <dt className="text-[10px] tracking-[0.24em] uppercase text-[#D6B77A] mb-1.5">
                      {item.label}
                    </dt>
                    <dd className="text-[14.5px] text-[#FAF8F5] font-light">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="pt-10 text-[10px] tracking-[0.24em] uppercase text-[#E9E0F1]/78">
              Aurelle · The Art of Being Timeless
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
