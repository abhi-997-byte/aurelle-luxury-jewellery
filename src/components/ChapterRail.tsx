import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Chapter {
  id: string;
  numeral: string;
  label: string;
}

const CHAPTERS: Chapter[] = [
  { id: 'hero', numeral: 'I', label: 'Maison' },
  { id: 'collections', numeral: 'II', label: 'Collections' },
  { id: 'masterpiece', numeral: 'III', label: 'Celestia' },
  { id: 'story', numeral: 'IV', label: 'Philosophy' },
  { id: 'craftsmanship', numeral: 'V', label: 'Atelier' },
  { id: 'campaign', numeral: 'VI', label: 'Campaign' },
];

export const ChapterRail: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('hero');
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 460);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (current[0]?.target.id) {
          setActiveId(current[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -32% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    CHAPTERS.forEach((chapter) => {
      const el = document.getElementById(chapter.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const onDark = activeId === 'campaign';

  return (
    <motion.nav
      aria-label="Editorial chapters"
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : 10 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3.5 ${
        visible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      {CHAPTERS.map((chapter) => {
        const active = chapter.id === activeId;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(chapter.id)?.scrollIntoView({ behavior: 'smooth' });
            }}
            aria-label={`Jump to ${chapter.label}`}
            className="group flex items-center gap-2.5 py-0.5 focus-visible:outline-offset-2"
          >
            <span
              className={`text-[9px] tracking-[0.26em] uppercase opacity-0 translate-x-1.5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 ${
                onDark ? 'text-[#FAF8F5]' : 'text-[#30203C]'
              }`}
            >
              {chapter.numeral} · {chapter.label}
            </span>
            <motion.span
              animate={{
                width: active ? 22 : 8,
                backgroundColor: active
                  ? '#B58A45'
                  : onDark
                  ? 'rgba(250,248,245,0.52)'
                  : 'rgba(48,32,60,0.36)',
              }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="block h-px"
            />
          </a>
        );
      })}
    </motion.nav>
  );
};
