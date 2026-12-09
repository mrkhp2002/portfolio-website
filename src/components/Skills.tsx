import { useState } from 'react';
import { Briefcase, Compass } from 'lucide-react';
import {
  profile,
  skillsList,
  softSkills,
  type SkillItem,
} from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

type SkillTab = 'All' | SkillItem['category'];

const tabs: SkillTab[] = [
  'All',
  'Project Management',
  'Business Analysis',
  'Technical',
  'Tools',
];

export function Skills() {
  const [activeTab, setActiveTab] = useState<SkillTab>('All');

  const visibleSkills =
    activeTab === 'All'
      ? skillsList
      : skillsList.filter((skill) => skill.category === activeTab);

  return (
    <section id="skills" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="Capabilities"
            title="Delivery discipline &"
            italicWord="technical fluency."
            subtitle="Structured project management and business analysis practices backed by full-stack software fundamentals."
          />
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Core Disciplines Pillar */}
          <Reveal className="lg:col-span-7">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-5 h-5 text-navy" />
                <h3 className="font-serif text-2xl sm:text-3xl text-ink">
                  Core Competencies
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {tabs.map((tab) => (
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
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {visibleSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-xl bg-surface border border-hairline p-5 hover:border-navy/40 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-semibold text-sm text-ink leading-snug">
                      {skill.name}
                    </h4>
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-amber-warm mb-2.5">
                    {skill.category}
                  </p>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Leadership, Soft Skills & Languages Pillar */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-2xl bg-stone-warm/80 border border-hairline p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-2">
                <Compass className="w-5 h-5 text-amber-warm" />
                <h3 className="font-serif text-2xl sm:text-3xl text-ink">
                  Leadership &amp; Soft Skills
                </h3>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed mb-7 pb-5 border-b border-hairline">
                People-first execution honed through leading university
                branches, executive boards, and national volunteer teams.
              </p>

              <div className="space-y-5">
                {softSkills.map((item, idx) => (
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

              {/* Languages footer */}
              <div className="mt-7 pt-5 border-t border-hairline">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted mb-3">
                  Languages
                </p>
                <div className="flex flex-wrap gap-2">
                  {profile.languages.map((lang) => (
                    <span
                      key={lang.name}
                      className="inline-flex items-center gap-2 rounded-full bg-surface border border-hairline px-3.5 py-1.5 text-xs"
                    >
                      <span className="font-semibold text-ink">{lang.name}</span>
                      <span className="font-mono text-[10px] text-amber-warm">
                        {lang.proficiency}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
