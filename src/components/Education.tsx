import { useEffect, useRef } from 'react';
import { Award, GraduationCap, MapPin } from 'lucide-react';
import { awards, educationHistory } from '../data/portfolio';
import { gsap } from '../lib/smoothScroll';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { LiquidGlassButton } from '@/components/lightswind/liquid-glass-button';
import { FacebookBrandIcon, LinkedInBrandIcon } from './BrandIcons';

export function Education() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timelineEl = timelineRef.current;
    const railEl = railRef.current;
    if (!timelineEl || !railEl) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(railEl, { scaleY: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        railEl,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineEl,
            start: 'top 76%',
            end: 'bottom 58%',
            scrub: 0.4,
          },
        }
      );
    }, timelineEl);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      className="py-16 sm:py-20 md:py-28 bg-stone-warm/70 border-y border-hairline"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="Academic Foundation & Honors"
            title="Education &"
            italicWord="recognition."
            subtitle="Honors studies in Computing & Information Systems alongside national competitions and volunteer recognition."
          />
        </Reveal>

        <div ref={timelineRef} className="max-w-4xl mx-auto relative">
          {/* Desktop vertical timeline rail (GSAP ScrollTrigger-drawn) */}
          <div
            className="hidden sm:block absolute left-9 top-6 bottom-6 w-[2px] rounded-full bg-hairline overflow-hidden"
            aria-hidden="true"
          >
            <div
              ref={railRef}
              className="w-full h-full origin-top theme-gradient-bar-v"
            />
          </div>

          <div className="space-y-4 sm:space-y-5">
            {educationHistory.map((item, idx) => (
              <Reveal key={item.institution} delay={idx * 0.06}>
                <div className="relative sm:pl-24">
                  {/* Desktop timeline crest node (hidden on mobile where crest sits top-right inside card) */}
                  <div
                    className={`hidden sm:flex sm:absolute sm:left-0 sm:top-6 w-18 h-18 rounded-2xl items-center justify-center p-1.5 border shadow-xs transition-transform duration-300 hover:scale-105 ${
                      item.logo
                        ? 'bg-surface border-hairline'
                        : 'bg-slate-deep text-white border-slate-deep'
                    }`}
                  >
                    {item.logo ? (
                      <img
                        src={item.logo}
                        alt={`${item.institution} crest`}
                        loading="lazy"
                        className="w-full h-full object-contain rounded-lg"
                      />
                    ) : (
                      <GraduationCap className="w-8 h-8" />
                    )}
                  </div>

                  {/* Education Card */}
                  <article className="relative tech-card rounded-2xl p-5 sm:p-7 hover:-translate-y-0.5">
                    {/* Top row: Mobile puts crest badge in top-right corner; Desktop puts period & highlight top-right */}
                    <div className="flex items-start justify-between gap-3.5 sm:gap-4 mb-2.5">
                      <div className="min-w-0 flex-1">
                        {/* Mobile chronological period chip */}
                        <div className="sm:hidden inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-1.5">
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                              item.current ? 'bg-emerald-live' : 'bg-zinc-300'
                            }`}
                          />
                          <span>{item.period}</span>
                        </div>

                        <h3 className="font-display text-[19px] sm:text-2xl font-bold text-ink tracking-[-0.02em] leading-snug sm:leading-tight">
                          {item.institution}
                        </h3>
                        <p className="text-[13.5px] sm:text-sm font-semibold text-navy mt-1 leading-snug">
                          {item.credential}
                        </p>
                      </div>

                      {/* Mobile top-right corner crest badge */}
                      <div
                        className={`sm:hidden shrink-0 w-12 h-12 rounded-xl flex items-center justify-center p-1.5 border shadow-[0_4px_14px_-4px_rgba(24,24,27,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] ${
                          item.logo
                            ? 'bg-white border-hairline/90'
                            : 'bg-slate-deep text-white border-slate-deep'
                        }`}
                      >
                        {item.logo ? (
                          <img
                            src={item.logo}
                            alt={`${item.institution} crest`}
                            loading="lazy"
                            className="w-full h-full object-contain rounded-md"
                          />
                        ) : (
                          <GraduationCap className="w-6 h-6" />
                        )}
                      </div>

                      {/* Desktop right-aligned period + highlight */}
                      <div className="hidden sm:flex flex-col items-end gap-1.5 shrink-0">
                        <span className="font-mono text-xs text-ink-muted">
                          {item.period}
                        </span>
                        {item.highlight && (
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-md font-semibold bg-amber-soft border border-navy/15 text-navy">
                            {item.highlight}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Mobile highlight pill */}
                    {item.highlight && (
                      <div className="sm:hidden mb-3">
                        <span className="inline-flex items-center font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-lg font-semibold bg-amber-soft border border-navy/12 text-navy">
                          {item.highlight}
                        </span>
                      </div>
                    )}

                    {/* Desktop location */}
                    <p className="hidden sm:block font-mono text-[11px] text-ink-muted mb-3">
                      {item.location}
                    </p>

                    <p className="text-[13.5px] sm:text-sm text-ink-secondary leading-relaxed">
                      {item.description}
                    </p>

                    {/* Footer: On mobile pairs location (left) with brand link icon (right); on desktop shows link icons */}
                    <div
                      className={`mt-4 pt-3.5 border-t border-hairline/70 items-center justify-between gap-3 ${
                        item.links && item.links.length > 0
                          ? 'flex'
                          : 'flex sm:hidden'
                      }`}
                    >
                      <p className="sm:hidden inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted min-w-0">
                        <MapPin className="w-3.5 h-3.5 text-ink-muted/80 shrink-0" />
                        <span className="truncate">{item.location}</span>
                      </p>

                      {item.links && item.links.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {item.links.map((link) => {
                            const Icon =
                              link.kind === 'linkedin'
                                ? LinkedInBrandIcon
                                : FacebookBrandIcon;
                            const hoverRing =
                              link.kind === 'linkedin'
                                ? 'hover:ring-[#0A66C2]/45'
                                : 'hover:ring-[#1877F2]/45';
                            return (
                              <LiquidGlassButton
                                key={link.href}
                                variant="icon"
                                size="icon"
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${item.institution} on ${link.label}`}
                                title={`${item.institution} on ${link.label}`}
                                className={hoverRing}
                              >
                                <Icon className="w-[17px] h-[17px]" />
                              </LiquidGlassButton>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Awards & Competitions Row */}
        <Reveal delay={0.1} className="mt-12 sm:mt-14 max-w-4xl mx-auto">
          <div className="flex items-center gap-2.5 mb-4 sm:mb-5">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl liquid-glass-pill text-navy">
              <Award className="w-4 h-4" />
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-[-0.02em]">
              Awards &amp; Competitions
            </h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-3.5 sm:gap-4">
            {awards.map((award, idx) => (
              <div
                key={award.title}
                data-lag={(0.04 + idx * 0.04).toFixed(2)}
                className="tech-card rounded-xl p-4 sm:p-5 flex flex-col justify-between hover:-translate-y-0.5"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-navy font-semibold">
                    {award.period}
                  </span>
                  <h4 className="font-display text-base sm:text-lg font-bold text-ink tracking-[-0.01em] mt-1 leading-snug">
                    {award.title}
                  </h4>
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed mt-2.5 sm:mt-3">
                  {award.issuer}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
