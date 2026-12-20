import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Play,
  X,
} from 'lucide-react';
import CircularGallery from './CircularGallery';
import type { CircularGalleryItem } from './CircularGallery';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryMediaItem,
} from '../data/portfolio';

type FilterOption = 'ALL' | GalleryCategory;

interface CreativeGallerySectionProps {
  externalFilterHint?: string | null;
}

const FILTER_TABS: FilterOption[] = ['ALL', ...GALLERY_CATEGORIES];

export const CreativeGallerySection: React.FC<CreativeGallerySectionProps> = ({
  externalFilterHint,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<FilterOption>('ALL');
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryMediaItem | null>(null);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    if (!externalFilterHint) return;
    if (externalFilterHint === 'hardware') setFilter('HARDWARE');
    else if (externalFilterHint === 'software') setFilter('SOFTWARE');
    else if (externalFilterHint === 'creative') setFilter('CREATIVE STUDIO');
    else setFilter('ALL');
    setActiveIndex(0);
  }, [externalFilterHint]);

  const filteredItems = useMemo(() => {
    if (filter === 'ALL') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  const circularItems: CircularGalleryItem[] = useMemo(
    () =>
      filteredItems.map((item) => ({
        image: item.type === 'video' && item.poster ? item.poster : item.src,
        text: item.title,
        description: item.caption,
        alt: `${item.title} — ${item.category}`,
      })),
    [filteredItems]
  );

  const activeItem = filteredItems[activeIndex % Math.max(filteredItems.length, 1)];

  const handleItemClick = useCallback(
    (item: CircularGalleryItem, index: number) => {
      console.log(item.text, index);
      // Clicking the already-focused center item opens full-screen preview;
      // clicking a side item smoothly focuses it in the 3D gallery.
      if (index === activeIndexRef.current) {
        const matched = filteredItems[index];
        if (matched) setLightboxItem(matched);
      }
    },
    [filteredItems]
  );

  const stepGallery = useCallback(
    (direction: 1 | -1) => {
      const container = document.querySelector<HTMLElement>('#gallery .circular-gallery');
      if (!container) return;
      container.dispatchEvent(
        new KeyboardEvent('keydown', {
          key: direction === 1 ? 'ArrowRight' : 'ArrowLeft',
          bubbles: true,
        })
      );
    },
    []
  );

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight' && idx !== -1) {
        setLightboxItem(filteredItems[(idx + 1) % filteredItems.length]);
      } else if (e.key === 'ArrowLeft' && idx !== -1) {
        setLightboxItem(
          filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, filteredItems]);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32"
    >
      {/* Editorial Section Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.26em] text-[#2563EB] uppercase">
              Curated Archive
            </p>
            <h2 className="mt-3 font-['Plus_Jakarta_Sans'] text-4xl font-bold tracking-[-0.03em] text-[#102A43] sm:text-5xl">
              Beyond Technology.
            </h2>
            <p className="mt-3 text-base font-normal tracking-tight text-[#172B4D]/70 sm:text-lg">
              Engineering ideas. Creating experiences.
            </p>
          </div>

          {/* Minimal Typographic Category Navigation */}
          <nav
            aria-label="Gallery category filter"
            className="flex flex-wrap items-center gap-x-5 gap-y-2.5 border-b border-[#DCE8F5] pb-2.5"
          >
            {FILTER_TABS.map((tab) => {
              const selected = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setFilter(tab);
                    setActiveIndex(0);
                  }}
                  aria-pressed={selected}
                  className={`relative pb-1 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors duration-200 focus:outline-none focus-visible:text-[#2563EB] ${
                    selected
                      ? 'text-[#2563EB]'
                      : 'text-[#102A43]/45 hover:text-[#102A43]'
                  }`}
                >
                  {tab}
                  {selected && (
                    <motion.span
                      layoutId="gallery-category-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute right-0 -bottom-[11px] left-0 h-[2px] bg-[#2563EB]"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </motion.div>
      </div>

      {/* Borderless Full-Width 3D Circular Gallery Floating Directly on White */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65 }}
        className="relative mt-8 w-full sm:mt-10"
      >
        <div className="relative h-[430px] w-full sm:h-[520px] lg:h-[600px]">
          <CircularGallery
            key={filter}
            items={circularItems}
            bend={3}
            textColor="#102A43"
            borderRadius={0.05}
            scrollEase={0.05}
            itemSize={1.02}
            itemAspect={0.86}
            gap={0.28}
            shadow={0.16}
            fadeEdges={0.14}
            openOnClick={false}
            font='600 20px "Plus Jakarta Sans", sans-serif'
            onActiveChange={(index) => setActiveIndex(index)}
            onItemClick={handleItemClick}
          />
        </div>
      </motion.div>

      {/* Spacious Editorial Caption & Minimal Controls Beneath Gallery */}
      <div className="mx-auto mt-2 max-w-7xl px-4 sm:px-6 lg:px-8">
        {activeItem && (
          <div className="flex flex-col items-start justify-between gap-6 border-t border-[#DCE8F5]/80 pt-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                  {activeItem.category}
                </span>
                <span className="h-3 w-[1px] bg-[#DCE8F5]" aria-hidden="true" />
                <span className="font-mono text-[11px] text-[#102A43]/45">
                  {String((activeIndex % filteredItems.length) + 1).padStart(2, '0')} /{' '}
                  {String(filteredItems.length).padStart(2, '0')}
                </span>
                {activeItem.type === 'video' && (
                  <>
                    <span className="h-3 w-[1px] bg-[#DCE8F5]" aria-hidden="true" />
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#2563EB]">
                      <Play className="h-3 w-3 fill-current" />
                      <span>VIDEO</span>
                    </span>
                  </>
                )}
              </div>

              <p className="mt-1.5 font-['Plus_Jakarta_Sans'] text-lg font-semibold text-[#102A43] sm:text-xl">
                {activeItem.title}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#172B4D]/70">
                {activeItem.caption}
              </p>
            </div>

            <div className="flex items-center gap-4 self-end sm:self-center">
              <button
                type="button"
                onClick={() => setLightboxItem(activeItem)}
                className="group inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#102A43] uppercase transition-colors hover:text-[#2563EB] focus:outline-none focus-visible:text-[#2563EB]"
              >
                <span>
                  {activeItem.type === 'video' ? 'Play Full Video' : 'View Fullscreen'}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#2563EB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepGallery(-1)}
                  aria-label="Previous work"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE8F5] text-[#102A43] transition-colors duration-200 hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepGallery(1)}
                  aria-label="Next work"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE8F5] text-[#102A43] transition-colors duration-200 hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Full-Screen Editorial Image & Video Preview */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[95] flex flex-col justify-between bg-white/96 p-4 backdrop-blur-xl sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            {/* Minimal Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-6xl items-center justify-between"
            >
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
                  {lightboxItem.category}
                </p>
                <h3 className="mt-0.5 font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#102A43] sm:text-xl">
                  {lightboxItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
                    setLightboxItem(
                      filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]
                    );
                  }}
                  aria-label="Previous item"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE8F5] bg-white text-[#102A43] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
                    setLightboxItem(filteredItems[(idx + 1) % filteredItems.length]);
                  }}
                  aria-label="Next item"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE8F5] bg-white text-[#102A43] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close full-screen preview"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#102A43] text-white transition-colors hover:bg-[#2563EB]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Uncropped Original Media */}
            <motion.div
              key={lightboxItem.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto my-4 flex max-h-[72vh] w-full max-w-5xl items-center justify-center"
            >
              {lightboxItem.type === 'video' ? (
                <video
                  src={lightboxItem.src}
                  poster={lightboxItem.poster}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[70vh] w-auto rounded-2xl shadow-[0_24px_60px_rgba(16,42,67,0.14)]"
                />
              ) : (
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  className="max-h-[70vh] w-auto rounded-2xl object-contain shadow-[0_24px_60px_rgba(16,42,67,0.14)]"
                />
              )}
            </motion.div>

            {/* Minimal Bottom Caption */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto w-full max-w-3xl text-center"
            >
              <p className="text-sm leading-relaxed text-[#172B4D]/80">
                {lightboxItem.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
