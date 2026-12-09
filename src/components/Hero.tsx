import { ArrowDownRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-10 pb-20 md:pt-16 md:pb-28">
      {/* Subtle architectural paper grid */}
      <div
        className="pointer-events-none absolute inset-0 paper-grid opacity-55 [mask-image:linear-gradient(to_bottom,black_15%,transparent_85%)]"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        {/* Top editorial metadata bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-3 pb-8 mb-10 border-b border-hairline"
        >
          <div className="inline-flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-warm opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-warm" />
            </span>
            <span className="font-mono text-xs tracking-wide text-ink-secondary">
              {profile.headline}
            </span>
          </div>
          <div className="inline-flex items-center gap-4">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
              <MapPin className="w-3.5 h-3.5 text-amber-warm" />
              <span>{profile.shortLocation}</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-hairline">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-1.5 rounded-full text-ink-muted hover:text-navy hover:bg-stone-warm transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-1.5 rounded-full text-ink-muted hover:text-ink hover:bg-stone-warm transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Main editorial grid */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-warm mb-5">
              {profile.eyebrow}
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] text-ink leading-[1.03] tracking-tight mb-6">
              {profile.heroTitleStart}{' '}
              <span className="italic text-navy">{profile.heroTitleItalic}</span>
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-xl mb-9">
              {profile.heroIntro}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-12">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-paper hover:bg-navy-dark transition-all shadow-sm"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href={profile.cvPath}
                download={profile.cvDownloadName}
                className="inline-flex items-center gap-2 rounded-full bg-surface border border-hairline px-6 py-3.5 text-sm font-semibold text-ink hover:border-ink transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-ink-secondary hover:text-navy transition-colors"
              >
                <span>LinkedIn</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-ink-secondary hover:text-ink transition-colors"
              >
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            {/* Editorial key-facts footer row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-7 border-t border-hairline">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted mb-1">
                  Target Role
                </p>
                <p className="text-sm font-semibold text-ink">
                  Project Management &amp; BA Intern
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted mb-1">
                  Leadership
                </p>
                <p className="text-sm font-semibold text-ink">
                  Chair, IEEE SUSL · Rotaract Dir.
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted mb-1">
                  Academic
                </p>
                <p className="text-sm font-semibold text-ink">
                  BSc (Hons) Computing &amp; IS
                </p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Framed Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-md mx-auto lg:ml-auto">
              <div
                className="hidden sm:block absolute -inset-3 translate-x-3 translate-y-3 rounded-2xl bg-stone-warm border border-hairline"
                aria-hidden="true"
              />
              <figure className="relative rounded-2xl bg-surface p-3 border border-hairline shadow-[0_20px_50px_rgba(22,21,20,0.07)]">
                <div className="overflow-hidden rounded-xl aspect-[4/4.4] bg-stone-warm">
                  <img
                    src={profile.profilePhoto}
                    alt="Portrait of Kanchana Piyasekara"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="flex items-center justify-between px-2 pt-3 pb-1">
                  <div>
                    <p className="text-xs font-semibold text-ink">
                      Kanchana Piyasekara
                    </p>
                    <p className="font-mono text-[11px] text-ink-muted">
                      Project Management &amp; CIS
                    </p>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-amber-soft text-amber-warm font-medium">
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
