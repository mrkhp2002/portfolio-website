import { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/portfolio';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#gallery', label: 'Visuals' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-xl border-b border-hairline shadow-[0_1px_12px_rgba(15,23,42,0.05)]'
          : 'bg-paper/80 backdrop-blur-md border-b border-hairline/60'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a
          href="#home"
          className="group flex items-center gap-2.5 text-ink"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-deep text-white font-mono text-xs font-semibold tracking-tight group-hover:bg-navy transition-colors">
            KP
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-display font-bold text-base sm:text-lg tracking-[-0.02em]">
              Kanchana Piyasekara
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-ink-secondary hover:text-ink hover:bg-stone-warm/80 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.cvPath}
            download={profile.cvDownloadName}
            className="ml-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-deep px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy transition-colors shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-hairline bg-surface text-ink hover:bg-stone-warm transition-colors"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-b border-hairline bg-surface"
          >
            <nav className="px-5 py-4 flex flex-col gap-1" aria-label="Mobile">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-ink-secondary hover:text-ink hover:bg-stone-warm"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={profile.cvPath}
                download={profile.cvDownloadName}
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-slate-deep px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
