import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Expand, MessageSquareQuote, X } from 'lucide-react';
import { siteConfig, GalleryItem } from '../config/siteConfig';

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems: GalleryItem[] =
    selectedCategory === 'All'
      ? siteConfig.galleryItems
      : siteConfig.galleryItems.filter((item) => item.category === selectedCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-20 sm:py-24 bg-navy border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="inline-block text-xs font-bold tracking-[0.22em] text-gold uppercase mb-3">
            INSIDE THE CLINIC
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white uppercase leading-tight mb-4">
            OUR WORKSHOP
          </h2>
          <p className="text-silver text-base sm:text-lg">
            Explore our diagnostic equipment, transmission overhaul workspace, internal components,
            and vehicles under service.
          </p>
        </div>

        {/* Category Filters */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
          role="tablist"
          aria-label="Workshop gallery categories"
        >
          {siteConfig.galleryCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-md text-xs font-bold tracking-wider uppercase transition-all ${
                  active
                    ? 'bg-crimson text-white shadow-glow-red'
                    : 'bg-obsidian/80 text-silver-muted border border-white/10 hover:text-white hover:border-white/25'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group text-left bg-metal-surface border-metal rounded-xl overflow-hidden hover:border-gold/45 transition-all duration-300 hover:-translate-y-1 shadow-panel-metal focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-obsidian">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-obsidian/85 backdrop-blur-sm border border-white/15 text-[10px] font-bold uppercase tracking-wider text-gold">
                  {item.category}
                </span>
                <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-obsidian/85 border border-white/15 flex items-center justify-center text-white opacity-90 group-hover:bg-crimson group-hover:border-crimson transition-colors">
                  <Expand className="w-4 h-4" />
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-white uppercase mb-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-silver-muted leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-obsidian/95 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-4xl w-full bg-navy border border-white/15 rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold">
                  {activeItem.category}
                </span>
                <h3 className="font-display text-xl font-bold text-white uppercase">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                className="p-2 rounded-md bg-obsidian/80 border border-white/10 text-silver hover:text-white"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-obsidian flex items-center justify-center">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="max-h-[70vh] w-full object-contain"
              />
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-obsidian/85 border border-white/15 text-white hover:bg-crimson transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-obsidian/85 border border-white/15 text-white hover:bg-crimson transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-sm text-silver">{activeItem.caption}</p>
              <span className="text-xs text-silver-muted shrink-0">
                {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export const ReviewsPlaceholderSection: React.FC = () => {
  const { items, showComingSoon } = siteConfig.testimonials;

  if (items.length === 0 && !showComingSoon) {
    return null;
  }

  return (
    <section className="py-16 bg-obsidian">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {items.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {items.map((review) => (
              <blockquote
                key={review.id}
                className="bg-metal-surface border-metal rounded-xl p-6"
              >
                <p className="text-sm text-silver leading-relaxed mb-4">&ldquo;{review.quote}&rdquo;</p>
                <footer className="text-xs font-semibold text-white">
                  {review.author} — <span className="text-gold">{review.vehicle}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-metal-surface border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="w-12 h-12 rounded-lg bg-navy border border-gold/30 flex items-center justify-center shrink-0 mx-auto sm:mx-0">
                <MessageSquareQuote className="w-6 h-6 text-gold" />
              </div>
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white uppercase">
                  Customer Reviews Coming Soon
                </h2>
                <p className="text-sm text-silver-muted">
                  Verified feedback from motorists across Nairobi will be published here as
                  customers share their experiences.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
