import { GraduationCap } from 'lucide-react';
import { educationHistory } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section
      id="education"
      className="py-20 md:py-28 bg-stone-warm/60 border-y border-hairline"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="Academic Foundation"
            title="Education &"
            italicWord="scholarly journey."
            subtitle="From early science and IT foundations to undergraduate honors studies in Computing & Information Systems."
          />
        </Reveal>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical hairline rail */}
          <div
            className="hidden sm:block absolute left-9 top-6 bottom-6 w-px bg-hairline"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {educationHistory.map((item, idx) => (
              <Reveal key={item.institution} delay={idx * 0.06}>
                <div className="relative sm:pl-24">
                  {/* Crest / Badge */}
                  <div
                    className={`hidden sm:flex absolute left-0 top-6 w-18 h-18 rounded-2xl items-center justify-center p-2 border shadow-xs ${
                      item.current
                        ? 'bg-navy text-paper border-navy'
                        : 'bg-surface border-hairline'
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

                  {/* Card */}
                  <article
                    className={`rounded-2xl bg-surface border p-6 sm:p-7 transition-colors ${
                      item.current
                        ? 'border-navy/35 shadow-[0_10px_30px_rgba(29,53,87,0.06)]'
                        : 'border-hairline hover:border-ink/25'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        {/* Mobile crest */}
                        <div
                          className={`sm:hidden flex w-11 h-11 rounded-xl items-center justify-center p-1.5 border shrink-0 ${
                            item.current
                              ? 'bg-navy text-paper border-navy'
                              : 'bg-paper border-hairline'
                          }`}
                        >
                          {item.logo ? (
                            <img
                              src={item.logo}
                              alt={`${item.institution} crest`}
                              loading="lazy"
                              className="w-full h-full object-contain rounded"
                            />
                          ) : (
                            <GraduationCap className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-serif text-2xl sm:text-[1.7rem] text-ink leading-tight">
                            {item.institution}
                          </h3>
                          <p className="text-sm font-semibold text-navy mt-0.5">
                            {item.credential}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:items-end gap-1">
                        <span className="font-mono text-xs text-ink-muted">
                          {item.period}
                        </span>
                        {item.highlight && (
                          <span
                            className={`font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full font-medium ${
                              item.current
                                ? 'bg-navy/10 text-navy'
                                : 'bg-amber-soft text-amber-warm'
                            }`}
                          >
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
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
