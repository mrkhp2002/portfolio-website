import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download, MapPin, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { createTimeline, stagger } from 'animejs';
import { profile } from '../data/portfolio';
import { LiquidGlassButton } from '@/components/lightswind/liquid-glass-button';
import {
  GitHubBrandIcon,
  InstagramBrandIcon,
  LinkedInBrandIcon,
} from './BrandIcons';

const INSTAGRAM_SOCIAL = profile.socials.find((s) => s.kind === 'instagram');
const INSTAGRAM_URL =
  INSTAGRAM_SOCIAL?.href ??
  'https://www.instagram.com/ar._khp?cnvx=cms3eDV5Y3B1cHRy';
const INSTAGRAM_HANDLE = INSTAGRAM_SOCIAL?.handle ?? '@ar._khp';
const REDIRECT_SECONDS = 3;

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

const FIRST_NAME = 'Kanchana';
const LAST_NAME = 'Piyasekara';

// Per-letter graphite -> titanium-silver ramp matching .tech-gradient-text
// (background-clip: text does not paint through inline-block animated letter spans)
function lastNameLetterColor(index: number, total: number): string {
  const t = total <= 1 ? 0 : index / (total - 1);
  const from = [0x18, 0x18, 0x1b];
  const to = [0x52, 0x52, 0x5b];
  const [r, g, b] = from.map((start, i) =>
    Math.round(start + (to[i] - start) * t)
  );
  return `rgb(${r}, ${g}, ${b})`;
}

const heroStagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.12,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 16, filter: 'blur(4px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.64, ease: easeOutExpo },
  },
};

export function Hero({ ready = true }: { ready?: boolean }) {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [countdown, setCountdown] = useState(REDIRECT_SECONDS);

  useEffect(() => {
    if (!flipped) {
      setCountdown(REDIRECT_SECONDS);
      return;
    }

    setCountdown(REDIRECT_SECONDS);

    const intervalId = window.setInterval(() => {
      setCountdown((prev) => (prev > 1 ? prev - 1 : 1));
    }, 1000);

    const redirectId = window.setTimeout(() => {
      window.location.assign(INSTAGRAM_URL);
    }, REDIRECT_SECONDS * 1000);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(redirectId);
    };
  }, [flipped]);

  const toggleCardFlip = () => {
    setFlipped((prev) => !prev);
  };

  useEffect(() => {
    const heading = nameRef.current;
    if (!heading || !ready) return;

    const firstLetters = heading.querySelectorAll<HTMLElement>(
      '[data-hero-line="first"]'
    );
    const lastLetters = heading.querySelectorAll<HTMLElement>(
      '[data-hero-line="last"]'
    );
    const dot = heading.querySelector<HTMLElement>('[data-hero-dot]');
    const allChars = heading.querySelectorAll<HTMLElement>('[data-hero-char]');

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      allChars.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
        el.style.filter = 'none';
      });
      return;
    }

    const tl = createTimeline({
      defaults: { ease: 'outExpo' },
      onComplete: () => {
        allChars.forEach((el) => {
          el.style.opacity = '1';
          el.style.transform = '';
          el.style.filter = '';
        });
      },
    });

    // Beat 1: Masked 3D letter-by-letter rise for "Kanchana"
    tl.add(
      firstLetters,
      {
        translateY: ['118%', '0%'],
        rotateX: [-34, 0],
        opacity: [0, 1],
        filter: ['blur(6px)', 'blur(0px)'],
        duration: 860,
        delay: stagger(38),
      },
      220
    );

    // Beat 2: Overlapping masked 3D rise for "Piyasekara"
    tl.add(
      lastLetters,
      {
        translateY: ['118%', '0%'],
        rotateX: [-34, 0],
        opacity: [0, 1],
        filter: ['blur(6px)', 'blur(0px)'],
        duration: 920,
        delay: stagger(36),
      },
      380
    );

    // Beat 3: Signature elastic pop on the period "."
    if (dot) {
      tl.add(
        dot,
        {
          scale: [0, 1],
          translateY: ['30%', '0%'],
          opacity: [0, 1],
          duration: 620,
          ease: 'outBack(2.4)',
        },
        840
      );
    }

    // Beat 4: Subtle one-time metallic ripple wave across the landed letters
    tl.add(
      allChars,
      {
        translateY: [0, -3, 0],
        duration: 460,
        delay: stagger(22),
        ease: 'inOutSine',
      },
      1180
    );

    return () => {
      tl.revert();
    };
  }, [ready]);

  const lastTotal = LAST_NAME.length + 1;

  return (
    <section
      id="home"
      className="relative overflow-hidden -mt-20 pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-32 lg:pb-16 min-h-[100svh] flex items-center hero-light-studio"
    >
      {/* Precision radial-masked studio dot matrix */}
      <div
        className="pointer-events-none absolute inset-0 hero-dot-matrix"
        aria-hidden="true"
      />

      {/* Soft diagonal studio light sheen */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(124deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0) 34%, rgba(255,255,255,0.52) 52%, rgba(255,255,255,0) 70%)',
        }}
        aria-hidden="true"
      />

      {/* Parallax luminous silver-slate ambient glow orbs */}
      <div
        data-speed="clamp(0.86)"
        className="pointer-events-none absolute -top-24 right-[8%] w-[540px] h-[420px] rounded-full bg-gradient-to-br from-sky-200/35 via-slate-200/35 to-transparent blur-3xl will-change-transform"
        aria-hidden="true"
      />
      <div
        data-speed="clamp(1.14)"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[460px] h-[360px] rounded-full bg-gradient-to-tr from-zinc-300/35 via-slate-200/25 to-transparent blur-3xl will-change-transform"
        aria-hidden="true"
      />

      {/* Delicate architectural concentric orbital rings framing the portrait side */}
      <div
        data-speed="clamp(0.92)"
        className="pointer-events-none hidden lg:block absolute top-1/2 right-[-6%] -translate-y-1/2 w-[620px] h-[620px] rounded-full border border-zinc-900/[0.055] will-change-transform"
        aria-hidden="true"
      />
      <div
        data-speed="clamp(1.06)"
        className="pointer-events-none hidden lg:block absolute top-1/2 right-[1%] -translate-y-1/2 w-[450px] h-[450px] rounded-full border border-dashed border-zinc-900/[0.06] will-change-transform"
        aria-hidden="true"
      />

      {/* Soft bottom edge fade into the About section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-stone-warm/65"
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

              {/* 3D Interactive Easter Egg Portrait Card */}
              <div
                role="button"
                tabIndex={0}
                aria-pressed={flipped}
                aria-label={
                  flipped
                    ? `Follow me on Instagram ${INSTAGRAM_HANDLE} — click to flip back and cancel redirect`
                    : 'Kanchana Piyasekara portrait'
                }
                onClick={toggleCardFlip}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleCardFlip();
                  }
                }}
                style={{ perspective: '1200px' }}
                className="relative cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-navy/40 focus-visible:ring-offset-4 rounded-[1.75rem] lg:rounded-[2rem]"
              >
                <motion.div
                  animate={{ rotateY: flipped ? 180 : 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 185,
                    damping: 20,
                    mass: 0.9,
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative w-full"
                >
                  {/* Front face: Portrait */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                    className="relative rounded-[1.75rem] lg:rounded-[2rem] liquid-glass-nav p-2 lg:p-2.5"
                  >
                    <div className="relative overflow-hidden rounded-[1.35rem] lg:rounded-[1.55rem] aspect-square lg:aspect-[4/4.6] bg-stone-warm border border-white/85">
                      <img
                        src={profile.profilePhoto}
                        alt="Kanchana Piyasekara"
                        draggable={false}
                        className="w-full h-full object-cover object-top"
                      />
                      {/* Quiet location chip on desktop portrait */}
                      <span className="hidden lg:inline-flex items-center gap-1.5 absolute bottom-3.5 left-3.5 rounded-full liquid-glass-pill px-3 py-1 font-mono text-[11px] text-ink font-medium">
                        <MapPin className="w-3 h-3 text-ink-secondary" />
                        <span>{profile.shortLocation}</span>
                      </span>
                    </div>
                  </div>

                  {/* Back face: Instagram Easter Egg */}
                  <div
                    style={{
                      transform: 'rotateY(180deg)',
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                    className="absolute inset-0 rounded-[1.75rem] lg:rounded-[2rem] liquid-glass-nav p-2 lg:p-2.5"
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-[1.35rem] lg:rounded-[1.55rem] bg-gradient-to-br from-white via-[#FAF8FC] to-[#FFF4F8] border border-white/90 flex flex-col items-center justify-center text-center px-5 sm:px-6 py-5">
                      {/* Soft Instagram aurora corner glow */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-25 blur-2xl"
                        style={{
                          background:
                            'radial-gradient(circle, #D6249F 0%, #FD5949 55%, #FDF497 100%)',
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-14 -left-12 w-36 h-36 rounded-full opacity-20 blur-2xl"
                        style={{
                          background:
                            'radial-gradient(circle, #285AEB 0%, #D6249F 75%, transparent 100%)',
                        }}
                      />
                      {/* Top Instagram hairline accent */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                        style={{
                          background:
                            'linear-gradient(90deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%)',
                        }}
                      />

                      <span className="relative z-10 inline-flex items-center gap-1.5 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] text-ink-muted bg-white/85 border border-hairline px-2.5 py-1 rounded-full mb-3 sm:mb-4">
                        <Sparkles className="w-3 h-3 text-[#DD2A7B]" />
                        <span>Easter Egg</span>
                      </span>

                      <div className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white border border-white shadow-[0_10px_28px_-10px_rgba(221,42,123,0.38),0_0_0_1px_rgba(221,42,123,0.14)] flex items-center justify-center mb-3 sm:mb-4">
                        <InstagramBrandIcon className="w-6 h-6 sm:w-7 sm:h-7" />
                      </div>

                      <p className="relative z-10 font-display text-lg sm:text-xl lg:text-2xl font-bold text-ink tracking-[-0.025em] leading-tight">
                        Follow me on Instagram
                      </p>

                      <p className="relative z-10 font-mono text-xs sm:text-[13px] font-semibold text-[#C13584] mt-1">
                        {INSTAGRAM_HANDLE}
                      </p>

                      {/* 3-second countdown bar */}
                      <div className="relative z-10 w-full max-w-[190px] mt-4 sm:mt-5">
                        <p className="font-mono text-[10px] sm:text-[11px] text-ink-muted mb-1.5 tabular-nums">
                          Redirecting in {countdown}s…
                        </p>
                        <div className="h-1.5 w-full rounded-full bg-zinc-900/10 overflow-hidden">
                          {flipped && (
                            <motion.div
                              key="ig-timer-bar"
                              initial={{ scaleX: 1 }}
                              animate={{ scaleX: 0 }}
                              transition={{
                                duration: REDIRECT_SECONDS,
                                ease: 'linear',
                              }}
                              className="h-full w-full origin-left rounded-full"
                              style={{
                                background:
                                  'linear-gradient(90deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%)',
                              }}
                            />
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setFlipped(false);
                        }}
                        className="relative z-10 mt-3.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted hover:text-ink underline underline-offset-4 transition-colors"
                      >
                        Tap to stay
                      </button>
                    </div>
                  </div>
                </motion.div>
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
            {/* Sculptural, kinetic Anime.js animated name */}
            <h1
              ref={nameRef}
              aria-label={`${FIRST_NAME} ${LAST_NAME}.`}
              className="font-display text-[2.65rem] sm:text-6xl lg:text-[4.65rem] font-bold text-ink leading-[0.98] tracking-[-0.04em] mb-4 lg:mb-6 [perspective:700px]"
            >
              <span
                aria-hidden="true"
                className="block overflow-hidden pb-[0.14em] -mb-[0.14em]"
              >
                {FIRST_NAME.split('').map((char, idx) => (
                  <span
                    key={`first-${idx}`}
                    data-hero-char
                    data-hero-line="first"
                    style={{
                      opacity: 0,
                      transform: 'translateY(118%) rotateX(-34deg)',
                    }}
                    className="inline-block origin-bottom will-change-transform"
                  >
                    {char}
                  </span>
                ))}
              </span>
              <span
                aria-hidden="true"
                className="block overflow-hidden pb-[0.16em] -mb-[0.16em]"
              >
                {LAST_NAME.split('').map((char, idx) => (
                  <span
                    key={`last-${idx}`}
                    data-hero-char
                    data-hero-line="last"
                    style={{
                      opacity: 0,
                      transform: 'translateY(118%) rotateX(-34deg)',
                      color: lastNameLetterColor(idx, lastTotal),
                    }}
                    className="inline-block origin-bottom will-change-transform"
                  >
                    {char}
                  </span>
                ))}
                <span
                  data-hero-char
                  data-hero-dot
                  style={{
                    opacity: 0,
                    transform: 'scale(0) translateY(30%)',
                    color: lastNameLetterColor(lastTotal - 1, lastTotal),
                  }}
                  className="inline-block origin-bottom will-change-transform"
                >
                  .
                </span>
              </span>
            </h1>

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
                Résumé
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
