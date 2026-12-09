import { useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Layers,
  Sparkles,
  User,
  Building2,
  Github,
  ExternalLink,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/45 backdrop-blur-[2px]"
          />

          {/* Slide-over editorial sheet */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="relative z-10 w-full max-w-2xl bg-paper h-full overflow-y-auto border-l border-hairline shadow-2xl flex flex-col"
          >
            {/* Top bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 h-16 bg-paper/92 backdrop-blur-md border-b border-hairline">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-amber-warm">
                  CASE STUDY · {project.index}
                </span>
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full font-medium ${
                    project.status === 'Completed'
                      ? 'bg-navy/10 text-navy'
                      : 'bg-amber-soft text-amber-warm'
                  }`}
                >
                  {project.status}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-hairline text-ink hover:bg-stone-warm transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cover media */}
            <div className="px-6 sm:px-8 pt-7">
              <div className="overflow-hidden rounded-2xl border border-hairline aspect-[16/9] bg-stone-warm">
                <ProjectVisual projectId={project.id} />
              </div>
            </div>

            {/* Body */}
            <div className="px-6 sm:px-8 py-8 space-y-8 flex-1">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted mb-2">
                  {project.category} · {project.period}
                </p>
                <h3
                  id="case-study-title"
                  className="font-serif text-4xl sm:text-5xl text-ink leading-tight mb-4"
                >
                  {project.title}
                </h3>
                <p className="text-base text-ink-secondary leading-relaxed">
                  {project.summary}
                </p>

                {(project.githubUrl || project.liveUrl) && (
                  <div className="flex flex-wrap gap-3 mt-6">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-xs font-semibold text-paper hover:bg-navy-dark transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Open Live Demo</span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-surface border border-hairline px-5 py-2.5 text-xs font-semibold text-ink hover:border-ink transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>View Source on GitHub</span>
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Metadata grid */}
              <div className="grid sm:grid-cols-2 gap-4 p-5 rounded-xl bg-stone-warm/70 border border-hairline">
                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-amber-warm mt-0.5 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      Context
                    </p>
                    <p className="text-sm font-semibold text-ink mt-0.5">
                      {project.client}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <User className="w-4 h-4 text-amber-warm mt-0.5 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      Role
                    </p>
                    <p className="text-sm font-semibold text-ink mt-0.5">
                      {project.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Architecture & Overview */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-ink">
                  <Layers className="w-4 h-4 text-navy" />
                  <h4 className="font-semibold text-sm uppercase tracking-wider">
                    Overview &amp; Scope
                  </h4>
                </div>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Approach */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-ink">
                  <Sparkles className="w-4 h-4 text-amber-warm" />
                  <h4 className="font-semibold text-sm uppercase tracking-wider">
                    {project.approachTitle}
                  </h4>
                </div>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {project.approachBody}
                </p>
              </div>

              {/* Key Deliverables */}
              <div className="space-y-3">
                <h4 className="font-semibold text-sm uppercase tracking-wider text-ink">
                  Key Deliverables &amp; Outcomes
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink-secondary"
                    >
                      <CheckCircle2 className="w-4 h-4 text-navy mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="pt-4 border-t border-hairline">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted mb-3">
                  Technologies &amp; Methodologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-3 py-1.5 rounded-full bg-surface border border-hairline text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
