import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/siteData';
import { SafeImage } from './SafeImage';

const GALLERY_CATEGORIES = [
  'All',
  'Bengali Classics',
  'Wedding Buffets',
  'Biryani & Mains',
  'Sweets & Desserts',
  'Women in Action',
] as const;

type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

interface GallerySectionProps {
  onEnquireMenu: (menuTitle: string) => void;
}

export function GallerySection({ onEnquireMenu }: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems: GalleryItem[] =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-gold-rule/70 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              Food Gallery
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-burgundy sm:text-4xl lg:text-5xl">
              A Feast for the Eyes
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              From brass-plated Bengali festive thalis and fragrant Kolkata dum
              biryani to grand wedding counters and handmade mishti — every plate
              reflects warmth and authenticity.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter food gallery"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(category);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[38px] rounded-sm px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy ${
                    isActive
                      ? 'bg-burgundy text-ivory'
                      : 'border border-gold-rule/90 bg-ivory/70 text-ink hover:border-burgundy hover:text-burgundy'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Masonry Grid */}
        <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => (
            <figure
              key={item.id}
              className="group relative mb-5 break-inside-avoid overflow-hidden rounded-sm bg-ivory border border-gold-rule/50"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative block w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-inset"
                aria-label={`Open full view of ${item.title}`}
              >
                <div className={`w-full overflow-hidden ${item.aspectClass}`}>
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-ivory/92 text-burgundy opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <ZoomIn className="h-4 w-4" />
                </span>
              </button>

              <figcaption className="p-4 sm:p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                  {item.category}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-burgundy">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {currentItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/92 p-4 backdrop-blur-sm sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm bg-ivory shadow-2xl lg:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-ivory/95 text-burgundy shadow-sm transition-colors hover:bg-burgundy hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Media Column */}
            <div className="relative flex flex-1 items-center justify-center bg-ink lg:w-[64%]">
              <SafeImage
                src={currentItem.image}
                alt={currentItem.alt}
                loading="eager"
                fallbackTitle={currentItem.title}
                className="max-h-[58vh] w-full object-contain lg:max-h-[82vh]"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photograph"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-ivory/90 text-burgundy transition-colors hover:bg-ivory"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photograph"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-ivory/90 text-burgundy transition-colors hover:bg-ivory"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Column */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:w-[36%]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredItems.length).padStart(2, '0')} · {currentItem.category}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-burgundy sm:text-3xl">
                  {currentItem.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {currentItem.caption}
                </p>
              </div>

              <div className="mt-8 border-t border-gold-rule/60 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    const target = currentItem.category === 'Bengali Classics'
                      ? 'Bengali Food Specialities'
                      : currentItem.category === 'Wedding Buffets'
                      ? 'Wedding Catering'
                      : currentItem.category === 'Biryani & Mains'
                      ? 'Non-Vegetarian Catering'
                      : 'Vegetarian Catering';
                    closeLightbox();
                    onEnquireMenu(target);
                  }}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-burgundy px-5 py-3 text-xs font-semibold uppercase tracking-wider text-ivory transition-colors hover:bg-burgundy-soft"
                >
                  Enquire for This Menu
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
