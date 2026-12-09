import { profile, impactMetrics } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function About() {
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
              <figure className="rounded-3xl liquid-glass-nav p-2.5">
                <div className="overflow-hidden rounded-2xl aspect-[4/4.5] bg-stone-warm border border-white/80">
                  <img
                    src={profile.aboutPhoto}
                    alt="Kanchana Piyasekara speaking at a student and community event"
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
