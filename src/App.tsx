import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { JEWELLERY_PIECES, type CareTopicKey } from './data/jewellery';
import {
  addItemToBag,
  calculateBagCount,
  toggleWishlistId,
  updateBagQuantity,
  type BagItem,
  type CategoryId,
  type JewelleryPiece,
} from './utils/catalog';
import { Preloader, shouldSkipPreloader } from './components/Preloader';
import { LuxuryCursor } from './components/LuxuryCursor';
import { ChapterRail } from './components/ChapterRail';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SignatureCollection } from './components/SignatureCollection';
import { MasterpieceSpotlight } from './components/MasterpieceSpotlight';
import { BrandStory } from './components/BrandStory';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { CampaignSection } from './components/CampaignSection';
import { TrustAndNewsletter } from './components/TrustAndNewsletter';
import { Footer } from './components/Footer';
import {
  BagDrawer,
  CareTopicDrawer,
  CollectionDrawer,
  PieceDetailDrawer,
  SearchOverlay,
  WishlistDrawer,
} from './components/Overlays';
import { HeritageUnboxingModal } from './components/HeritageUnboxingModal';

const WISHLIST_STORAGE_KEY = 'aurelle_wishlist_v1';
const BAG_STORAGE_KEY = 'aurelle_bag_v1';

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [introReady, setIntroReady] = useState(() => shouldSkipPreloader());

  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStoredJson<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [bag, setBag] = useState<BagItem[]>(() =>
    readStoredJson<BagItem[]>(BAG_STORAGE_KEY, [])
  );

  const [searchOpen, setSearchOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [activeCollection, setActiveCollection] = useState<CategoryId | null>(null);
  const [unboxingPiece, setUnboxingPiece] = useState<JewelleryPiece | null>(null);
  const [activePiece, setActivePiece] = useState<JewelleryPiece | null>(null);
  const [activeCareTopic, setActiveCareTopic] = useState<CareTopicKey | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [bag]);

  // Escape closes any active overlay cleanly
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setWishlistOpen(false);
        setBagOpen(false);
        setActiveCollection(null);
        setUnboxingPiece(null);
        setActivePiece(null);
        setActiveCareTopic(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openPieceWithUnboxing = useCallback((piece: JewelleryPiece) => {
    setActivePiece(null);
    setUnboxingPiece(piece);
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2800);
  }, []);

  const handleToggleWishlist = useCallback(
    (pieceId: string) => {
      const piece = JEWELLERY_PIECES.find((p) => p.id === pieceId);
      setWishlist((prev) => {
        const next = toggleWishlistId(prev, pieceId);
        const added = next.length > prev.length;
        if (piece) {
          showToast(added ? `${piece.name} saved to wishlist` : `${piece.name} removed from wishlist`);
        }
        return next;
      });
    },
    [showToast]
  );

  const handleAddToBag = useCallback(
    (piece: JewelleryPiece, size: string) => {
      setBag((prev) => addItemToBag(prev, piece.id, size));
      setActivePiece(null);
      setBagOpen(true);
      showToast(`${piece.name} added to your bag`);
    },
    [showToast]
  );

  const handleMoveWishlistToBag = useCallback(
    (piece: JewelleryPiece) => {
      const defaultSize = piece.sizes[0] ?? 'One Size';
      setBag((prev) => addItemToBag(prev, piece.id, defaultSize));
      setWishlist((prev) => prev.filter((id) => id !== piece.id));
      setWishlistOpen(false);
      setBagOpen(true);
      showToast(`${piece.name} moved to your bag`);
    },
    [showToast]
  );

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const celestiaPiece = JEWELLERY_PIECES[0];
  const bagCount = calculateBagCount(bag);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F5] text-[#242124] relative">
        <Preloader
          onCurtainStart={() => setIntroReady(true)}
          onComplete={() => setIntroReady(true)}
        />
        <LuxuryCursor />
        <ChapterRail />

        <Navbar
          ready={introReady}
          wishlistCount={wishlist.length}
          bagCount={bagCount}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenWishlist={() => setWishlistOpen(true)}
          onOpenBag={() => setBagOpen(true)}
          onNavigateLine={(sectionId) => scrollToSection(sectionId)}
        />

        <main>
          <HeroSection
            ready={introReady}
            onExploreCollection={() => scrollToSection('collections')}
            onDiscoverWorld={() => setActiveCareTopic('world')}
          />

          <SignatureCollection onSelectCollection={(id) => setActiveCollection(id)} />

          <MasterpieceSpotlight
            isWishlisted={wishlist.includes(celestiaPiece.id)}
            onDiscoverPiece={() => openPieceWithUnboxing(celestiaPiece)}
            onToggleWishlist={() => handleToggleWishlist(celestiaPiece.id)}
          />

          <BrandStory onOpenWorld={() => setActiveCareTopic('world')} />

          <CraftsmanshipSection />

          <CampaignSection onExploreWorld={() => setActiveCareTopic('world')} />

          <TrustAndNewsletter />
        </main>

        <Footer
          onNavigateSection={scrollToSection}
          onOpenCareTopic={(topic) => setActiveCareTopic(topic)}
        />

        {/* Interactive Overlays & Drawers */}
        <SearchOverlay
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectPiece={openPieceWithUnboxing}
        />

        <CollectionDrawer
          categoryId={activeCollection}
          wishlist={wishlist}
          onClose={() => setActiveCollection(null)}
          onSelectPiece={(piece) => {
            setActiveCollection(null);
            openPieceWithUnboxing(piece);
          }}
          onToggleWishlist={handleToggleWishlist}
        />

        <HeritageUnboxingModal
          piece={unboxingPiece}
          onClose={() => setUnboxingPiece(null)}
          onComplete={(piece) => {
            setUnboxingPiece(null);
            setActivePiece(piece);
          }}
        />

        <PieceDetailDrawer
          piece={activePiece}
          isWishlisted={activePiece ? wishlist.includes(activePiece.id) : false}
          onClose={() => setActivePiece(null)}
          onToggleWishlist={handleToggleWishlist}
          onAddToBag={handleAddToBag}
        />

        <WishlistDrawer
          open={wishlistOpen}
          wishlistIds={wishlist}
          onClose={() => setWishlistOpen(false)}
          onRemove={handleToggleWishlist}
          onMoveToBag={handleMoveWishlistToBag}
          onInspect={openPieceWithUnboxing}
        />

        <BagDrawer
          open={bagOpen}
          items={bag}
          onClose={() => setBagOpen(false)}
          onUpdateQty={(pieceId, size, delta) =>
            setBag((prev) => updateBagQuantity(prev, pieceId, size, delta))
          }
          onClearBag={() => setBag([])}
        />

        <CareTopicDrawer
          topicKey={activeCareTopic}
          onClose={() => setActiveCareTopic(null)}
        />

        {/* Minimal luxury toast confirmation */}
        <AnimatePresence>
          {toast && (
            <motion.div
              key="aurelle-toast"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              role="status"
              aria-live="polite"
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[95] bg-[#30203C] text-[#FAF8F5] border border-[#C6A46A]/50 px-6 py-3 text-[11px] tracking-[0.2em] uppercase shadow-xl whitespace-nowrap"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
