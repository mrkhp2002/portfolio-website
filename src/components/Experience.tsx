import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { experiences, type ExperienceSlide } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { LiquidGlassButton } from '@/components/lightswind/liquid-glass-button';
import { LinkedInBrandIcon } from './BrandIcons';

interface BrandAccent {
  topBarStyle: string;
  tintStyle: string;
  labelColor: string;
  periodBg: string;
  periodText: string;
  borderColor: string;
  dotColor: string;
  hoverRing: string;
}

const brandThemes: Record<string, BrandAccent> = {
  // Official IEEE Blue (#00629B) + expanded cyan (#00B5E2)
  'ieee-susl': {
    topBarStyle: 'linear-gradient(90deg, #00629B 0%, #00B5E2 100%)',
    tintStyle:
      'radial-gradient(circle at 100% 0%, rgba(0, 98, 155, 0.06), transparent 55%)',
    labelColor: '#00629B',
    periodBg: 'rgba(0, 98, 155, 0.08)',
    periodText: '#00629B',
    borderColor: 'rgba(0, 98, 155, 0.45)',
    dotColor: '#00629B',
    hoverRing: 'hover:ring-[#00629B]/35',
  },
  // Official Rotaract Cranberry (#D41367)
  'rotaract-susl': {
    topBarStyle: 'linear-gradient(90deg, #D41367 0%, #E85492 100%)',
    tintStyle:
      'radial-gradient(circle at 100% 0%, rgba(212, 19, 103, 0.055), transparent 55%)',
    labelColor: '#C0105D',
    periodBg: 'rgba(212, 19, 103, 0.08)',
    periodText: '#B80F58',
    borderColor: 'rgba(212, 19, 103, 0.42)',
    dotColor: '#D41367',
    hoverRing: 'hover:ring-[#D41367]/35',
  },
  // Official Sasnaka Sansada Royal Blue + Sky Blue
  'sasnaka-sansada': {
    topBarStyle: 'linear-gradient(90deg, #1B5AA6 0%, #38BDF8 100%)',
    tintStyle:
      'radial-gradient(circle at 100% 0%, rgba(56, 189, 248, 0.08), transparent 55%)',
    labelColor: '#1B5AA6',
    periodBg: 'rgba(27, 90, 166, 0.08)',
    periodText: '#1B5AA6',
    borderColor: 'rgba(27, 90, 166, 0.42)',
    dotColor: '#1B5AA6',
    hoverRing: 'hover:ring-[#1B5AA6]/35',
  },
};

const defaultAccent: BrandAccent = brandThemes['ieee-susl'];

const SLIDE_DURATION_MS = 440;

interface ExperienceSlideshowProps {
  slides: ExperienceSlide[];
  intervalMs: number;
}

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  lastX: number;
  lastTime: number;
  velocityX: number;
  locked: 'none' | 'horizontal' | 'vertical';
}

function ExperienceSlideshow({ slides, intervalMs }: ExperienceSlideshowProps) {
  const total = slides.length;
  const [index, setIndex] = useState(0);
  const [dragPx, setDragPx] = useState(0);
  const [targetStep, setTargetStep] = useState<-1 | 0 | 1>(0);
  const [animating, setAnimating] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [autoResetKey, setAutoResetKey] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const commitTimerRef = useRef<number | null>(null);
  const pendingStepRef = useRef<-1 | 0 | 1>(0);

  const flushPendingCommit = useCallback(() => {
    if (commitTimerRef.current !== null) {
      window.clearTimeout(commitTimerRef.current);
      commitTimerRef.current = null;
    }
    const pending = pendingStepRef.current;
    if (pending !== 0) {
      pendingStepRef.current = 0;
      setAnimating(false);
      setTargetStep(0);
      setIndex((prev) => (prev + pending + total) % total);
    }
  }, [total]);

  const commitSlide = useCallback(
    (delta: -1 | 1) => {
      if (total <= 1) return;
      flushPendingCommit();
      pendingStepRef.current = delta;
      setDragPx(0);
      setAnimating(true);
      setTargetStep(delta);

      commitTimerRef.current = window.setTimeout(() => {
        commitTimerRef.current = null;
        pendingStepRef.current = 0;
        setAnimating(false);
        setTargetStep(0);
        setIndex((prev) => (prev + delta + total) % total);
      }, SLIDE_DURATION_MS);
    },
    [flushPendingCommit, total]
  );

  // Seamless infinite auto-slide (pauses on hover, drag, or reduced motion)
  useEffect(() => {
    if (total <= 1 || hovered || isDragging) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      commitSlide(1);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [total, hovered, isDragging, intervalMs, autoResetKey, commitSlide]);

  useEffect(() => {
    return () => {
      if (commitTimerRef.current !== null) {
        window.clearTimeout(commitTimerRef.current);
      }
    };
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (total <= 1) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    flushPendingCommit();

    const now = performance.now();
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: now,
      velocityX: 0,
      locked: 'none',
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (drag.locked === 'none') {
      if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) {
        drag.locked = 'vertical';
        return;
      }
      if (Math.abs(dx) > 6 && Math.abs(dx) >= Math.abs(dy)) {
        drag.locked = 'horizontal';
        setIsDragging(true);
        setAnimating(false);
        setTargetStep(0);
        try {
          containerRef.current?.setPointerCapture(e.pointerId);
        } catch {
          // Ignore capture errors on synthetic events
        }
      } else {
        return;
      }
    }

    if (drag.locked !== 'horizontal') return;

    const now = performance.now();
    const dt = Math.max(1, now - drag.lastTime);
    drag.velocityX = (e.clientX - drag.lastX) / dt;
    drag.lastX = e.clientX;
    drag.lastTime = now;

    const width = containerRef.current?.clientWidth || 360;
    const clampedDx = Math.max(-width * 0.98, Math.min(width * 0.98, dx));
    setDragPx(clampedDx);
  };

  const finishDrag = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const wasHorizontal = drag.locked === 'horizontal';
    const dx = e.clientX - drag.startX;
    const vx = drag.velocityX;
    dragRef.current = null;
    setIsDragging(false);

    if (!wasHorizontal) return;

    try {
      if (containerRef.current?.hasPointerCapture(e.pointerId)) {
        containerRef.current.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }

    const width = containerRef.current?.clientWidth || 360;
    const threshold = Math.min(64, width * 0.16);

    setAutoResetKey((k) => k + 1);

    if (dx < -threshold || vx < -0.35) {
      commitSlide(1);
    } else if (dx > threshold || vx > 0.35) {
      commitSlide(-1);
    } else {
      // Elastic snap back to current photo
      setAnimating(true);
      setTargetStep(0);
      setDragPx(0);
      commitTimerRef.current = window.setTimeout(() => {
        commitTimerRef.current = null;
        setAnimating(false);
      }, 340);
    }
  };

  const prevSlide = slides[(index - 1 + total) % total];
  const currSlide = slides[index] ?? slides[0];
  const nextSlide = slides[(index + 1) % total];
  const displayCaption =
    slides[(index + targetStep + total) % total]?.caption ?? currSlide.caption;

  // Base resting offset is -100% (center slot of [prev, curr, next])
  const trackTransform =
    targetStep === 1
      ? 'translate3d(-200%, 0, 0)'
      : targetStep === -1
        ? 'translate3d(0%, 0, 0)'
        : `translate3d(calc(-100% + ${dragPx}px), 0, 0)`;

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Organization photo gallery — drag or swipe left and right"
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          setAutoResetKey((k) => k + 1);
          commitSlide(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setAutoResetKey((k) => k + 1);
          commitSlide(-1);
        }
      }}
      className={`lg:col-span-5 relative overflow-hidden bg-stone-warm min-h-[280px] sm:min-h-[320px] lg:min-h-full select-none touch-pan-y focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-navy/40 ${
        total > 1 ? 'cursor-grab active:cursor-grabbing' : ''
      }`}
    >
      {/* Seamless 3-slot infinite horizontal slide track */}
      <div
        style={{
          transform: trackTransform,
          transition: animating
            ? `transform ${SLIDE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
            : 'none',
        }}
        className="absolute inset-0 flex h-full w-full will-change-transform"
      >
        {[
          { slot: 'prev', slide: prevSlide },
          { slot: 'curr', slide: currSlide },
          { slot: 'next', slide: nextSlide },
        ].map(({ slot, slide }) => (
          <div key={slot} className="relative h-full w-full shrink-0">
            <img
              src={slide.src}
              alt={slide.alt}
              draggable={false}
              className={`h-full w-full object-cover pointer-events-none ${
                slide.positionClass ?? 'object-center'
              }`}
            />
          </div>
        ))}
      </div>

      {/* Subtle bottom vignette for clean photo title contrast */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/38 via-slate-950/10 to-transparent"
        aria-hidden="true"
      />

      {/* Minimal floating Liquid Glass photo title only */}
      <div className="pointer-events-none absolute bottom-3 inset-x-3 z-10 flex items-center">
        <div className="max-w-full rounded-xl bg-white/84 backdrop-blur-md border border-white/90 px-3.5 py-2 shadow-xs">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={displayCaption}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="font-mono text-[10px] text-ink font-medium truncate"
            >
              {displayCaption}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div data-lag="0.06">
          <Reveal>
            <SectionHeader
              index="02"
              eyebrow="Leadership & Experience"
              title="Executive governance &"
              italicWord="team delivery."
              subtitle="Leading cross-functional student branches, membership strategy boards, and national volunteer media operations."
            />
          </Reveal>
        </div>

        <div className="space-y-7">
          {experiences.map((exp, idx) => {
            const accent = brandThemes[exp.id] ?? defaultAccent;
            return (
              <div key={exp.id} data-lag={(0.12 + idx * 0.04).toFixed(2)}>
                <Reveal delay={idx * 0.05}>
                  <article
                    className={`group relative tech-card rounded-2xl overflow-hidden transition-all duration-300 ${accent.hoverRing}`}
                  >
                    {/* Subtle 2.5px official organization brand accent bar */}
                    <div
                      aria-hidden="true"
                      style={{ background: accent.topBarStyle }}
                      className="absolute inset-x-0 top-0 z-20 h-[3px] opacity-85"
                    />

                    <div className="grid lg:grid-cols-12">
                      {/* Smooth infinite touch/drag leadership gallery */}
                      <ExperienceSlideshow
                        slides={exp.images}
                        intervalMs={4500 + idx * 700}
                      />

                      {/* Content column with whisper-soft brand corner tint */}
                      <div
                        style={{ backgroundImage: accent.tintStyle }}
                        className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-hairline">
                            <div className="min-w-0">
                              <span
                                style={{ color: accent.labelColor }}
                                className="font-mono text-[11px] font-semibold"
                              >
                                0{idx + 1} // ROLE
                              </span>
                              <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-[-0.02em] mt-1">
                                {exp.organization}
                              </h3>
                            </div>
                            {exp.orgLink && (
                              <LiquidGlassButton
                                variant="icon"
                                size="icon"
                                href={exp.orgLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${exp.organization} on LinkedIn`}
                                title={exp.orgLinkLabel ?? 'View on LinkedIn'}
                                className="shrink-0 mt-1 hover:ring-[#0A66C2]/45"
                              >
                                <LinkedInBrandIcon className="w-[17px] h-[17px]" />
                              </LiquidGlassButton>
                            )}
                          </div>

                          <div className="space-y-5">
                            {exp.roles.map((role) => (
                              <div
                                key={role.title}
                                style={{ borderLeftColor: accent.borderColor }}
                                className="relative pl-4 border-l-2 transition-colors"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                  <h4 className="text-base font-semibold text-ink">
                                    {role.title}
                                  </h4>
                                  <span
                                    style={{
                                      backgroundColor: accent.periodBg,
                                      color: accent.periodText,
                                    }}
                                    className="font-mono text-[11px] px-2.5 py-0.5 rounded-md font-semibold"
                                  >
                                    {role.period}
                                  </span>
                                </div>
                                <p className="text-sm text-ink-secondary leading-relaxed mb-3">
                                  {role.description}
                                </p>
                                <ul className="space-y-2">
                                  {role.highlights.map((item) => (
                                    <li
                                      key={item}
                                      className="flex items-start gap-2.5 text-sm text-ink-secondary"
                                    >
                                      <span
                                        style={{
                                          backgroundColor: accent.dotColor,
                                        }}
                                        className="mt-2 h-1.5 w-1.5 rounded-full opacity-75 shrink-0"
                                        aria-hidden="true"
                                      />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
