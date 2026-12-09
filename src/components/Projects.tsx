import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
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

        {/* Liquid glass filter bar with sliding active pill */}
        <Reveal className="flex flex-wrap items-center justify-between gap-4 mb-9">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl liquid-glass-pill">
            {(['All', 'Completed', 'In Progress'] as const).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`relative rounded-xl px-4 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-ink-secondary hover:text-navy'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectsFilterPill"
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

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl liquid-glass-btn px-3.5 py-2 font-mono text-xs text-ink-secondary hover:text-navy"
          >
            <Github className="w-3.5 h-3.5" />
            <span>github.com/{profile.githubHandle}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </Reveal>

        {/* Smoothly animated project cards grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                layout="position"
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                  layout: { duration: 0.36, ease: [0.16, 1, 0.3, 1] },
                }}
                className="flex"
              >
                <article className="group tech-card w-full rounded-2xl overflow-hidden flex flex-col justify-between hover:-translate-y-1">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left flex-1 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                  >
                    {/* Airy Frosted Glass Product UI Cover */}
                    <div className="relative w-full aspect-[16/9] overflow-hidden border-b border-hairline/80">
                      <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                        <ProjectVisual projectId={project.id} />
                      </div>
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-20">
                        <span className="font-mono text-[10px] liquid-glass-pill text-ink px-2.5 py-1 rounded-lg font-medium">
                          {project.index} · {project.period}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-lg font-semibold backdrop-blur-md border ${
                            project.status === 'Completed'
                              ? 'bg-white/85 text-emerald-700 border-emerald-200/80'
                              : 'bg-white/85 text-navy border-blue-200/80'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              project.status === 'Completed'
                                ? 'bg-emerald-500'
                                : 'bg-blue-500 animate-pulse'
                            }`}
                          />
                          {project.status}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-navy font-semibold mb-2">
                        {project.role}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-[-0.02em] leading-snug mb-2.5 group-hover:text-navy transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-ink-secondary leading-relaxed mb-5">
                        {project.summary}
                      </p>

                      <div className="mt-auto flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-stone-warm/90 border border-hairline/80 text-ink-secondary"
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
                  <div className="px-6 py-3.5 border-t border-hairline/80 flex flex-wrap items-center justify-between gap-3 bg-white/55 backdrop-blur-xs">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-navy-dark transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <div className="flex items-center gap-2.5">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg liquid-glass-btn px-2.5 py-1 font-mono text-[11px] text-ink-secondary hover:text-ink"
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
                          className="inline-flex items-center gap-1.5 rounded-lg liquid-glass-btn px-2.5 py-1 font-mono text-[11px] text-navy font-semibold"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
