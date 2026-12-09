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

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Core Disciplines Pillar */}
          <Reveal className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-5">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-amber-soft border border-navy/15 text-navy">
                <Briefcase className="w-4 h-4" />
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-[-0.02em]">
                Core Competencies
              </h3>
            </div>

            <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-stone-warm border border-hairline mb-6">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    activeTab === tab
                      ? 'bg-surface text-ink shadow-2xs border border-hairline/80'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {visibleSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="tech-card rounded-xl p-5 transition-all duration-200"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-navy font-semibold mb-1.5">
                    {skill.category}
                  </p>
                  <h4 className="font-display font-bold text-[15px] text-ink leading-snug mb-2">
                    {skill.name}
                  </h4>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Leadership, Soft Skills & Languages Pillar */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="rounded-2xl bg-slate-deep text-white border border-slate-800 p-6 sm:p-7 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.45)]">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-400/25 text-blue-400">
                  <Compass className="w-4 h-4" />
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em]">
                  Leadership &amp; Soft Skills
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6 pb-5 border-b border-slate-800">
                People-first execution honed through leading university
                branches, executive boards, and national volunteer teams.
              </p>

              <div className="space-y-4">
                {softSkills.map((item, idx) => (
                  <div
                    key={item.name}
                    className="flex items-start gap-3.5 pb-4 border-b border-slate-800/80 last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono text-[11px] text-blue-400 font-semibold mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-0.5">
                        {item.name}
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Languages footer */}
              <div className="mt-6 pt-5 border-t border-slate-800">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400 mb-3">
                  Languages
                </p>
                <div className="flex flex-wrap gap-2">
                  {profile.languages.map((lang) => (
                    <span
                      key={lang.name}
                      className="inline-flex items-center gap-2 rounded-lg bg-slate-900 border border-slate-700/80 px-3 py-1.5 text-xs"
                    >
                      <span className="font-semibold text-white">{lang.name}</span>
                      <span className="font-mono text-[10px] text-blue-400">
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
