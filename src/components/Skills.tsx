import { useState } from 'react';
import { Briefcase, Compass } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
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
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl liquid-glass-pill text-navy">
                <Briefcase className="w-4 h-4" />
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-[-0.02em]">
                Core Competencies
              </h3>
            </div>

            <div className="inline-flex flex-wrap gap-1 p-1 rounded-2xl liquid-glass-pill mb-6">
              {tabs.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'text-white'
                        : 'text-ink-secondary hover:text-navy'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skillsFilterPill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-xl liquid-glass-btn-primary -z-0"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <AnimatePresence mode="popLayout">
                {visibleSkills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    layout="position"
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.32,
                      ease: [0.16, 1, 0.3, 1],
                      layout: { duration: 0.32, ease: [0.16, 1, 0.3, 1] },
                    }}
                    className="tech-card rounded-xl p-5 hover:-translate-y-0.5"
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
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Luminous Ice Liquid-Glass Leadership & Soft Skills Panel */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="rounded-3xl liquid-glass-ice p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl liquid-glass-btn-primary">
                  <Compass className="w-4 h-4" />
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-[-0.02em]">
                  Leadership &amp; Soft Skills
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed mb-6 pb-5 border-b border-blue-200/60">
                People-first execution honed through leading university
                branches, executive boards, and national volunteer teams.
              </p>

              <div className="space-y-4">
                {softSkills.map((item, idx) => (
                  <div
                    key={item.name}
                    className="flex items-start gap-3.5 pb-4 border-b border-blue-200/45 last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono text-[11px] text-navy font-semibold mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-ink mb-0.5">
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
              <div className="mt-6 pt-5 border-t border-blue-200/60">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted mb-3">
                  Languages
                </p>
                <div className="flex flex-wrap gap-2">
                  {profile.languages.map((lang) => (
                    <span
                      key={lang.name}
                      className="inline-flex items-center gap-2 rounded-xl liquid-glass-pill px-3.5 py-1.5 text-xs"
                    >
                      <span className="font-semibold text-ink">{lang.name}</span>
                      <span className="font-mono text-[10px] text-navy font-semibold">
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
