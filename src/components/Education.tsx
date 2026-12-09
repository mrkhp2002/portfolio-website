import { useEffect, useRef } from 'react';
import { Award, GraduationCap } from 'lucide-react';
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
      className="py-20 md:py-28 bg-stone-warm/70 border-y border-hairline"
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
          {/* Base hairline rail + GSAP ScrollTrigger-drawn progress rail */}
          <div
            className="hidden sm:block absolute left-9 top-6 bottom-6 w-[2px] rounded-full bg-hairline overflow-hidden"
            aria-hidden="true"
          >
            <div
              ref={railRef}
              className="w-full h-full origin-top theme-gradient-bar-v"
            />
          </div>

          <div className="space-y-5">
            {educationHistory.map((item, idx) => (
              <Reveal key={item.institution} delay={idx * 0.06}>
                <div className="relative sm:pl-24">
                  {/* Crest / Badge */}
                  <div
                    className={`mb-3 sm:mb-0 flex sm:absolute sm:left-0 sm:top-6 w-14 h-14 sm:w-18 sm:h-18 rounded-2xl items-center justify-center p-1.5 border shadow-xs transition-transform duration-300 hover:scale-105 ${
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
                      <GraduationCap className="w-7 h-7 sm:w-8 sm:h-8" />
                    )}
                  </div>

                  {/* Card */}
                  <article className="tech-card rounded-2xl p-6 sm:p-7 hover:-translate-y-0.5">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-2.5">
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-[-0.02em] leading-tight">
                          {item.institution}
                        </h3>
                        <p className="text-sm font-semibold text-navy mt-1">
                          {item.credential}
                        </p>
                      </div>

                      <div className="flex flex-col sm:items-end gap-1.5">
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

                    <p className="font-mono text-[11px] text-ink-muted mb-3">
                      {item.location}
                    </p>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {item.description}
                    </p>

                    {item.links && item.links.length > 0 && (
                      <div className="mt-4 pt-3.5 border-t border-hairline/70 flex flex-wrap items-center gap-2">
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
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Awards & Competitions Row */}
        <Reveal delay={0.1} className="mt-14 max-w-4xl mx-auto">
          <div className="flex items-center gap-2.5 mb-5">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl liquid-glass-pill text-navy">
              <Award className="w-4 h-4" />
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-[-0.02em]">
              Awards &amp; Competitions
            </h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {awards.map((award, idx) => (
              <div
                key={award.title}
                data-lag={(0.04 + idx * 0.04).toFixed(2)}
                className="tech-card rounded-xl p-5 flex flex-col justify-between hover:-translate-y-0.5"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-navy font-semibold">
                    {award.period}
                  </span>
                  <h4 className="font-display text-lg font-bold text-ink tracking-[-0.01em] mt-1.5 leading-snug">
                    {award.title}
                  </h4>
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed mt-3">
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
