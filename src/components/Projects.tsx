import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { profile, projects, type ProjectItem } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { ProjectDrawer } from './ProjectDrawer';
import { ProjectVisual } from './ProjectVisual';

type FilterStatus = 'All' | 'Completed' | 'In Progress';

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
            title="Products, analytics &"
            italicWord="technical delivery."
            subtitle="Software engineering builds, AI-assisted platforms, and IT service management analytics—open any card for the full case study."
          />
        </Reveal>

        {/* Filter bar + GitHub shortcut */}
        <Reveal className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'Completed', 'In Progress'] as const).map((tab) => {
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
          </div>

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary hover:text-navy transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>github.com/{profile.githubHandle}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </Reveal>

        {/* Project cards grid (2 columns for generous editorial detail) */}
        <div className="grid md:grid-cols-2 gap-7">
          {filtered.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.06} className="flex">
              <article className="group w-full rounded-2xl bg-surface border border-hairline overflow-hidden flex flex-col justify-between shadow-[0_6px_24px_rgba(22,21,20,0.03)] hover:shadow-[0_18px_42px_rgba(22,21,20,0.09)] hover:-translate-y-1 transition-all duration-300">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="text-left flex-1 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                >
                  {/* Bespoke Project Visual Cover */}
                  <div className="relative w-full aspect-[16/9] overflow-hidden bg-stone-warm border-b border-hairline">
                    <div className="w-full h-full transition-transform duration-700 group-hover:scale-[1.02]">
                      <ProjectVisual projectId={project.id} />
                    </div>
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-20">
                      <span className="font-mono text-[11px] bg-paper/92 backdrop-blur-xs text-ink px-2.5 py-0.5 rounded-full border border-hairline/70">
                        {project.index} · {project.period}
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
                  <div className="p-6 sm:p-7 flex-1 flex flex-col">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber-warm mb-2">
                      {project.role}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl text-ink leading-snug mb-2.5 group-hover:text-navy transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed mb-5">
                      {project.summary}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-stone-warm text-ink-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 5 && (
                        <span className="font-mono text-[11px] px-2 py-1 text-ink-muted">
                          +{project.stack.length - 5}
                        </span>
                      )}
                    </div>
                  </div>
                </button>

                {/* Action bar */}
                <div className="px-6 sm:px-7 py-4 border-t border-hairline/70 flex flex-wrap items-center justify-between gap-3 bg-paper/45">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-navy-dark transition-colors"
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-secondary hover:text-ink transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber-warm hover:text-navy transition-colors font-medium"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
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
