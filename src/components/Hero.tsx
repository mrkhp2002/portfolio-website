import { useRef } from 'react';
import { ArrowRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { profile } from '../data/portfolio';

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
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  const orbRightY = useTransform(smoothProgress, [0, 1], [0, 75]);
  const orbLeftY = useTransform(smoothProgress, [0, 1], [0, -55]);
  const portraitY = useTransform(smoothProgress, [0, 1], [0, -34]);
  const portraitScale = useTransform(smoothProgress, [0, 1], [1, 0.975]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden pt-10 pb-20 md:pt-16 md:pb-28"
    >
      {/* Precision blueprint grid + scroll-linked parallax light orbs */}
      <div
        className="pointer-events-none absolute inset-0 tech-grid [mask-image:linear-gradient(to_bottom,black_20%,transparent_90%)]"
        aria-hidden="true"
      />
      <motion.div
        style={{ y: orbRightY }}
        className="pointer-events-none absolute -top-24 right-1/4 w-[560px] h-[380px] rounded-full bg-sky-400/15 blur-3xl will-change-transform"
        aria-hidden="true"
      />
      <motion.div
        style={{ y: orbLeftY }}
        className="pointer-events-none absolute top-28 -left-24 w-[420px] h-[340px] rounded-full bg-indigo-400/12 blur-3xl will-change-transform"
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
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl liquid-glass-btn-primary px-5 py-3 text-sm font-semibold"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={profile.cvPath}
                download={profile.cvDownloadName}
                className="inline-flex items-center gap-2 rounded-xl liquid-glass-btn px-5 py-3 text-sm font-semibold text-ink hover:text-navy"
              >
                <Download className="w-4 h-4 text-navy" />
                <span>Download CV</span>
              </a>
              <div className="flex items-center gap-2 sm:ml-1">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-1.5 rounded-xl liquid-glass-btn px-3.5 py-3 text-xs font-semibold text-ink-secondary hover:text-navy"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-1.5 rounded-xl liquid-glass-btn px-3.5 py-3 text-xs font-semibold text-ink-secondary hover:text-ink"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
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

          {/* Scroll-Parallax Liquid Glass Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97, filter: 'blur(5px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.78, delay: 0.16, ease: easeOutExpo }}
            style={{ y: portraitY, scale: portraitScale }}
            className="lg:col-span-5 will-change-transform"
          >
            <div className="relative max-w-md mx-auto lg:ml-auto">
              <div
                className="hidden sm:block absolute -inset-3 rounded-3xl bg-gradient-to-br from-sky-300/25 via-blue-400/15 to-indigo-300/25 blur-2xl"
                aria-hidden="true"
              />
              <figure className="relative rounded-3xl liquid-glass-nav p-3">
                <div className="flex items-center justify-between px-2.5 pb-2.5 pt-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500/80" />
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
    </section>
  );
}
