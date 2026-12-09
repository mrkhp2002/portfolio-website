import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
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

interface ExperienceSlideshowProps {
  slides: ExperienceSlide[];
  category: string;
  intervalMs: number;
  activeDotColor: string;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '14%' : '-14%',
    opacity: 0,
    scale: 1.03,
  }),
  center: {
    x: '0%',
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-14%' : '14%',
    opacity: 0,
    scale: 0.99,
  }),
};

function ExperienceSlideshow({
  slides,
  category,
  intervalMs,
  activeDotColor,
}: ExperienceSlideshowProps) {
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length <= 1 || paused) return;
    const timer = window.setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % slides.length, 1]);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [slides.length, paused, intervalMs]);

  const goTo = (nextIndex: number, nextDirection: number) => {
    setSlide([nextIndex, nextDirection]);
  };

  const step = (delta: number) => {
    setSlide(([prev]) => [
      (prev + delta + slides.length) % slides.length,
      delta,
    ]);
  };

  const active = slides[index] ?? slides[0];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="lg:col-span-5 relative overflow-hidden bg-stone-warm min-h-[280px] sm:min-h-[320px] lg:min-h-full select-none"
    >
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.img
          key={active.src}
          src={active.src}
          alt={active.alt}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
            opacity: { duration: 0.45, ease: 'easeOut' },
            scale: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
          }}
          className={`absolute inset-0 w-full h-full object-cover ${
            active.positionClass ?? 'object-center'
          }`}
        />
      </AnimatePresence>

      {/* Subtle ambient depth vignette for crisp glass control legibility */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-slate-900/10"
        aria-hidden="true"
      />

      {/* Top category glass pill */}
      <span className="absolute top-3.5 left-3.5 z-10 font-mono text-[10px] uppercase tracking-[0.13em] liquid-glass-pill text-ink px-3 py-1 rounded-lg font-semibold max-w-[calc(100%-5rem)] truncate">
        {category}
      </span>

      {/* Top-right slide counter */}
      {slides.length > 1 && (
        <span className="absolute top-3.5 right-3.5 z-10 font-mono text-[10px] liquid-glass-pill text-ink px-2.5 py-1 rounded-lg font-semibold tabular-nums">
          0{index + 1} / 0{slides.length}
        </span>
      )}

      {/* Prev / Next Liquid Glass arrows */}
      {slides.length > 1 && (
        <>
          <LiquidGlassButton
            variant="icon"
            size="icon"
            onClick={() => step(-1)}
            aria-label="Previous photo"
            className="!absolute left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 opacity-90 lg:opacity-0 lg:group-hover:opacity-100 focus:opacity-100"
          >
            <ChevronLeft className="w-4 h-4" />
          </LiquidGlassButton>
          <LiquidGlassButton
            variant="icon"
            size="icon"
            onClick={() => step(1)}
            aria-label="Next photo"
            className="!absolute right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 opacity-90 lg:opacity-0 lg:group-hover:opacity-100 focus:opacity-100"
          >
            <ChevronRight className="w-4 h-4" />
          </LiquidGlassButton>
        </>
      )}

      {/* Bottom floating liquid-glass caption & brand-accent dot indicators */}
      <div className="absolute bottom-3 inset-x-3 z-10 flex items-center justify-between gap-3 rounded-xl bg-white/85 backdrop-blur-md border border-white/90 px-3.5 py-2 shadow-xs">
        <p className="font-mono text-[10px] text-ink font-medium truncate">
          {active.caption}
        </p>

        {slides.length > 1 && (
          <div
            className="flex items-center gap-1.5 shrink-0"
            role="tablist"
            aria-label="Slide indicators"
          >
            {slides.map((slide, sIdx) => {
              const isCurrent = sIdx === index;
              return (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`View photo ${sIdx + 1}: ${slide.caption}`}
                  onClick={() => goTo(sIdx, sIdx > index ? 1 : -1)}
                  style={isCurrent ? { backgroundColor: activeDotColor } : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isCurrent ? 'w-5' : 'w-1.5 bg-ink/25 hover:bg-ink/50'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="02"
            eyebrow="Leadership & Experience"
            title="Executive governance &"
            italicWord="team delivery."
            subtitle="Leading cross-functional student branches, membership strategy boards, and national volunteer media operations."
          />
        </Reveal>

        <div className="space-y-7">
          {experiences.map((exp, idx) => {
            const accent = brandThemes[exp.id] ?? defaultAccent;
            return (
              <div key={exp.id} data-lag="0.06">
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
                      {/* Smooth sliding leadership gallery */}
                      <ExperienceSlideshow
                        slides={exp.images}
                        category={exp.category}
                        intervalMs={4500 + idx * 700}
                        activeDotColor={accent.dotColor}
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
