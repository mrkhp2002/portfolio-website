import { profile, impactMetrics } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-stone-warm/60 border-y border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="About"
            title="Technical fluency paired with"
            italicWord="structured execution."
            subtitle="Translating complex business requirements into accountable plans across engineering teams and student organizations."
          />
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-5">
            <figure className="rounded-2xl bg-surface p-3 border border-hairline shadow-[0_12px_36px_rgba(22,21,20,0.05)]">
              <div className="overflow-hidden rounded-xl aspect-[4/4.6] bg-stone-warm">
                <img
                  src={profile.aboutPhoto}
                  alt="Kanchana Piyasekara speaking at a student and community event"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <figcaption className="flex items-center justify-between px-2 pt-3 pb-1">
                <span className="text-xs font-medium text-ink-secondary">
                  Community &amp; Faculty Engagement
                </span>
                <span className="font-mono text-[11px] text-ink-muted">
                  © KHP Photography
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 flex flex-col justify-between">
            <div className="space-y-5">
              <p className="font-serif text-2xl sm:text-3xl text-ink leading-[1.28]">
                {profile.aboutLead}
              </p>
              <p className="text-base text-ink-secondary leading-relaxed">
                {profile.aboutBody}
              </p>
            </div>

            {/* Clean architectural impact metrics */}
            <div className="mt-10 pt-8 border-t border-hairline grid grid-cols-2 gap-4 sm:gap-5">
              {impactMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl bg-surface border border-hairline p-5 hover:border-navy/35 transition-colors"
                >
                  <p className="font-serif text-4xl sm:text-5xl text-navy leading-none mb-2">
                    {metric.value}
                  </p>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-snug">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
