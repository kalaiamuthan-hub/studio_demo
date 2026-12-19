import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_FRAMES,
  type GalleryFrame,
  type ServiceCategory,
} from '../data/studioData';
import TiltCard3D from './TiltCard3D';

type GalleryFilter = 'All' | ServiceCategory;

interface IndexedFrame {
  frame: GalleryFrame;
  frameNumber: string;
}

const ASPECT_CLASSES = [
  'aspect-[4/5]',
  'aspect-[16/10]',
  'aspect-[4/5]',
  'aspect-[4/3]',
  'aspect-[4/5]',
  'aspect-[16/10]',
  'aspect-[4/5]',
  'aspect-[4/3]',
];

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const categories = useMemo<GalleryFilter[]>(() => {
    const unique = Array.from(new Set(GALLERY_FRAMES.map((item) => item.category)));
    return ['All', ...unique];
  }, []);

  const indexedFrames = useMemo<IndexedFrame[]>(
    () =>
      GALLERY_FRAMES.map((frame, index) => ({
        frame,
        frameNumber: String(index + 1).padStart(2, '0'),
      })),
    []
  );

  const filteredFrames = useMemo(() => {
    if (activeCategory === 'All') return indexedFrames;
    return indexedFrames.filter((item) => item.frame.category === activeCategory);
  }, [activeCategory, indexedFrames]);

  const activeItem =
    lightboxIndex !== null && filteredFrames[lightboxIndex]
      ? filteredFrames[lightboxIndex]
      : null;

  const openLightbox = useCallback((index: number) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredFrames.length === 0) return null;
      return (prev - 1 + filteredFrames.length) % filteredFrames.length;
    });
  }, [filteredFrames.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredFrames.length === 0) return null;
      return (prev + 1) % filteredFrames.length;
    });
  }, [filteredFrames.length]);

  useEffect(() => {
    setLightboxIndex(null);
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header & Category Filters */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--accent)]" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
                Recent Work · Photos 01–08
              </span>
            </div>
            <h2
              id="gallery-heading"
              className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight text-[var(--text-primary)] sm:text-5xl"
            >
              Our Photo <span className="italic text-[var(--accent)]">Gallery</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              A look at recent portraits, weddings, products, and spaces. Click
              any photo to view it larger and read how we lit the shot.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photos by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`btn-pill-tab cursor-pointer rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    isSelected
                      ? 'is-active border-[var(--accent)] bg-[var(--accent)] font-medium text-[var(--accent-contrast)] shadow-sm'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)]/50 hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry / Editorial Grid */}
        <motion.div
          layout={!shouldReduceMotion}
          className="mt-14 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredFrames.map(({ frame, frameNumber }, idx) => {
              const originalIdx = Math.max(0, Number(frameNumber) - 1);
              const aspectClass =
                ASPECT_CLASSES[originalIdx % ASPECT_CLASSES.length];

              return (
                <motion.div
                  key={frame.id}
                  layout={!shouldReduceMotion}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  transition={{
                    duration: 0.35,
                    delay: shouldReduceMotion ? 0 : Math.min(idx * 0.04, 0.2),
                  }}
                  className="break-inside-avoid"
                >
                  <TiltCard3D maxTilt={7} scaleOnHover={1.02} className="rounded-sm">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => openLightbox(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openLightbox(idx);
                      }
                    }}
                    aria-label={`Open photo ${frameNumber}: ${frame.title}`}
                    className="group relative block w-full cursor-pointer overflow-hidden rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-left transition-colors duration-300 hover:border-[var(--accent)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    {/* Top metadata bar */}
                    <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2">
                      <span className="font-mono text-[11px] tabular-nums tracking-[0.18em] text-[var(--accent)]">
                        FRAME {frameNumber}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                        {frame.category}
                      </span>
                    </div>

                    {/* Image Container */}
                    <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                      <img
                        src={frame.image}
                        alt={`${frame.title} — ${frame.caption}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/85 via-black/35 to-black/15 p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                        <div className="flex justify-end">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--accent)]/70 bg-black/75 text-[var(--accent)]">
                            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </div>
                        <div>
                          <h3 className="font-serif text-2xl leading-tight text-white">
                            {frame.title}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/85">
                            {frame.caption}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Bottom EXIF mono tag */}
                    <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5">
                      <span className="truncate font-mono text-[11px] tracking-[0.03em] text-[var(--text-secondary)]">
                        {frame.exif}
                      </span>
                    </div>
                  </div>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Photo Viewer — Frame ${activeItem.frameNumber}: ${activeItem.frame.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.05 : 0.22 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.97, y: 10 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 10 }
              }
              transition={{ duration: shouldReduceMotion ? 0.05 : 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl"
            >
              {/* Lightbox Top Bar */}
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-3 sm:px-6">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs tabular-nums tracking-[0.2em] text-[var(--accent)]">
                    {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredFrames.length).padStart(2, '0')}
                  </span>
                  <span className="hidden h-3 w-px bg-[var(--border-hairline)] sm:inline-block" />
                  <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)] sm:inline-block">
                    FRAME {activeItem.frameNumber} · {activeItem.frame.category}
                  </span>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photo viewer"
                  className="btn-pill-secondary inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Lightbox Image Stage */}
              <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[var(--bg-primary)] p-4 sm:p-6">
                <img
                  src={activeItem.frame.image}
                  alt={`${activeItem.frame.title} — ${activeItem.frame.caption}`}
                  className="max-h-[62vh] w-auto max-w-full rounded-xs object-contain shadow-xl"
                />

                {/* Prev / Next Navigation Buttons */}
                {filteredFrames.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous photo"
                      className="btn-pill-secondary absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full backdrop-blur-sm transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:left-5"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photo"
                      className="btn-pill-secondary absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full backdrop-blur-sm transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:right-5"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Lightbox Caption & EXIF Footer */}
              <div className="flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-5 py-4 sm:flex-row sm:items-end sm:px-6">
                <div>
                  <h3 className="font-serif text-2xl text-[var(--text-primary)]">
                    {activeItem.frame.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {activeItem.frame.caption}
                  </p>
                </div>
                <div className="shrink-0 text-left sm:text-right">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    Camera &amp; Lighting
                  </p>
                  <p className="mt-1 font-mono text-xs text-[var(--accent)]">
                    {activeItem.frame.exif}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
