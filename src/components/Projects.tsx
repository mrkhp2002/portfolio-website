import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects, type ProjectItem } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { ProjectDrawer } from './ProjectDrawer';

type FilterStatus = 'All' | 'Completed' | 'Upcoming';

export function Projects() {
  const [filter, setFilter] = useState<FilterStatus>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filtered =
    filter === 'All'
      ? projects
      : projects.filter((project) => project.status === filter);

  return (
    <section
      id="projects"
      className="py-20 md:py-28 bg-stone-warm/60 border-y border-hairline"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="Selected Projects"
            title="Software, web &"
            italicWord="systems design."
            subtitle="Explore full-stack builds and information systems concepts—select any card to inspect the full case study."
          />
        </Reveal>

        {/* Filter bar */}
        <Reveal className="flex flex-wrap items-center gap-2 mb-10">
          {(['All', 'Completed', 'Upcoming'] as const).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                  active
                    ? 'bg-ink text-paper shadow-xs'
                    : 'bg-surface border border-hairline text-ink-secondary hover:border-ink hover:text-ink'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </Reveal>

        {/* Project cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.06} className="flex">
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group text-left w-full rounded-2xl bg-surface border border-hairline overflow-hidden flex flex-col justify-between shadow-[0_6px_24px_rgba(22,21,20,0.03)] hover:shadow-[0_18px_42px_rgba(22,21,20,0.09)] hover:-translate-y-1 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
              >
                <div>
                  {/* Cover image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-stone-warm border-b border-hairline">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                      <span className="font-mono text-[11px] bg-paper/92 backdrop-blur-xs text-ink px-2.5 py-0.5 rounded-full border border-hairline/70">
                        {project.index} · {project.year}
                      </span>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full font-medium backdrop-blur-xs ${
                          project.status === 'Completed'
                            ? 'bg-navy text-paper'
                            : 'bg-amber-soft/95 text-amber-warm border border-amber-warm/20'
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted mb-2">
                      {project.category}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-[1.75rem] text-ink leading-snug mb-2.5 group-hover:text-navy transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed mb-5">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-hairline/70 flex flex-col gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-stone-warm text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 3 && (
                      <span className="font-mono text-[11px] px-2 py-1 text-ink-muted">
                        +{project.stack.length - 3}
                      </span>
                    )}
                  </div>
                  <div className="inline-flex items-center justify-between text-xs font-semibold text-navy">
                    <span>Read Case Study</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
