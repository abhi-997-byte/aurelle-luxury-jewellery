import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { AurelleLogo } from './AurelleLogo';

interface NavbarProps {
  ready?: boolean;
  wishlistCount: number;
  bagCount: number;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
  onNavigateLine: (sectionId: string, lineFilter?: 'Fine Jewellery' | 'High Jewellery') => void;
}

const NAV_ITEMS: Array<{
  label: string;
  href: string;
  sectionId: string;
  lineFilter?: 'Fine Jewellery' | 'High Jewellery';
}> = [
  { label: 'Collections', href: '#collections', sectionId: 'collections' },
  {
    label: 'Fine Jewellery',
    href: '#masterpiece',
    sectionId: 'masterpiece',
    lineFilter: 'Fine Jewellery',
  },
  {
    label: 'High Jewellery',
    href: '#campaign',
    sectionId: 'campaign',
    lineFilter: 'High Jewellery',
  },
  { label: 'Our Story', href: '#story', sectionId: 'story' },
];

export const Navbar: React.FC<NavbarProps> = ({
  ready = true,
  wishlistCount,
  bagCount,
  onOpenSearch,
  onOpenWishlist,
  onOpenBag,
  onNavigateLine,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    lineFilter?: 'Fine Jewellery' | 'High Jewellery'
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigateLine(sectionId, lineFilter);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out ${
          scrolled
            ? 'bg-[#FAF8F5]/92 backdrop-blur-md border-b border-[#30203C]/10 py-3.5 shadow-[0_6px_24px_-18px_rgba(48,32,60,0.22)]'
            : 'bg-transparent border-b border-transparent py-5 md:py-6'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-6">
          {/* Zone 1: Brand wordmark + diamond emblem */}
          <motion.a
            href="#hero"
            onClick={(e) => handleLinkClick(e, 'hero')}
            initial={{ opacity: 0, y: -10 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.78, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="focus-visible:outline-offset-4 whitespace-nowrap shrink-0"
            aria-label="Aurelle Home"
          >
            <AurelleLogo tone="dark" />
          </motion.a>

          {/* Zone 2: Minimal uppercase desktop navigation */}
          <nav
            className="hidden lg:flex items-center gap-7 xl:gap-9"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item, idx) => (
              <motion.a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.sectionId, item.lineFilter)}
                initial={{ opacity: 0, y: -8 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
                transition={{
                  duration: 0.72,
                  delay: 0.34 + idx * 0.055,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="nav-link-underline text-[11px] font-medium tracking-[0.22em] uppercase text-[#242124]/92 hover:text-[#30203C] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </motion.a>
            ))}
          </nav>

          {/* Zone 3: Search, Wishlist, Shopping Bag + Mobile Menu */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.76, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-1.5 sm:gap-3 shrink-0"
          >
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search collections"
              className="w-10 h-10 flex items-center justify-center text-[#242124] hover:text-[#9E7D46] transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.35} />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Open wishlist (${wishlistCount} saved)`}
              className="relative w-10 h-10 flex items-center justify-center text-[#242124] hover:text-[#9E7D46] transition-colors whitespace-nowrap shrink-0"
            >
              <Heart
                className="w-[18px] h-[18px]"
                strokeWidth={1.35}
                fill={wishlistCount > 0 ? '#C6A46A' : 'none'}
                color={wishlistCount > 0 ? '#9E7D46' : 'currentColor'}
              />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1 text-[10px] font-medium tabular-nums text-[#30203C] leading-none">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag (${bagCount} items)`}
              className="relative w-10 h-10 flex items-center justify-center text-[#242124] hover:text-[#9E7D46] transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.35} />
              {bagCount > 0 && (
                <span className="absolute top-1.5 right-1 text-[10px] font-medium tabular-nums text-[#9E7D46] leading-none">
                  {bagCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden w-10 h-10 flex items-center justify-center text-[#242124] hover:text-[#9E7D46] transition-colors whitespace-nowrap shrink-0"
            >
              <Menu className="w-5 h-5" strokeWidth={1.4} />
            </button>
          </motion.div>
        </div>

        {/* Delicate champagne scroll progress hairline */}
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C6A46A] origin-left pointer-events-none"
          aria-hidden="true"
        />
      </header>

      {/* Full-screen mobile editorial navigation overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[70] bg-[#30203C] text-[#FAF8F5] flex flex-col justify-between p-6 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between">
              <AurelleLogo tone="light" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 flex items-center justify-center text-[#FAF8F5] hover:text-[#C6A46A] transition-colors"
              >
                <X className="w-6 h-6" strokeWidth={1.3} />
              </button>
            </div>

            <nav className="flex flex-col gap-6 my-auto" aria-label="Mobile primary navigation">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.sectionId, item.lineFilter)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.08 + idx * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="text-4xl sm:text-5xl font-light text-[#FAF8F5] hover:text-[#C6A46A] transition-colors tracking-tight"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  <span className="text-[11px] font-sans tracking-[0.24em] text-[#C6A46A] mr-4 align-middle tabular-nums">
                    0{idx + 1}
                  </span>
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-[#FAF8F5]/16 pt-6 flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-[#E9E0F1]/84">
              <span>The Art of Being Timeless</span>
              <span>Est. 2026</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
