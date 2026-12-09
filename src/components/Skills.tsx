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

const groupIcons: Record<SkillGroup['id'], typeof Briefcase> = {
  pm: Briefcase,
  ba: Layers,
  tech: Code2,
  tools: Wrench,
  soft: Compass,
};

export function Skills() {
  const topGroups = skillGroups.slice(0, 2);
  const bottomGroups = skillGroups.slice(2);

  return (
    <section id="skills" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="Skills"
            title="Skills &"
            italicWord="toolkit."
            subtitle="Core management, analysis, technical, and leadership strengths at a glance."
          />
        </Reveal>

        {/* Top row: Project Management & Business Analysis */}
        <div className="grid md:grid-cols-2 gap-5 mb-5">
          {topGroups.map((group, idx) => {
            const Icon = groupIcons[group.id];
            return (
              <Reveal key={group.id} delay={idx * 0.05}>
                <div className="tech-card rounded-2xl p-6 h-full hover:-translate-y-0.5">
                  <div className="flex items-center gap-2.5 mb-5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl liquid-glass-pill text-navy shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-ink tracking-[-0.02em]">
                      {group.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-stone-warm/90 border border-hairline px-3.5 py-1.5 text-xs sm:text-[13px] font-medium text-ink"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom row: Technical, Tools, Leadership & Soft Skills */}
        <div className="grid md:grid-cols-3 gap-5">
          {bottomGroups.map((group, idx) => {
            const Icon = groupIcons[group.id];
            const isSoft = group.id === 'soft';
            return (
              <Reveal key={group.id} delay={idx * 0.05}>
                <div
                  className={`rounded-2xl p-6 h-full transition-all duration-300 hover:-translate-y-0.5 ${
                    isSoft ? 'liquid-glass-ice' : 'tech-card'
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl liquid-glass-pill text-navy shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-ink tracking-[-0.02em]">
                      {group.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium text-ink ${
                          isSoft
                            ? 'bg-white/85 border border-white ring-1 ring-zinc-200/80'
                            : 'bg-stone-warm/90 border border-hairline'
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Minimal inline Languages strip */}
        <Reveal delay={0.12} className="mt-5">
          <div className="tech-card rounded-2xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-ink-secondary" />
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted font-semibold">
                Languages
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {profile.languages.map((lang) => (
                <span
                  key={lang.name}
                  className="inline-flex items-center gap-2 rounded-full bg-stone-warm border border-hairline px-3.5 py-1 text-xs"
                >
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
    </section>
  );
}
