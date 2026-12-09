import {
  Briefcase,
  Code2,
  Compass,
  Globe,
  Layers,
  Wrench,
} from 'lucide-react';
import { profile, skillGroups, type SkillGroup } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const groupMeta: Record<
  SkillGroup['id'],
  {
    icon: typeof Briefcase;
    iconBox: string;
    dot: string;
    pillHover: string;
  }
> = {
  pm: {
    icon: Briefcase,
    iconBox: 'bg-slate-100/90 border-slate-200/80 text-slate-700',
    dot: 'bg-blue-500/65',
    pillHover: 'hover:border-blue-300/70 hover:bg-blue-50/40',
  },
  ba: {
    icon: Layers,
    iconBox: 'bg-teal-50/60 border-teal-200/50 text-teal-700',
    dot: 'bg-teal-500/65',
    pillHover: 'hover:border-teal-300/70 hover:bg-teal-50/40',
  },
  tech: {
    icon: Code2,
    iconBox: 'bg-indigo-50/60 border-indigo-200/50 text-indigo-700',
    dot: 'bg-indigo-500/65',
    pillHover: 'hover:border-indigo-300/70 hover:bg-indigo-50/40',
  },
  tools: {
    icon: Wrench,
    iconBox: 'bg-amber-50/60 border-amber-200/50 text-amber-700',
    dot: 'bg-amber-500/65',
    pillHover: 'hover:border-amber-300/70 hover:bg-amber-50/40',
  },
  soft: {
    icon: Compass,
    iconBox: 'bg-emerald-50/60 border-emerald-200/50 text-emerald-700',
    dot: 'bg-emerald-500/65',
    pillHover: 'hover:border-emerald-300/70 hover:bg-emerald-50/40',
  },
};

export function Skills() {
  const topGroups = skillGroups.slice(0, 2);
  const bottomGroups = skillGroups.slice(2);

  return (
    <section id="skills" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div data-lag="0.06">
          <Reveal>
            <SectionHeader
              index="04"
              eyebrow="Skills"
              title="Skills &"
              italicWord="toolkit."
              subtitle="Core management, analysis, technical, and leadership strengths at a glance."
            />
          </Reveal>
        </div>

        {/* Top row: Project Management & Business Analysis */}
        <div className="grid md:grid-cols-2 gap-5 mb-5">
          {topGroups.map((group, idx) => {
            const meta = groupMeta[group.id];
            const Icon = meta.icon;
            return (
              <div key={group.id} data-lag={(0.1 + idx * 0.08).toFixed(2)}>
                <Reveal delay={idx * 0.05} className="h-full">
                  <div className="tech-card rounded-2xl p-6 h-full hover:-translate-y-0.5">
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-xl border shrink-0 ${meta.iconBox}`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-ink tracking-[-0.02em]">
                          {group.title}
                        </h3>
                      </div>
                      <span className="font-mono text-[10px] font-medium px-2 py-0.5 rounded-full bg-stone-warm border border-hairline text-ink-muted">
                        0{group.items.length}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className={`inline-flex items-center gap-1.5 rounded-full bg-stone-warm/75 border border-hairline px-3.5 py-1.5 text-xs sm:text-[13px] font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 ${meta.pillHover}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${meta.dot}`}
                            aria-hidden="true"
                          />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>

        {/* Bottom row: Technical, Tools, Leadership & Soft Skills */}
        <div className="grid md:grid-cols-3 gap-5">
          {bottomGroups.map((group, idx) => {
            const meta = groupMeta[group.id];
            const Icon = meta.icon;
            return (
              <div key={group.id} data-lag={(0.1 + idx * 0.06).toFixed(2)}>
                <Reveal delay={idx * 0.05} className="h-full">
                  <div className="tech-card rounded-2xl p-6 h-full hover:-translate-y-0.5">
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-xl border shrink-0 ${meta.iconBox}`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <h3 className="font-display text-lg font-bold text-ink tracking-[-0.02em] truncate">
                          {group.title}
                        </h3>
                      </div>
                      <span className="font-mono text-[10px] font-medium px-2 py-0.5 rounded-full bg-stone-warm border border-hairline text-ink-muted shrink-0">
                        0{group.items.length}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className={`inline-flex items-center gap-1.5 rounded-full bg-stone-warm/75 border border-hairline px-3 py-1.5 text-xs font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 ${meta.pillHover}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${meta.dot}`}
                            aria-hidden="true"
                          />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>

        {/* Minimal inline Languages strip */}
        <div data-lag="0.14" className="mt-5">
          <Reveal delay={0.12}>
            <div className="tech-card rounded-2xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-slate-100/90 border border-slate-200/80 text-slate-600">
                  <Globe className="w-4 h-4" />
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted font-semibold">
                  Languages
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {profile.languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-center gap-2 rounded-full bg-stone-warm/75 border border-hairline px-3.5 py-1.5 text-xs"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400" aria-hidden="true" />
                    <span className="font-semibold text-ink">{lang.name}</span>
                    <span className="font-mono text-[10px] text-ink-muted">
                      {lang.proficiency}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
