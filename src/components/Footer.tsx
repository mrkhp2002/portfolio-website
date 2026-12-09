import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-hairline py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <span className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-deep text-white font-mono text-xs font-semibold">
            KP
          </span>
          <div>
            <p className="font-display font-bold text-base text-ink tracking-tight">
              {profile.name}
            </p>
            <p className="font-mono text-[11px] text-ink-muted mt-0.5">
              © {year} · Project Management, Business Analysis &amp; Computing · Colombo, Sri Lanka
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-lg border border-hairline bg-paper flex items-center justify-center text-ink-secondary hover:border-navy/40 hover:text-navy transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-lg border border-hairline bg-paper flex items-center justify-center text-ink-secondary hover:border-ink/40 hover:text-ink transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-paper px-3.5 py-2 text-xs font-semibold text-ink-secondary hover:border-navy/40 hover:text-navy transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
