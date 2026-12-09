import { useState, useEffect, useRef, type MouseEvent } from 'react';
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
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const shellRef = useRef<HTMLDivElement>(null);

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

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = shellRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <>
      <AnimatePresence>
        {mobileOpen && (
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 z-[35] liquid-glass-mobile-scrim"
          />
        )}
      </AnimatePresence>

      <header className="fixed top-0 inset-x-0 z-40 pt-3 px-4 sm:px-6 pointer-events-none">
        <motion.div
          ref={shellRef}
          initial={{ opacity: 0, y: -12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.55, delay: ready ? 0.25 : 0, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative pointer-events-auto max-w-6xl mx-auto rounded-[22px]"
        >
          {/* Dedicated unclipped Liquid Glass backdrop layer (no overflow-hidden so Android Chrome preserves backdrop-filter) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-[inherit] liquid-glass-navbar-surface ${
              mobileOpen
                ? 'liquid-glass-navbar-mobile-open'
                : scrolled
                  ? 'liquid-glass-navbar-elevated'
                  : ''
            }`}
          />

          {/* Separate clipped optical specular rim & sheen layer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
          >
            {/* Subtle diagonal crystal refraction sheen */}
            <span
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(125deg, rgba(255,255,255,0.44) 0%, rgba(255,255,255,0.06) 38%, rgba(255,255,255,0) 64%, rgba(255,255,255,0.22) 100%)',
              }}
            />
            {/* Interactive cursor caustic light glint on desktop */}
            <span
              className="hidden lg:block absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: spot.active ? 1 : 0,
                background: `radial-gradient(circle 200px at ${spot.x}% ${spot.y}%, rgba(255, 255, 255, 0.45), transparent 72%)`,
              }}
            />
            {/* Top razor-thin specular rim highlight */}
            <span className="absolute inset-x-5 top-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-95" />
            {/* Bottom internal glass refraction edge */}
            <span className="absolute inset-x-6 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-white/85 to-transparent opacity-90" />
          </div>

          {/* Foreground navbar content */}
          <div className="relative z-10">
            <div className="px-4 sm:px-5 h-15 flex items-center justify-between">
              <a href="#home" className="group flex items-center gap-2.5 text-ink min-w-0">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-950 text-white border border-white/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.32),0_6px_16px_-6px_rgba(24,24,27,0.45)] font-mono text-xs font-semibold tracking-tight shrink-0 transition-transform duration-300 group-hover:scale-[1.04]">
                  KP
                </span>
                <span className="font-display font-bold text-[15px] sm:text-[17px] tracking-[-0.02em] leading-tight truncate text-zinc-950">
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
                      className={`relative px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 ${
                        isActive
                          ? 'text-zinc-950'
                          : 'text-zinc-700 hover:text-zinc-950 hover:bg-white/35'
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
                          className="absolute inset-0 rounded-full bg-white/60 border border-white/85 shadow-[0_1px_0_rgba(255,255,255,0.95)_inset,0_2px_10px_-3px_rgba(24,24,27,0.1)] -z-10"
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
                className="lg:hidden !bg-white/35 hover:!bg-white/60 !border-white/80 !ring-zinc-900/10"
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
                  className="lg:hidden overflow-hidden border-t border-white/55 shadow-[inset_0_1px_0_rgba(24,24,27,0.05)]"
                >
                  <nav className="px-4 py-3.5 flex flex-col gap-1" aria-label="Mobile">
                    {navLinks.map((item) => {
                      const isActive = activeSection === item.id;
                      return (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                            isActive
                              ? 'bg-white/60 text-zinc-950 font-semibold border border-white/85 shadow-[0_1px_0_rgba(255,255,255,0.95)_inset,0_2px_10px_-3px_rgba(24,24,27,0.08)]'
                              : 'text-zinc-800 hover:text-zinc-950 hover:bg-white/45'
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
                      className="mt-2.5"
                    >
                      Download Resume (PDF)
                    </LiquidGlassButton>
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </header>
    </>
  );
}
