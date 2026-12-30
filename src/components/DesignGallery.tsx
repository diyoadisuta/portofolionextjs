'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import Image from 'next/image';
import { useCms } from './CmsProvider';
import Pagination from './Pagination';

const ITEMS_PER_PAGE = 9;

const BASE_CATEGORIES = ['All', 'Packaging', 'Label & Etiket', 'Marketing', 'Branding'];

function ChevronLeftIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 6 15 12 9 18" />
    </svg>
  );
}

export default function DesignGallery() {
  const { content } = useCms();
  const galleryItems = content.galleryItems;

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [imageLoadStates, setImageLoadStates] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement | null>(null);

  const categories = useMemo(() => {
    const known = new Set(BASE_CATEGORIES);
    const extras = Array.from(
      new Set(galleryItems.map((i) => i.category).filter((c) => c && !known.has(c)))
    );
    return [...BASE_CATEGORIES, ...extras];
  }, [galleryItems]);

  const filteredItems = useMemo(
    () =>
      selectedCategory === 'All'
        ? galleryItems
        : galleryItems.filter((item) => item.category === selectedCategory),
    [galleryItems, selectedCategory]
  );

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredItems.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredItems, safePage]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
    setLightboxIndex(null);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const getCategoryCount = (cat: string) =>
    cat === 'All'
      ? galleryItems.length
      : galleryItems.filter((i) => i.category === cat).length;

  const handleImageLoad = useCallback((id: string) => {
    setImageLoadStates((prev) => ({ ...prev, [id]: true }));
  }, []);

  const lightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  const goNext = useCallback(() => {
    if (lightboxIndex !== null && filteredItems.length > 0) {
      setLightboxIndex((prev) => (prev !== null ? (prev + 1) % filteredItems.length : 0));
    }
  }, [lightboxIndex, filteredItems.length]);

  const goPrev = useCallback(() => {
    if (lightboxIndex !== null && filteredItems.length > 0) {
      setLightboxIndex((prev) =>
        prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : 0
      );
    }
  }, [lightboxIndex, filteredItems.length]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, goNext, goPrev]);

  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxIndex]);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="py-24 md:py-32 px-6 lg:px-8 bg-[#05060A] relative border-b border-[#D8E1EE]/[0.08] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.2 }}
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 mb-12"
        >
          <div className="lg:col-span-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D4FF00] mb-3 flex items-center gap-2">
              <span>✦</span>
              <span>03 // Selected Print &amp; Packaging Archive</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-chrome">
              Design Gallery
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm md:text-base text-[#8D96A8] leading-relaxed lg:text-right">
              A curated archive of packaging designs, commercial labels, and brand collateral prepared for press production.
            </p>
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-[#D4FF00]/40 via-[#D8E1EE]/15 to-transparent origin-left"
          />
        </motion.div>

        {/* Clean Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            const count = getCategoryCount(cat);
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#D4FF00] text-[#05060A] border-[#D4FF00] font-semibold shadow-[0_0_16px_rgba(212,255,0,0.28)]'
                    : 'bg-[#0B0D14] text-[#8D96A8] border-[#D8E1EE]/[0.12] hover:text-[#F4F6FA] hover:border-[#38F2FF]/50'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono text-[10px] ${
                    isActive ? 'text-[#05060A]/65' : 'text-[#8D96A8]/65'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div className="gallery-grid" layout>
          <AnimatePresence mode="popLayout">
            {paginatedItems.map((item, pageIdx) => {
              const globalIndex = (safePage - 1) * ITEMS_PER_PAGE + pageIdx;
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: pageIdx * 0.025 }}
                  className="gallery-item group cursor-pointer rounded-2xl chrome-card chrome-card-hover overflow-hidden flex flex-col"
                  onClick={() => setLightboxIndex(globalIndex)}
                >
                  {/* Image Container */}
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#111522]">
                    {!imageLoadStates[item.id] && (
                      <div className="absolute inset-0 bg-[#111522] animate-pulse z-10" />
                    )}
                    <Image
                      src={item.image_url}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                        imageLoadStates[item.id] ? 'opacity-100' : 'opacity-0'
                      }`}
                      loading="lazy"
                      onLoad={() => handleImageLoad(item.id)}
                    />

                    {/* Corner Expand Indicator on Hover */}
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#05060A]/80 backdrop-blur-sm border border-[#38F2FF]/40 flex items-center justify-center text-[#38F2FF] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>

                  {/* Persistent Editorial Caption Footer */}
                  <div className="px-4 py-3.5 flex items-center justify-between gap-3 border-t border-[#D8E1EE]/[0.08]">
                    <div className="min-w-0">
                      <h3 className="text-sm font-medium text-[#F4F6FA] truncate">
                        {item.name}
                      </h3>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8D96A8]">
                        {item.category}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#8D96A8]/65 group-hover:text-[#D4FF00] transition-colors flex-shrink-0">
                      {String(globalIndex + 1).padStart(2, '0')}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <Pagination
          currentPage={safePage}
          totalItems={filteredItems.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={handlePageChange}
          itemLabel="design works"
        />
      </div>

      {/* Darkroom Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 bg-[#040508]/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-[#0B0D14] hover:bg-[#D4FF00] hover:text-[#05060A] text-[#F4F6FA] flex items-center justify-center border border-[#D8E1EE]/[0.16] transition-colors z-50"
              aria-label="Close Lightbox"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <button
              type="button"
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0B0D14] hover:border-[#38F2FF] hover:text-[#38F2FF] text-[#F4F6FA] flex items-center justify-center border border-[#D8E1EE]/[0.16] transition-colors z-50"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous Image"
            >
              <ChevronLeftIcon />
            </button>

            <button
              type="button"
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0B0D14] hover:border-[#38F2FF] hover:text-[#38F2FF] text-[#F4F6FA] flex items-center justify-center border border-[#D8E1EE]/[0.16] transition-colors z-50"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next Image"
            >
              <ChevronRightIcon />
            </button>

            <motion.div
              className="relative max-w-5xl w-full mx-4 md:mx-12"
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full rounded-2xl overflow-hidden border border-[#D8E1EE]/[0.14] bg-[#0B0D14]">
                <div className="relative w-full" style={{ paddingBottom: '66.67%' }}>
                  <Image
                    src={lightboxItem.image_url}
                    alt={lightboxItem.name}
                    fill
                    sizes="(max-width: 1024px) 95vw, 80vw"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 px-1">
                <div>
                  <h3 className="text-[#F4F6FA] font-semibold text-base md:text-lg">
                    {lightboxItem.name}
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4FF00]">
                    {lightboxItem.category}
                  </span>
                </div>
                <span className="font-mono text-xs text-[#8D96A8]">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredItems.length).padStart(2, '0')}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
