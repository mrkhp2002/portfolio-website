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
            eyebrow="Leadership & Experience"
            title="Executive governance &"
            italicWord="team delivery."
            subtitle="Leading cross-functional student branches, membership strategy boards, and national volunteer media operations."
          />
        </Reveal>

        <div className="space-y-7">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.05}>
              <article className="group tech-card rounded-2xl overflow-hidden transition-all duration-300">
                <div className="grid lg:grid-cols-12">
                  {/* Media column */}
                  <div className="lg:col-span-5 relative overflow-hidden bg-slate-deep min-h-[230px] lg:min-h-full">
                    <img
                      src={exp.image}
                      alt={exp.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-deep/65 via-slate-deep/10 to-transparent" />
                    <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.14em] bg-white/92 backdrop-blur-md text-ink px-3 py-1 rounded-md border border-hairline/80 font-medium">
                      {exp.category}
                    </span>
                  </div>

                  {/* Content column */}
                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-3 pb-5 mb-5 border-b border-hairline">
                        <div>
                          <span className="font-mono text-[11px] font-semibold text-navy">
                            0{idx + 1} // ROLE
                          </span>
                          <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-[-0.02em] mt-1">
                            {exp.organization}
                          </h3>
                        </div>
                        {exp.orgLink && (
                          <a
                            href={exp.orgLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-paper px-3 py-1.5 text-xs font-semibold text-ink-secondary hover:border-navy/40 hover:text-navy transition-colors"
                          >
                            <span>{exp.orgLinkLabel ?? 'Visit Organization'}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>

                      <div className="space-y-5">
                        {exp.roles.map((role) => (
                          <div
                            key={role.title}
                            className="relative pl-4 border-l-2 border-hairline group-hover:border-navy transition-colors"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                              <h4 className="text-base font-semibold text-ink">
                                {role.title}
                              </h4>
                              <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-stone-warm text-ink-secondary font-medium">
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
                                    className="mt-2 h-1.5 w-1.5 rounded-full bg-navy/75 shrink-0"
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
