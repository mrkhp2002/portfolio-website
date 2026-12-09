import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-paper border-t border-hairline py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-serif text-xl text-ink">{profile.name}</p>
          <p className="font-mono text-xs text-ink-muted mt-0.5">
            © {year} · Computing &amp; Visual Storytelling · Sri Lanka
          </p>
        </div>

        <a
          href="#home"
          className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-2 text-xs font-semibold text-ink-secondary hover:border-navy hover:text-navy transition-colors"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
}
