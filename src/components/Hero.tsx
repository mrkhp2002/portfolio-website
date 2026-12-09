import { ArrowRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
      {/* Precision blueprint grid + soft ambient tech glow */}
      <div
        className="pointer-events-none absolute inset-0 tech-grid [mask-image:linear-gradient(to_bottom,black_20%,transparent_90%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[360px] rounded-full bg-blue-600/[0.06] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-32 -left-24 w-[400px] h-[320px] rounded-full bg-indigo-600/[0.05] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        {/* Main split grid */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Live status & location pill row */}
            <div className="flex flex-wrap items-center gap-2.5 mb-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-surface border border-hairline px-3.5 py-1.5 text-xs font-medium text-ink shadow-2xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-live opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-live" />
                </span>
                <span>Open to PM &amp; BA Internships</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-warm border border-hairline px-3 py-1.5 font-mono text-[11px] text-ink-secondary">
                <MapPin className="w-3 h-3 text-navy" />
                <span>{profile.shortLocation}</span>
              </span>
            </div>

            <p className="font-mono text-xs uppercase tracking-[0.16em] text-navy font-medium mb-4">
              {profile.eyebrow}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-ink leading-[1.06] tracking-[-0.035em] mb-6">
              {profile.heroTitleStart}{' '}
              <span className="tech-gradient-text">
                {profile.heroTitleItalic}
              </span>
            </h1>

            <p className="text-base sm:text-[17px] text-ink-secondary leading-relaxed max-w-xl mb-8">
              {profile.heroIntro}
            </p>

            {/* Action bar */}
            <div className="flex flex-wrap items-center gap-3 mb-10">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-dark transition-all shadow-[0_4px_14px_rgba(37,99,235,0.28)]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={profile.cvPath}
                download={profile.cvDownloadName}
                className="inline-flex items-center gap-2 rounded-xl bg-surface border border-hairline px-5 py-3 text-sm font-semibold text-ink hover:border-ink/30 hover:bg-stone-warm/60 transition-colors shadow-2xs"
              >
                <Download className="w-4 h-4 text-ink-secondary" />
                <span>Download CV</span>
              </a>
              <div className="flex items-center gap-2 sm:ml-1">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-surface border border-hairline px-3.5 py-3 text-xs font-semibold text-ink-secondary hover:text-navy hover:border-navy/35 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-surface border border-hairline px-3.5 py-3 text-xs font-semibold text-ink-secondary hover:text-ink hover:border-ink/35 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Precision KPI / Quick-facts strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-7 border-t border-hairline">
              <div className="rounded-xl bg-surface border border-hairline px-4 py-3 shadow-2xs">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-1">
                  Target Role
                </p>
                <p className="text-xs sm:text-[13px] font-semibold text-ink">
                  Project Management &amp; BA
                </p>
              </div>
              <div className="rounded-xl bg-surface border border-hairline px-4 py-3 shadow-2xs">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-1">
                  Leadership
                </p>
                <p className="text-xs sm:text-[13px] font-semibold text-ink">
                  Chair, IEEE SUSL · Rotaract
                </p>
              </div>
              <div className="rounded-xl bg-surface border border-hairline px-4 py-3 shadow-2xs">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-1">
                  Degree
                </p>
                <p className="text-xs sm:text-[13px] font-semibold text-ink">
                  BSc (Hons) Computing &amp; IS
                </p>
              </div>
            </div>
          </motion.div>

          {/* Precision Tech Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-md mx-auto lg:ml-auto">
              {/* Subtle corner glow behind frame */}
              <div
                className="hidden sm:block absolute -inset-2 rounded-3xl bg-gradient-to-br from-blue-600/12 via-transparent to-indigo-600/12 blur-xl"
                aria-hidden="true"
              />
              <figure className="relative rounded-2xl bg-surface p-2.5 border border-hairline shadow-[0_20px_50px_-15px_rgba(15,23,42,0.12)]">
                {/* Subtle window header bar */}
                <div className="flex items-center justify-between px-2.5 pb-2.5 pt-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500/80" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    profile // kanchana.dev
                  </span>
                </div>

                <div className="overflow-hidden rounded-xl aspect-[4/4.3] bg-stone-warm border border-hairline/70">
                  <img
                    src={profile.profilePhoto}
                    alt="Portrait of Kanchana Piyasekara"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <figcaption className="flex items-center justify-between px-2.5 pt-3 pb-1">
                  <div>
                    <p className="text-sm font-semibold text-ink tracking-tight">
                      Kanchana Piyasekara
                    </p>
                    <p className="font-mono text-[11px] text-ink-muted">
                      Project Management &amp; CIS
                    </p>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-md bg-amber-soft border border-navy/15 text-navy font-semibold">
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
