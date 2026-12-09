import { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/portfolio';

const navLinks = [
  { id: 'about', href: '#about', label: 'About' },
  { id: 'experience', href: '#experience', label: 'Experience' },
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'skills', href: '#skills', label: 'Skills' },
  { id: 'education', href: '#education', label: 'Education' },
  { id: 'gallery', href: '#gallery', label: 'Visuals' },
  { id: 'contact', href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 14);
      if (window.scrollY < 260) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.4],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 pt-3 px-4 sm:px-6 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto max-w-6xl mx-auto rounded-2xl liquid-glass-nav transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_14px_38px_-12px_rgba(37,99,235,0.16)]' : ''
        }`}
      >
        <div className="px-4 sm:px-5 h-15 flex items-center justify-between">
          <a href="#home" className="group flex items-center gap-2.5 text-ink">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl liquid-glass-btn-primary font-mono text-xs font-semibold tracking-tight">
              KP
            </span>
            <span className="font-display font-bold text-base sm:text-[17px] tracking-[-0.02em]">
              Kanchana Piyasekara
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Primary">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative px-3 py-1.5 rounded-xl text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-navy'
                      : 'text-ink-secondary hover:text-navy'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-blue-50/90 border border-blue-200/70 shadow-2xs -z-10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
            <a
              href={profile.cvPath}
              download={profile.cvDownloadName}
              className="ml-2.5 inline-flex items-center gap-1.5 rounded-xl liquid-glass-btn-primary px-4 py-2 text-xs font-semibold"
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
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl liquid-glass-btn text-ink"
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
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden overflow-hidden border-t border-white/70"
            >
              <nav className="px-4 py-3.5 flex flex-col gap-1" aria-label="Mobile">
                {navLinks.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-blue-50/90 text-navy font-semibold'
                          : 'text-ink-secondary hover:text-navy hover:bg-white/75'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
                <a
                  href={profile.cvPath}
                  download={profile.cvDownloadName}
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl liquid-glass-btn-primary px-4 py-2.5 text-sm font-semibold"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume (PDF)</span>
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
