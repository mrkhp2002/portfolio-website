import { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { LiquidGlassButton } from '@/components/lightswind/liquid-glass-button';

const navLinks = [
  { id: 'about', href: '#about', label: 'About' },
  { id: 'experience', href: '#experience', label: 'Experience' },
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'skills', href: '#skills', label: 'Skills' },
  { id: 'education', href: '#education', label: 'Education' },
  { id: 'contact', href: '#contact', label: 'Contact' },
];

export function Navbar({ ready = true }: { ready?: boolean }) {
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
    <header className="fixed top-0 inset-x-0 z-40 pt-3 pb-3 px-4 sm:px-6 pointer-events-none bg-gradient-to-b from-paper/92 via-paper/55 to-transparent">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
        transition={{ duration: 0.55, delay: ready ? 0.25 : 0, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto max-w-6xl mx-auto rounded-2xl liquid-glass-nav transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_14px_38px_-12px_rgba(37,99,235,0.16)]' : ''
        }`}
      >
        <div className="px-4 sm:px-5 h-15 flex items-center justify-between">
          <a href="#home" className="group flex items-center gap-2.5 text-ink min-w-0">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl liquid-glass-btn-primary font-mono text-xs font-semibold tracking-tight shrink-0">
              KP
            </span>
            <span className="font-display font-bold text-[15px] sm:text-[17px] tracking-[-0.02em] leading-tight truncate">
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
                        stiffness: 230,
                        damping: 22,
                        mass: 1.05,
                      }}
                      className="absolute inset-0 rounded-full bg-amber-soft border border-navy/15 shadow-2xs -z-10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
            <LiquidGlassButton
              variant="primary"
              size="sm"
              href={profile.cvPath}
              download={profile.cvDownloadName}
              icon={<Download className="w-3.5 h-3.5" />}
              className="ml-2.5"
            >
              Resume
            </LiquidGlassButton>
          </nav>

          <LiquidGlassButton
            variant="icon"
            size="icon"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </LiquidGlassButton>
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
                          ? 'bg-amber-soft text-navy font-semibold'
                          : 'text-ink-secondary hover:text-navy hover:bg-white/75'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
                <LiquidGlassButton
                  variant="primary"
                  size="md"
                  fullWidth
                  href={profile.cvPath}
                  download={profile.cvDownloadName}
                  onClick={() => setMobileOpen(false)}
                  icon={<Download className="w-4 h-4" />}
                  className="mt-2"
                >
                  Download Resume (PDF)
                </LiquidGlassButton>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
