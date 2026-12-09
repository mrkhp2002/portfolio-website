import { useState, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { visualFrames } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function VisualWork() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(visualFrames.map((f) => f.category)))],
    []
  );

  const visibleFrames = useMemo(
    () =>
      activeCategory === 'All'
        ? visualFrames
        : visualFrames.filter((f) => f.category === activeCategory),
    [activeCategory]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleFrames.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleFrames.length) % visibleFrames.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, visibleFrames.length]);

  const activeFrame =
    activeIndex !== null ? visibleFrames[activeIndex] ?? null : null;

  return (
    <section id="gallery" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="06"
            eyebrow="Through the Lens"
            title="Visual storytelling &"
            italicWord="event archives."
            subtitle="Selected frames from creative photography, Sasnaka Sansada Foundation, and university media productions."
          />
        </Reveal>

        {/* Segmented category filter bar */}
        <Reveal className="mb-8">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-stone-warm border border-hairline">
            {categories.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setActiveIndex(null);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-surface text-ink shadow-2xs border border-hairline/80'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Scalable Bento Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {visibleFrames.map((frame, index) => {
            const isFeaturedPair =
              activeCategory === 'All' && visibleFrames.length >= 2 && index < 2;
            const spanClass = isFeaturedPair
              ? index === 0
                ? 'md:col-span-7 h-[280px] md:h-[380px]'
                : 'md:col-span-5 h-[280px] md:h-[380px]'
              : 'md:col-span-4 h-[260px] md:h-[320px]';

            return (
              <Reveal key={frame.id} delay={(index % 3) * 0.05} className={spanClass}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group relative w-full h-full rounded-2xl overflow-hidden bg-slate-deep border border-hairline text-left block focus:outline-none focus-visible:ring-2 focus-visible:ring-navy shadow-xs hover:shadow-xl transition-all duration-300"
                >
                  <img
                    src={frame.src}
                    alt={frame.title}
                    loading="lazy"
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      frame.aspect === 'portrait' ? 'object-top' : 'object-center'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-deep/85 via-slate-deep/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                  <span className="absolute top-3.5 left-3.5 font-mono text-[10px] uppercase tracking-[0.14em] bg-white/92 backdrop-blur-md text-ink px-2.5 py-1 rounded-md font-medium">
                    {frame.category}
                  </span>

                  <span className="absolute top-3.5 right-3.5 w-8 h-8 rounded-lg bg-white/92 backdrop-blur-md text-ink flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>

                  <div className="absolute bottom-0 inset-x-0 p-5">
                    <p className="font-display font-bold text-lg sm:text-xl text-white tracking-tight leading-snug">
                      {frame.title}
                    </p>
                    <p className="font-mono text-[11px] text-slate-300 mt-1">
                      {frame.context}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeFrame && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-slate-deep/94 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeFrame.title}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(
                  (activeIndex - 1 + visibleFrames.length) % visibleFrames.length
                );
              }}
              aria-label="Previous photograph"
              className="hidden sm:flex absolute left-5 w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 text-white items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full flex flex-col items-center"
            >
              <img
                src={activeFrame.src}
                alt={activeFrame.title}
                className="max-h-[75vh] w-auto rounded-xl shadow-2xl object-contain"
              />
              <div className="mt-5 text-center">
                <p className="font-display font-bold text-xl sm:text-2xl text-white">
                  {activeFrame.title}
                </p>
                <p className="font-mono text-xs text-slate-400 mt-1">
                  {activeFrame.context} · {activeIndex + 1} /{' '}
                  {visibleFrames.length}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % visibleFrames.length);
              }}
              aria-label="Next photograph"
              className="hidden sm:flex absolute right-5 w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 text-white items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
