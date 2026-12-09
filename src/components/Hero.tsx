import { ArrowRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { LiquidGlassButton } from '@/components/lightswind/liquid-glass-button';

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

const heroStagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 18, filter: 'blur(4px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.65, ease: easeOutExpo },
  },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-8 pb-20 md:pt-14 md:pb-28"
    >
      {/* Precision blueprint grid + ScrollSmoother clamped parallax ambient orbs */}
      <div
        className="pointer-events-none absolute inset-0 tech-grid [mask-image:linear-gradient(to_bottom,black_20%,transparent_90%)]"
        aria-hidden="true"
      />
      <div
        data-speed="clamp(0.84)"
        className="pointer-events-none absolute -top-24 right-1/4 w-[560px] h-[380px] rounded-full theme-orb-1 blur-3xl will-change-transform"
        aria-hidden="true"
      />
      <div
        data-speed="clamp(1.16)"
        className="pointer-events-none absolute top-28 -left-24 w-[420px] h-[340px] rounded-full theme-orb-2 blur-3xl will-change-transform"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <motion.div
            variants={heroStagger}
            initial="hidden"
            animate="show"
            className="lg:col-span-7"
          >
            {/* Liquid glass status & location pills */}
            <motion.div
              variants={heroItem}
              className="flex flex-wrap items-center gap-2.5 mb-7"
            >
              <span className="inline-flex items-center gap-2 rounded-full liquid-glass-pill px-3.5 py-1.5 text-xs font-medium text-ink">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-live opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-live" />
                </span>
                <span>Open to PM &amp; BA Internships</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full liquid-glass-pill px-3 py-1.5 font-mono text-[11px] text-ink-secondary">
                <MapPin className="w-3 h-3 text-navy" />
                <span>{profile.shortLocation}</span>
              </span>
            </motion.div>

            <motion.p
              variants={heroItem}
              className="font-mono text-xs uppercase tracking-[0.16em] text-navy font-semibold mb-4"
            >
              {profile.eyebrow}
            </motion.p>

            <motion.h1
              variants={heroItem}
              className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-ink leading-[1.06] tracking-[-0.035em] mb-6"
            >
              {profile.heroTitleStart}{' '}
              <span className="tech-gradient-text">
                {profile.heroTitleItalic}
              </span>
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="text-base sm:text-[17px] text-ink-secondary leading-relaxed max-w-xl mb-8"
            >
              {profile.heroIntro}
            </motion.p>

            {/* Liquid Glass Action Bar */}
            <motion.div
              variants={heroItem}
              className="flex flex-wrap items-center gap-3 mb-10"
            >
              <LiquidGlassButton variant="primary" size="lg" href="#projects">
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </LiquidGlassButton>
              <LiquidGlassButton
                variant="glass"
                size="lg"
                href={profile.cvPath}
                download={profile.cvDownloadName}
                icon={<Download className="w-4 h-4" />}
              >
                Download CV
              </LiquidGlassButton>
              <div className="flex items-center gap-2 sm:ml-1">
                <LiquidGlassButton
                  variant="glass"
                  size="md"
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  icon={<Linkedin className="w-4 h-4" />}
                  className="text-xs"
                >
                  LinkedIn
                </LiquidGlassButton>
                <LiquidGlassButton
                  variant="glass"
                  size="md"
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  icon={<Github className="w-4 h-4" />}
                  className="text-xs"
                >
                  GitHub
                </LiquidGlassButton>
              </div>
            </motion.div>

            {/* Liquid Glass Quick-Facts Strip */}
            <motion.div
              variants={heroItem}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-7 border-t border-hairline/90"
            >
              <div className="tech-card rounded-xl px-4 py-3.5 hover:-translate-y-0.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-1">
                  Target Role
                </p>
                <p className="text-xs sm:text-[13px] font-semibold text-ink">
                  Project Management &amp; BA
                </p>
              </div>
              <div className="tech-card rounded-xl px-4 py-3.5 hover:-translate-y-0.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-1">
                  Leadership
                </p>
                <p className="text-xs sm:text-[13px] font-semibold text-ink">
                  Chair, IEEE SUSL · Rotaract
                </p>
              </div>
              <div className="tech-card rounded-xl px-4 py-3.5 hover:-translate-y-0.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-1">
                  Degree
                </p>
                <p className="text-xs sm:text-[13px] font-semibold text-ink">
                  BSc (Hons) Computing &amp; IS
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Clamped ScrollSmoother Parallax Portrait Frame */}
          <div data-speed="clamp(1.06)" className="lg:col-span-5 will-change-transform">
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97, filter: 'blur(5px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.78, delay: 0.16, ease: easeOutExpo }}
            >
              <div className="relative max-w-md mx-auto lg:ml-auto">
                <div
                  className="hidden sm:block absolute -inset-3 rounded-3xl theme-orb-1 blur-2xl"
                  aria-hidden="true"
                />
                <figure className="relative rounded-3xl liquid-glass-nav p-3">
                  <div className="flex items-center justify-between px-2.5 pb-2.5 pt-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-navy/85" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      profile // kanchana.dev
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-2xl aspect-[4/4.3] bg-stone-warm border border-white/80 shadow-inner">
                    <img
                      src={profile.profilePhoto}
                      alt="Portrait of Kanchana Piyasekara"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <figcaption className="flex items-center justify-between px-2.5 pt-3.5 pb-1">
                    <div>
                      <p className="text-sm font-semibold text-ink tracking-tight">
                        Kanchana Piyasekara
                      </p>
                      <p className="font-mono text-[11px] text-ink-muted">
                        Project Management &amp; CIS
                      </p>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-lg bg-amber-soft border border-navy/15 text-navy font-semibold">
                      SUSL · CIS
                    </span>
                  </figcaption>
                </figure>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
