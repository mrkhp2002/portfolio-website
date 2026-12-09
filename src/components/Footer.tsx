import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-paper border-t border-hairline py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-serif text-xl text-ink">{profile.name}</p>
          <p className="font-mono text-xs text-ink-muted mt-0.5">
            © {year} · Project Management, Business Analysis &amp; Computing · Colombo, Sri Lanka
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-full border border-hairline bg-surface flex items-center justify-center text-ink-secondary hover:border-navy hover:text-navy transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-full border border-hairline bg-surface flex items-center justify-center text-ink-secondary hover:border-ink hover:text-ink transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-2 text-xs font-semibold text-ink-secondary hover:border-navy hover:text-navy transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
