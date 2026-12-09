import { ArrowUpRight } from 'lucide-react';
import { experiences } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="02"
            eyebrow="Experience & Leadership"
            title="Roles across studio,"
            italicWord="campus & community."
            subtitle="Hands-on leadership spanning photography production, digital strategy, volunteer coordination, and education."
          />
        </Reveal>

        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.06}>
              <article className="group rounded-2xl bg-surface border border-hairline overflow-hidden shadow-[0_6px_24px_rgba(22,21,20,0.03)] hover:shadow-[0_14px_40px_rgba(22,21,20,0.07)] transition-all duration-300">
                <div className="grid lg:grid-cols-12">
                  {/* Media column */}
                  <div className="lg:col-span-5 relative overflow-hidden bg-stone-warm min-h-[240px] lg:min-h-full">
                    <img
                      src={exp.image}
                      alt={exp.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.18em] bg-paper/92 backdrop-blur-sm text-ink px-3 py-1 rounded-full border border-hairline/80">
                      {exp.category}
                    </span>
                  </div>

                  {/* Editorial content column */}
                  <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-3 pb-5 mb-6 border-b border-hairline">
                        <div>
                          <span className="font-mono text-xs text-amber-warm">
                            0{idx + 1}
                          </span>
                          <h3 className="font-serif text-3xl text-ink mt-1">
                            {exp.organization}
                          </h3>
                        </div>
                        {exp.orgLink && (
                          <a
                            href={exp.orgLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3.5 py-1.5 text-xs font-semibold text-ink-secondary hover:border-navy hover:text-navy transition-colors"
                          >
                            <span>{exp.orgLinkLabel ?? 'Visit Organization'}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>

                      <div className="space-y-6">
                        {exp.roles.map((role) => (
                          <div
                            key={role.title}
                            className="relative pl-4 border-l-2 border-hairline group-hover:border-amber-warm/60 transition-colors"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                              <h4 className="text-base font-semibold text-ink">
                                {role.title}
                              </h4>
                              <span className="font-mono text-xs text-ink-muted">
                                {role.period}
                              </span>
                            </div>
                            <p className="text-sm text-ink-secondary leading-relaxed mb-3">
                              {role.description}
                            </p>
                            <ul className="space-y-1.5">
                              {role.highlights.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 text-sm text-ink-secondary"
                                >
                                  <span
                                    className="mt-2 h-1 w-1 rounded-full bg-amber-warm shrink-0"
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
          ))}
        </div>
      </div>
    </section>
  );
}
