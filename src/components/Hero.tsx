import { ArrowRight, Download, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { LiquidGlassButton } from '@/components/lightswind/liquid-glass-button';
import { GitHubBrandIcon, LinkedInBrandIcon } from './BrandIcons';

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

const heroStagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 16, filter: 'blur(4px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: easeOutExpo },
  },
};

export function Hero({ ready = true }: { ready?: boolean }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-[calc(100svh-5rem)] flex items-center py-8 sm:py-12 lg:py-16"
    >
      {/* Subtle architectural grid + soft ambient orbs */}
      <div
        className="pointer-events-none absolute inset-0 tech-grid [mask-image:linear-gradient(to_bottom,black_18%,transparent_88%)]"
        aria-hidden="true"
      />
      <div
        data-speed="clamp(0.86)"
        className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[360px] rounded-full theme-orb-1 blur-3xl will-change-transform"
        aria-hidden="true"
      />
      <div
        data-speed="clamp(1.14)"
        className="pointer-events-none absolute top-32 -left-24 w-[400px] h-[320px] rounded-full theme-orb-2 blur-3xl will-change-transform"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Portrait — FIRST on mobile, right showcase on desktop */}
          <div
            data-speed="clamp(1.05)"
            className="order-1 lg:order-2 lg:col-span-5 will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97, filter: 'blur(5px)' }}
              animate={
                ready
                  ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
                  : { opacity: 0, y: 20, scale: 0.97, filter: 'blur(5px)' }
              }
              transition={{ duration: 0.72, delay: 0.08, ease: easeOutExpo }}
              className="relative mx-auto max-w-[235px] sm:max-w-[280px] lg:max-w-[400px] lg:ml-auto"
            >
              <div
                className="hidden sm:block absolute -inset-3 rounded-[2rem] theme-orb-1 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative rounded-[1.75rem] lg:rounded-[2rem] liquid-glass-nav p-2 lg:p-2.5">
                <div className="relative overflow-hidden rounded-[1.35rem] lg:rounded-[1.55rem] aspect-square lg:aspect-[4/4.6] bg-stone-warm border border-white/85">
                  <img
                    src={profile.profilePhoto}
                    alt="Kanchana Piyasekara"
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Quiet location chip on desktop portrait */}
                  <span className="hidden lg:inline-flex items-center gap-1.5 absolute bottom-3.5 left-3.5 rounded-full liquid-glass-pill px-3 py-1 font-mono text-[11px] text-ink font-medium">
                    <MapPin className="w-3 h-3 text-ink-secondary" />
                    <span>{profile.shortLocation}</span>
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Minimal, commanding personal identity — centered on mobile, left-aligned on desktop */}
          <motion.div
            variants={heroStagger}
            initial="hidden"
            animate={ready ? 'show' : 'hidden'}
            className="order-2 lg:order-1 lg:col-span-7 text-center lg:text-left"
          >
            {/* Single clean availability pill */}
            <motion.div
              variants={heroItem}
              className="inline-flex items-center gap-2 rounded-full liquid-glass-pill px-3.5 py-1.5 text-xs font-medium text-ink mb-5 lg:mb-7"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-live opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-live" />
              </span>
              <span>Open to PM &amp; BA Internships</span>
            </motion.div>

            {/* Sculptural, unmistakable name */}
            <motion.h1
              variants={heroItem}
              className="font-display text-[2.65rem] sm:text-6xl lg:text-[4.65rem] font-bold text-ink leading-[0.98] tracking-[-0.04em] mb-4 lg:mb-6"
            >
              Kanchana
              <br />
              <span className="tech-gradient-text">Piyasekara.</span>
            </motion.h1>

            {/* Clean two-line identity — zero filler paragraph */}
            <motion.div
              variants={heroItem}
              className="space-y-1.5 mb-7 lg:mb-9"
            >
              <p className="font-display text-lg sm:text-xl lg:text-2xl font-semibold text-ink tracking-[-0.02em]">
                Project Management &amp; Business Analysis
              </p>
              <p className="text-sm sm:text-base text-ink-secondary">
                BSc. (Hons) in Computing and Information Systems
              </p>
            </motion.div>

            {/* Focused Liquid Glass Action Bar */}
            <motion.div
              variants={heroItem}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3"
            >
              <LiquidGlassButton variant="primary" size="lg" href="#projects">
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </LiquidGlassButton>
              <LiquidGlassButton
                variant="glass"
                size="lg"
                href={profile.cvPath}
                download={profile.cvDownloadName}
                icon={<Download className="w-4 h-4" />}
              >
                Resume
              </LiquidGlassButton>
              <div className="flex items-center gap-2">
                <LiquidGlassButton
                  variant="icon"
                  size="icon"
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="w-11 h-11 hover:ring-[#0A66C2]/45"
                >
                  <LinkedInBrandIcon className="w-[18px] h-[18px]" />
                </LiquidGlassButton>
                <LiquidGlassButton
                  variant="icon"
                  size="icon"
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="w-11 h-11 hover:ring-zinc-900/45"
                >
                  <GitHubBrandIcon className="w-[18px] h-[18px]" />
                </LiquidGlassButton>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
