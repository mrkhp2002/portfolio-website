import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  CheckCircle2,
  Layers,
  Sparkles,
  User,
  Building2,
  Github,
  ExternalLink,
  FolderOpen,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';
import { LiquidGlassButton } from '@/components/lightswind/liquid-glass-button';
import { setScrollPaused } from '../lib/smoothScroll';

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
    setScrollPaused(true);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      setScrollPaused(false);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/35 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 34, stiffness: 280, mass: 0.9 }}
            className="relative z-10 w-full max-w-2xl bg-paper h-full overflow-y-auto border-l border-hairline shadow-2xl flex flex-col"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 h-16 bg-white/90 backdrop-blur-xl border-b border-hairline">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-navy">
                  CASE STUDY // {project.index}
                </span>
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-md font-medium ${
                    project.status === 'Completed'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-amber-soft text-navy border border-navy/20'
                  }`}
                >
                  {project.status}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-hairline bg-surface text-ink hover:bg-stone-warm transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-6 sm:px-8 pt-6">
              <div className="overflow-hidden rounded-2xl border border-hairline aspect-[16/9] bg-stone-warm">
                {project.previewImage ? (
                  <img
                    src={project.previewImage}
                    alt={`${project.title} live preview`}
                    className={`w-full h-full object-cover ${
                      project.id === 'volleyreel'
                        ? 'object-left-top'
                        : 'object-top'
                    }`}
                  />
                ) : (
                  <ProjectVisual projectId={project.id} />
                )}
              </div>
            </div>

            <div className="px-6 sm:px-8 py-7 space-y-7 flex-1">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted mb-2">
                  {project.category} · {project.period}
                </p>
                <h3
                  id="case-study-title"
                  className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-[-0.03em] leading-tight mb-3.5"
                >
                  {project.title}
                </h3>
                <p className="text-[15px] text-ink-secondary leading-relaxed">
                  {project.summary}
                </p>

                {(project.githubUrl || project.liveUrl || project.filesUrl) && (
                  <div className="flex flex-wrap gap-3 mt-5">
                    {project.liveUrl && (
                      <LiquidGlassButton
                        variant="primary"
                        size="sm"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        icon={<ExternalLink className="w-3.5 h-3.5" />}
                      >
                        Open Live Demo
                      </LiquidGlassButton>
                    )}
                    {project.filesUrl && (
                      <LiquidGlassButton
                        variant="primary"
                        size="sm"
                        href={project.filesUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        icon={<FolderOpen className="w-3.5 h-3.5" />}
                      >
                        Project Files
                      </LiquidGlassButton>
                    )}
                    {project.githubUrl && (
                      <LiquidGlassButton
                        variant="glass"
                        size="sm"
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        icon={<Github className="w-3.5 h-3.5" />}
                      >
                        View Source on GitHub
                      </LiquidGlassButton>
                    )}
                  </div>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-4 p-4 rounded-xl bg-surface border border-hairline">
                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-navy mt-0.5 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Context
                    </p>
                    <p className="text-sm font-semibold text-ink mt-0.5">
                      {project.client}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <User className="w-4 h-4 text-navy mt-0.5 shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Role
                    </p>
                    <p className="text-sm font-semibold text-ink mt-0.5">
                      {project.role}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-ink">
                  <Layers className="w-4 h-4 text-navy" />
                  <h4 className="font-display font-bold text-sm uppercase tracking-wider">
                    Overview &amp; Scope
                  </h4>
                </div>
                <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-ink">
                  <Sparkles className="w-4 h-4 text-navy" />
                  <h4 className="font-display font-bold text-sm uppercase tracking-wider">
                    {project.approachTitle}
                  </h4>
                </div>
                <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                  {project.approachBody}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-display font-bold text-sm uppercase tracking-wider text-ink">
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

              <div className="pt-4 border-t border-hairline">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-3">
                  Technologies &amp; Methodologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-3 py-1.5 rounded-lg bg-surface border border-hairline text-ink-secondary"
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
    </AnimatePresence>,
    document.body
  );
}
