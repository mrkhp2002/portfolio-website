import { useState } from 'react';
import { Code2, Compass } from 'lucide-react';
import {
  technicalSkills,
  mediaAndLeadershipSkills,
  type TechnicalSkill,
} from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

type SkillTab = 'All' | TechnicalSkill['category'];

const levelWidth: Record<TechnicalSkill['level'], string> = {
  Expert: 'w-full',
  Advanced: 'w-4/5',
  Intermediate: 'w-3/5',
  Foundational: 'w-2/5',
};

export function Skills() {
  const [activeTab, setActiveTab] = useState<SkillTab>('All');

  const visibleSkills =
    activeTab === 'All'
      ? technicalSkills
      : technicalSkills.filter((skill) => skill.category === activeTab);

  return (
    <section id="skills" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="Capabilities"
            title="Engineering craft &"
            italicWord="creative direction."
            subtitle="A dual toolkit bridging full-stack software development with media management, photography, and team leadership."
          />
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Technical Engineering Pillar */}
          <Reveal className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <Code2 className="w-5 h-5 text-navy" />
                <h3 className="font-serif text-2xl sm:text-3xl text-ink">
                  Technical Stack
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(['All', 'Frontend', 'Backend', 'Design'] as const).map(
                  (tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        activeTab === tab
                          ? 'bg-navy text-paper'
                          : 'bg-stone-warm text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {tab}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {visibleSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-xl bg-surface border border-hairline p-5 hover:border-navy/40 transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <h4 className="font-semibold text-sm text-ink">
                      {skill.name}
                    </h4>
                    <span className="font-mono text-[11px] text-amber-warm">
                      {skill.level}
                    </span>
                  </div>
                  <div className="h-1 w-full rounded-full bg-stone-warm overflow-hidden mb-3">
                    <div
                      className={`h-full rounded-full bg-navy/85 ${levelWidth[skill.level]}`}
                    />
                  </div>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Media, Strategy & Leadership Pillar */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-2xl bg-stone-warm/80 border border-hairline p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-2">
                <Compass className="w-5 h-5 text-amber-warm" />
                <h3 className="font-serif text-2xl sm:text-3xl text-ink">
                  Media &amp; Leadership
                </h3>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed mb-7 pb-5 border-b border-hairline">
                Core non-technical disciplines refined through running a studio
                and directing student &amp; volunteer media teams.
              </p>

              <div className="space-y-5">
                {mediaAndLeadershipSkills.map((item, idx) => (
                  <div
                    key={item.name}
                    className="flex items-start gap-3.5 pb-4 border-b border-hairline/70 last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono text-xs text-amber-warm mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-ink mb-1">
                        {item.name}
                      </h4>
                      <p className="text-xs text-ink-secondary leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
