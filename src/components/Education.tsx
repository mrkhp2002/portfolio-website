import { useEffect, useRef } from 'react';
import { Award, GraduationCap, MapPin } from 'lucide-react';
import { awards, educationHistory } from '../data/portfolio';
import { gsap } from '../lib/smoothScroll';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { LiquidGlassButton } from '@/components/lightswind/liquid-glass-button';
import { FacebookBrandIcon, LinkedInBrandIcon } from './BrandIcons';

interface SchoolAccent {
  topBarStyle: string;
  tintStyle: string;
  credentialColor: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  crestBorder: string;
  dotColor: string;
}

const schoolThemes: Record<string, SchoolAccent> = {
  // SUSL — Heritage Maroon Crimson
  'Sabaragamuwa University of Sri Lanka': {
    topBarStyle: 'linear-gradient(90deg, #9F1D22 0%, #C84B50 100%)',
    tintStyle:
      'radial-gradient(circle at 100% 0%, rgba(159, 29, 34, 0.055), transparent 55%)',
    credentialColor: '#8F191E',
    badgeBg: 'rgba(159, 29, 34, 0.07)',
    badgeBorder: 'rgba(159, 29, 34, 0.2)',
    badgeText: '#8F191E',
    crestBorder: 'rgba(159, 29, 34, 0.24)',
    dotColor: '#9F1D22',
  },
  // Kegalu Vidyalaya — Royal Indigo Navy + Heritage Gold
  'Kegalu Vidyalaya': {
    topBarStyle: 'linear-gradient(90deg, #2B1E7A 0%, #5B48B8 68%, #C99D28 100%)',
    tintStyle:
      'radial-gradient(circle at 100% 0%, rgba(43, 30, 122, 0.055), transparent 55%)',
    credentialColor: '#2B1E7A',
    badgeBg: 'rgba(43, 30, 122, 0.07)',
    badgeBorder: 'rgba(43, 30, 122, 0.2)',
    badgeText: '#2B1E7A',
    crestBorder: 'rgba(43, 30, 122, 0.24)',
    dotColor: '#3B2D96',
  },
  // Royal College Ruwanwella — Forest Emerald Green + Heritage Gold
  'Royal College Ruwanwella': {
    topBarStyle: 'linear-gradient(90deg, #2D8A34 0%, #53B347 66%, #D9B81E 100%)',
    tintStyle:
      'radial-gradient(circle at 100% 0%, rgba(45, 138, 52, 0.06), transparent 55%)',
    credentialColor: '#236E29',
    badgeBg: 'rgba(45, 138, 52, 0.075)',
    badgeBorder: 'rgba(45, 138, 52, 0.22)',
    badgeText: '#236E29',
    crestBorder: 'rgba(45, 138, 52, 0.26)',
    dotColor: '#2D8A34',
  },
  // N.M. Perera Central College — Deep Royal Purple + Terracotta Crimson
  'N.M. Perera Central College': {
    topBarStyle: 'linear-gradient(90deg, #472B7A 0%, #6E4A9E 66%, #B84A39 100%)',
    tintStyle:
      'radial-gradient(circle at 100% 0%, rgba(71, 43, 122, 0.055), transparent 55%)',
    credentialColor: '#472B7A',
    badgeBg: 'rgba(71, 43, 122, 0.07)',
    badgeBorder: 'rgba(71, 43, 122, 0.2)',
    badgeText: '#472B7A',
    crestBorder: 'rgba(71, 43, 122, 0.24)',
    dotColor: '#5B3B96',
  },
};

const defaultSchoolAccent: SchoolAccent = {
  topBarStyle: 'linear-gradient(90deg, #18181B 0%, #52525B 100%)',
  tintStyle:
    'radial-gradient(circle at 100% 0%, rgba(24, 24, 27, 0.04), transparent 55%)',
  credentialColor: '#18181B',
  badgeBg: 'rgba(24, 24, 27, 0.06)',
  badgeBorder: 'rgba(24, 24, 27, 0.16)',
  badgeText: '#18181B',
  crestBorder: 'rgba(228, 228, 231, 1)',
  dotColor: '#71717A',
};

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
            scrub: 0.6,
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
        <div data-lag="0.06">
          <Reveal>
            <SectionHeader
              index="05"
              eyebrow="Academic Foundation & Honors"
              title="Education &"
              italicWord="recognition."
              subtitle="Honors studies in Computing & Information Systems alongside national competitions and volunteer recognition."
            />
          </Reveal>
        </div>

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
            {educationHistory.map((item, idx) => {
              const accent =
                schoolThemes[item.institution] ?? defaultSchoolAccent;
              return (
                <div
                  key={item.institution}
                  data-lag={(0.1 + idx * 0.03).toFixed(2)}
                >
                  <Reveal delay={idx * 0.06}>
                    <div className="relative sm:pl-24">
                      {/* Desktop timeline crest node (hidden on mobile where crest sits top-right inside card) */}
                      <div
                        style={
                          item.logo
                            ? { borderColor: accent.crestBorder }
                            : undefined
                        }
                        className={`hidden sm:flex sm:absolute sm:left-0 sm:top-6 w-18 h-18 rounded-2xl items-center justify-center p-1.5 border shadow-xs transition-transform duration-300 hover:scale-105 ${
                          item.logo
                            ? 'bg-surface'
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

                      {/* Education Card with subtle school-crest accent bar & corner mist */}
                      <article className="relative tech-card rounded-2xl overflow-hidden hover:-translate-y-0.5">
                        {/* Subtle 3px school-crest top gradient bar */}
                        <div
                          aria-hidden="true"
                          style={{ background: accent.topBarStyle }}
                          className="absolute inset-x-0 top-0 z-10 h-[3px] opacity-80"
                        />

                        <div
                          style={{ backgroundImage: accent.tintStyle }}
                          className="p-5 sm:p-7"
                        >
                          {/* Top row: Mobile puts crest badge in top-right corner; Desktop puts period & highlight top-right */}
                          <div className="flex items-start justify-between gap-3.5 sm:gap-4 mb-2.5">
                            <div className="min-w-0 flex-1">
                              {/* Mobile chronological period chip */}
                              <div className="sm:hidden inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-1.5">
                                <span
                                  style={
                                    item.current
                                      ? undefined
                                      : { backgroundColor: accent.dotColor }
                                  }
                                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                    item.current
                                      ? 'bg-emerald-live'
                                      : 'opacity-70'
                                  }`}
                                />
                                <span>{item.period}</span>
                              </div>

                              <h3 className="font-display text-[19px] sm:text-2xl font-bold text-ink tracking-[-0.02em] leading-snug sm:leading-tight">
                                {item.institution}
                              </h3>
                              <p
                                style={{ color: accent.credentialColor }}
                                className="text-[13.5px] sm:text-sm font-semibold mt-1 leading-snug"
                              >
                                {item.credential}
                              </p>
                            </div>

                            {/* Mobile top-right corner crest badge */}
                            <div
                              style={
                                item.logo
                                  ? { borderColor: accent.crestBorder }
                                  : undefined
                              }
                              className={`sm:hidden shrink-0 w-12 h-12 rounded-xl flex items-center justify-center p-1.5 border shadow-[0_4px_14px_-4px_rgba(24,24,27,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] ${
                                item.logo
                                  ? 'bg-white'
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
                                <span
                                  style={{
                                    backgroundColor: accent.badgeBg,
                                    borderColor: accent.badgeBorder,
                                    color: accent.badgeText,
                                  }}
                                  className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-md font-semibold border"
                                >
                                  {item.highlight}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Mobile highlight pill */}
                          {item.highlight && (
                            <div className="sm:hidden mb-3">
                              <span
                                style={{
                                  backgroundColor: accent.badgeBg,
                                  borderColor: accent.badgeBorder,
                                  color: accent.badgeText,
                                }}
                                className="inline-flex items-center font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-lg font-semibold border"
                              >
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
                        </div>
                      </article>
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>

        {/* Awards & Competitions Row */}
        <div className="mt-12 sm:mt-14 max-w-4xl mx-auto">
          <div data-lag="0.08">
            <Reveal delay={0.08}>
              <div className="flex items-center gap-2.5 mb-4 sm:mb-5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl liquid-glass-pill text-navy">
                  <Award className="w-4 h-4" />
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-[-0.02em]">
                  Awards &amp; Competitions
                </h3>
              </div>
            </Reveal>
          </div>
          <div className="grid sm:grid-cols-3 gap-3.5 sm:gap-4">
            {awards.map((award, idx) => (
              <div
                key={award.title}
                data-lag={(0.1 + idx * 0.06).toFixed(2)}
              >
                <Reveal delay={0.06 + idx * 0.05} className="h-full">
                  <div className="tech-card rounded-xl p-4 sm:p-5 h-full flex flex-col justify-between hover:-translate-y-0.5">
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
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
