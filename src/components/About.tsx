import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { profile, impactMetrics } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const FACEBOOK_SOCIAL = profile.socials.find((s) => s.kind === 'facebook');
const FACEBOOK_URL =
  FACEBOOK_SOCIAL?.href ?? 'https://www.facebook.com/mr.khp.fb?mibextid=ZbWKwL';
const FACEBOOK_HANDLE = FACEBOOK_SOCIAL?.handle ?? 'mr.khp.fb';

export function About() {
  const [flipped, setFlipped] = useState(false);

  const toggleFlip = () => {
    setFlipped((prev) => !prev);
  };

  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-stone-warm/70 border-y border-hairline"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div data-lag="0.06">
          <Reveal>
            <SectionHeader
              index="01"
              eyebrow="About"
              title="Technical fluency paired with"
              italicWord="structured execution."
              subtitle="Translating complex business requirements into accountable plans across engineering teams and student organizations."
            />
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div data-speed="0.95" className="lg:col-span-5">
            <Reveal>
              <div
                role="button"
                tabIndex={0}
                aria-pressed={flipped}
                aria-label={
                  flipped
                    ? `Follow me on Facebook ${FACEBOOK_HANDLE} — tap to flip back`
                    : 'Kanchana Piyasekara speaking at a student and community event'
                }
                onClick={toggleFlip}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleFlip();
                  }
                }}
                style={{ perspective: '1200px' }}
                className="relative cursor-pointer select-none rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-navy/40 focus-visible:ring-offset-4"
              >
                <motion.div
                  animate={{ rotateY: flipped ? 180 : 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 185,
                    damping: 20,
                    mass: 0.9,
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative w-full"
                >
                  {/* Front face: Community & Faculty Engagement photo */}
                  <figure
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                    className="rounded-3xl liquid-glass-nav p-2.5"
                  >
                    <div className="overflow-hidden rounded-2xl aspect-[4/4.5] bg-stone-warm border border-white/80">
                      <img
                        src={profile.aboutPhoto}
                        alt="Kanchana Piyasekara speaking at a student and community event"
                        draggable={false}
                        className="w-full h-full object-cover object-top"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="flex items-center justify-between px-2.5 pt-3 pb-1">
                      <span className="text-xs font-semibold text-ink">
                        Community &amp; Faculty Engagement
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        SUSL · Outreach
                      </span>
                    </figcaption>
                  </figure>

                  {/* Back face: Minimal monochrome Titanium Mono Facebook card */}
                  <div
                    style={{
                      transform: 'rotateY(180deg)',
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                    className="absolute inset-0 rounded-3xl liquid-glass-nav p-2.5"
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-gradient-to-b from-white via-[#FAFAFA] to-[#F4F4F5] border border-hairline/80 flex flex-col items-center justify-center text-center gap-3.5 sm:gap-4 px-5 sm:px-7">
                      <p className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-ink tracking-[-0.025em] leading-snug">
                        Follow me on Facebook
                      </p>

                      <a
                        href={FACEBOOK_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 rounded-full bg-navy text-white px-4 py-2 font-mono text-xs sm:text-sm font-medium tracking-tight shadow-[0_6px_18px_-6px_rgba(24,24,27,0.4)] hover:bg-zinc-800 hover:-translate-y-0.5 transition-all duration-200"
                      >
                        <span>{FACEBOOK_HANDLE}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="lg:col-span-7 flex flex-col justify-between">
            <div className="space-y-5">
              <p className="font-display text-xl sm:text-2xl font-semibold text-ink leading-[1.35] tracking-[-0.02em]">
                {profile.aboutLead}
              </p>
              <p className="text-[15px] sm:text-base text-ink-secondary leading-relaxed">
                {profile.aboutBody}
              </p>
            </div>

            {/* Bento KPI metrics with staggered ScrollSmoother drag lag */}
            <div className="mt-9 pt-8 border-t border-hairline grid grid-cols-2 gap-4">
              {impactMetrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  data-lag={(0.1 + idx * 0.06).toFixed(2)}
                >
                  <div className="tech-card rounded-xl p-5 h-full transition-all duration-200 hover:-translate-y-0.5">
                    <p className="font-display text-3xl sm:text-4xl font-bold tabular-nums tech-gradient-text leading-none mb-2">
                      {metric.value}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-ink-secondary leading-snug">
                      {metric.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
