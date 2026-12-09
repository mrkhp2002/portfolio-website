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

        {/* Liquid glass category filter bar with sliding active pill */}
        <Reveal className="mb-8">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl liquid-glass-pill">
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
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-ink-secondary hover:text-navy'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="galleryFilterPill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl liquid-glass-btn-primary -z-0"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Smoothly animated Bento Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <AnimatePresence mode="popLayout">
            {visibleFrames.map((frame, index) => {
              const isFeaturedPair =
                activeCategory === 'All' && visibleFrames.length >= 2 && index < 2;
              const spanClass = isFeaturedPair
                ? index === 0
                  ? 'md:col-span-7 h-[280px] md:h-[380px]'
                  : 'md:col-span-5 h-[280px] md:h-[380px]'
                : 'md:col-span-4 h-[260px] md:h-[320px]';

              return (
                <motion.div
                  key={frame.id}
                  layout="position"
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.42,
                    delay: (index % 3) * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                    layout: { duration: 0.36, ease: [0.16, 1, 0.3, 1] },
                  }}
                  className={spanClass}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className="group relative w-full h-full rounded-2xl overflow-hidden bg-stone-warm border border-white/90 ring-1 ring-slate-200/80 text-left block focus:outline-none focus-visible:ring-2 focus-visible:ring-navy shadow-[0_8px_24px_-10px_rgba(15,23,42,0.1)] hover:shadow-[0_18px_38px_-12px_rgba(37,99,235,0.18)] transition-all duration-300"
                  >
                    <img
                      src={frame.src}
                      alt={frame.title}
                      loading="lazy"
                      className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                        frame.aspect === 'portrait' ? 'object-top' : 'object-center'
                      }`}
                    />

                    <span className="absolute top-3.5 left-3.5 font-mono text-[10px] uppercase tracking-[0.14em] liquid-glass-pill text-ink px-2.5 py-1 rounded-lg font-semibold">
                      {frame.category}
                    </span>

                    <span className="absolute top-3.5 right-3.5 w-8 h-8 rounded-xl liquid-glass-pill text-ink flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>

                    {/* Floating liquid glass caption bar */}
                    <div className="absolute bottom-3 inset-x-3 rounded-xl bg-white/82 backdrop-blur-md border border-white/90 px-4 py-3 shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5">
                      <p className="font-display font-bold text-sm sm:text-base text-ink tracking-tight leading-snug truncate">
                        {frame.title}
                      </p>
                      <p className="font-mono text-[10px] text-ink-secondary mt-0.5 truncate">
                        {frame.context}
                      </p>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Smooth zoom & crossfade frosted glass Lightbox */}
      <AnimatePresence>
        {activeFrame && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeFrame.title}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 w-10 h-10 rounded-xl liquid-glass-pill text-ink flex items-center justify-center hover:scale-105 transition-transform"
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
              className="hidden sm:flex absolute left-5 w-11 h-11 rounded-xl liquid-glass-pill text-ink items-center justify-center hover:scale-105 transition-transform"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={activeFrame.id}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full flex flex-col items-center"
            >
              <div className="p-2.5 rounded-2xl liquid-glass-nav">
                <img
                  src={activeFrame.src}
                  alt={activeFrame.title}
                  className="max-h-[72vh] w-auto rounded-xl object-contain"
                />
              </div>
              <div className="mt-4 px-5 py-2.5 rounded-xl liquid-glass-pill text-center">
                <p className="font-display font-bold text-base sm:text-lg text-ink">
                  {activeFrame.title}
                </p>
                <p className="font-mono text-[11px] text-ink-secondary mt-0.5">
                  {activeFrame.context} · {activeIndex + 1} /{' '}
                  {visibleFrames.length}
                </p>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % visibleFrames.length);
              }}
              aria-label="Next photograph"
              className="hidden sm:flex absolute right-5 w-11 h-11 rounded-xl liquid-glass-pill text-ink items-center justify-center hover:scale-105 transition-transform"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
