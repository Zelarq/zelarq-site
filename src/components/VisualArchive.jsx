import { useCallback, useEffect, useMemo, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function VisualArchive() {
  const { visualArchive } = portfolioData;
  const [activeFilter, setActiveFilter] = useState('All');
  const [isOriginalColor, setIsOriginalColor] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return visualArchive.items;
    return visualArchive.items.filter((item) => item.category === activeFilter);
  }, [activeFilter, visualArchive.items]);

  const isLightboxOpen = lightboxIndex !== null;
  const currentItem = isLightboxOpen ? filteredItems[lightboxIndex] : null;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrevPhoto = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNextPhoto = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
  }, [filteredItems.length]);

  useEffect(() => {
    if (isLightboxOpen) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
    return () => document.body.classList.remove('modal-open');
  }, [isLightboxOpen]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    function handleKeyDown(e) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrevPhoto();
      if (e.key === 'ArrowRight') showNextPhoto();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, closeLightbox, showPrevPhoto, showNextPhoto]);

  return (
    <section id="gallery" className="reveal py-14 border-b-2 border-ink">
      {/* Section Header */}
      <div className="text-center mb-8">
        <p className="font-serif text-xs uppercase tracking-[0.22em] text-charcoal mb-1.5">
          {visualArchive.sectionLabel}
        </p>
        <h2 className="font-headline font-bold uppercase text-3xl sm:text-4xl md:text-5xl tracking-[0.05em] text-ink">
          {visualArchive.headline}
        </h2>
        <p className="mt-2 font-serif italic text-sm sm:text-base text-charcoal">
          Curated frames and visual experiments published under{' '}
          <a
            href={visualArchive.handleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 text-ink not-italic font-medium"
          >
            {visualArchive.handleName}
          </a>
        </p>
      </div>

      {/* Index Filter Bar + Newsprint B&W / Original Color Toggle */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-3.5 px-2 mb-8 border-t border-b border-ink">
        {/* Category Filter Tabs */}
        <div role="tablist" aria-label="Filter visual archive" className="flex flex-wrap items-center justify-center gap-2">
          {visualArchive.categories.map((category) => {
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
                className={`px-3.5 py-1 font-serif text-xs sm:text-sm uppercase tracking-[0.14em] border transition-colors ${
                  isActive
                    ? 'border-ink bg-ink text-paper'
                    : 'border-ink/50 bg-transparent text-ink hover:border-ink'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Newsprint B&W vs Original Color Toggle Switch */}
        <div className="flex items-center gap-2.5 font-serif text-xs uppercase tracking-[0.14em]">
          <span className={isOriginalColor ? 'text-charcoal' : 'font-semibold text-ink'}>
            Newsprint B&amp;W
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={isOriginalColor}
            aria-label="Toggle between Newsprint Black and White and Original Color"
            onClick={() => setIsOriginalColor((prev) => !prev)}
            className="relative inline-flex h-5 w-10 items-center border border-ink bg-paperlight transition-colors focus:outline-none"
          >
            <span
              className={`inline-block h-3.5 w-3.5 bg-ink transition-transform duration-200 ${
                isOriginalColor ? 'translate-x-5' : 'translate-x-0.5'
              }`}
            />
          </button>
          <span className={isOriginalColor ? 'font-semibold text-ink' : 'text-charcoal'}>
            Original Color
          </span>
        </div>
      </div>

      {/* Editorial Masonry Grid */}
      <div
        className={`columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 ${
          isOriginalColor ? 'gallery-color-mode' : ''
        }`}
      >
        {filteredItems.map((item, index) => (
          <figure
            key={item.id}
            tabIndex={0}
            role="button"
            aria-label={`Open ${item.title} in lightbox`}
            onClick={() => setLightboxIndex(index)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setLightboxIndex(index);
              }
            }}
            className="break-inside-avoid border border-ink p-2 bg-paperlight/40 cursor-pointer group hover:bg-paperdark/50 transition-colors"
          >
            <div className={`overflow-hidden border border-ink/70 bg-ink/10 ${item.aspect}`}>
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover newsprint-photo group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="pt-2.5 pb-0.5 space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <div className="font-serif text-[11px] uppercase tracking-[0.14em] text-ink font-medium">
                  {item.fig} &mdash; {item.title.toUpperCase()}
                </div>
                <span className="font-serif italic text-xs text-charcoal shrink-0">{item.category}</span>
              </div>
              <p className="font-serif italic text-xs text-charcoal leading-snug">
                {item.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Vintage-Framed Lightbox Modal */}
      {isLightboxOpen && currentItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visual Archive Lightbox"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 sm:p-8"
        >
          <div className="relative w-full max-w-4xl bg-paper border-2 border-ink p-3 sm:p-5 shadow-2xl">
            {/* Top Bar */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-ink">
              <span className="font-serif text-xs sm:text-sm uppercase tracking-[0.16em] text-charcoal">
                {currentItem.fig} &middot; {currentItem.category.toUpperCase()} ({lightboxIndex + 1} /{' '}
                {filteredItems.length})
              </span>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={closeLightbox}
                className="px-2.5 py-0.5 border border-ink font-serif text-xs uppercase tracking-widest hover:bg-ink hover:text-paper transition-colors"
              >
                Close &times;
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative bg-ink/10 border border-ink overflow-hidden flex items-center justify-center max-h-[68vh]">
              <img
                src={currentItem.src}
                alt={currentItem.title}
                style={{
                  filter: isOriginalColor ? 'none' : 'grayscale(100%) contrast(1.12) sepia(12%)',
                }}
                className="max-h-[66vh] w-auto object-contain transition-all duration-300"
              />
            </div>

            {/* Caption & Prev/Next Controls */}
            <div className="mt-3.5 pt-3 border-t border-ink flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="font-headline font-bold text-lg sm:text-xl text-ink">
                  {currentItem.title}
                </h4>
                <p className="font-serif italic text-sm text-charcoal">{currentItem.caption}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={showPrevPhoto}
                  className="px-3.5 py-1.5 border border-ink font-serif text-xs uppercase tracking-widest hover:bg-ink hover:text-paper transition-colors"
                >
                  &larr; Prev
                </button>
                <button
                  type="button"
                  onClick={showNextPhoto}
                  className="px-3.5 py-1.5 border border-ink font-serif text-xs uppercase tracking-widest hover:bg-ink hover:text-paper transition-colors"
                >
                  Next &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
