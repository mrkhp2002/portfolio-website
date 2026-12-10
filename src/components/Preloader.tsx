import { useEffect, useId, useRef } from 'react';
import { createTimeline, stagger } from 'animejs';
import { profile } from '../data/portfolio';
import { setScrollPaused } from '../lib/smoothScroll';

interface PreloaderProps {
  /** Fired as the curtain starts opening so the Hero entrance can begin underneath it */
  onReveal: () => void;
  /** Fired once the curtain has fully left the screen (safe to unmount) */
  onFinish: () => void;
}

const NAME_LINES = ['Kanchana', 'Piyasekara.'] as const;
const INTRO_MS = 1900;

// Per-letter colour ramp (graphite -> silver) that matches the Hero's gradient name.
// background-clip:text can't paint through inline-block letters, so we interpolate instead.
function letterColor(index: number, total: number): string {
  const t = total <= 1 ? 0 : index / (total - 1);
  const from = [0x18, 0x18, 0x1b];
  const to = [0x52, 0x52, 0x5b];
  const [r, g, b] = from.map((start, i) =>
    Math.round(start + (to[i] - start) * t)
  );
  return `rgb(${r}, ${g}, ${b})`;
}

function waitForAssets(): Promise<void> {
  const fonts: Promise<unknown> =
    document.fonts?.ready ?? Promise.resolve();

  const image = new Image();
  image.src = profile.profilePhoto;
  const portrait: Promise<unknown> =
    typeof image.decode === 'function'
      ? image.decode().catch(() => undefined)
      : Promise.resolve();

  const safetyTimeout = new Promise<void>((resolve) =>
    window.setTimeout(resolve, 4500)
  );

  return Promise.race([
    Promise.all([fonts, portrait]).then(() => undefined),
    safetyTimeout,
  ]);
}

export function Preloader({ onReveal, onFinish }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const topPanelRef = useRef<HTMLDivElement>(null);
  const bottomPanelRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const monogramRef = useRef<HTMLDivElement>(null);
  const shineRef = useRef<HTMLSpanElement>(null);
  const roleRef = useRef<HTMLParagraphElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const orbRefs = useRef<Array<HTMLDivElement | null>>([]);
  const gradientId = useId();

  // Keep latest callbacks without re-running the animation effect
  const revealRef = useRef(onReveal);
  const finishRef = useRef(onFinish);
  revealRef.current = onReveal;
  finishRef.current = onFinish;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setScrollPaused(true);

    const letters = root.querySelectorAll<HTMLElement>('[data-loader-letter]');
    const counterState = { value: 0 };

    const writeCounter = () => {
      if (counterRef.current) {
        counterRef.current.textContent = String(
          Math.round(counterState.value)
        ).padStart(3, '0');
      }
    };

    // ---------- INTRO ----------
    const intro = createTimeline({
      defaults: { ease: 'outExpo' },
      onComplete: () => {
        if (cancelled) return;
        waitForAssets().then(() => {
          if (!cancelled) runExit();
        });
      },
    });

    // Ambient orbs gently bloom
    orbRefs.current.forEach((orb, idx) => {
      if (!orb) return;
      intro.add(
        orb,
        {
          opacity: [0, 1],
          scale: [0.7, 1],
          duration: 1600,
          ease: 'outCubic',
        },
        idx * 180
      );
    });

    // Corner meta + role line settle in
    if (metaRef.current) {
      intro.add(
        metaRef.current,
        { opacity: [0, 1], translateY: [8, 0], duration: 700 },
        150
      );
    }

    // Monogram pops in with a soft overshoot
    if (monogramRef.current) {
      intro.add(
        monogramRef.current,
        {
          opacity: [0, 1],
          scale: [0.55, 1],
          rotate: [-10, 0],
          duration: 900,
          ease: 'outBack(1.6)',
        },
        120
      );
    }

    // Progress ring draws itself around the monogram
    if (ringRef.current) {
      intro.add(
        ringRef.current,
        {
          strokeDashoffset: [1, 0],
          duration: INTRO_MS - 250,
          ease: 'inOutQuart',
        },
        200
      );
    }

    // One-time glass shine sweeps across the monogram
    if (shineRef.current) {
      intro.add(
        shineRef.current,
        {
          translateX: ['-120%', '420%'],
          duration: 900,
          ease: 'inOutQuad',
        },
        900
      );
    }

    // Name rises letter-by-letter from behind a mask
    intro.add(
      letters,
      {
        translateY: ['115%', '0%'],
        opacity: [0, 1],
        duration: 900,
        delay: stagger(34),
        ease: 'outExpo',
      },
      420
    );

    if (roleRef.current) {
      intro.add(
        roleRef.current,
        { opacity: [0, 1], translateY: [10, 0], duration: 750 },
        1050
      );
    }

    // Progress bar + counter share the same clock
    if (barRef.current) {
      intro.add(
        barRef.current,
        { scaleX: [0, 1], duration: INTRO_MS - 200, ease: 'inOutQuart' },
        200
      );
    }
    intro.add(
      counterState,
      {
        value: [0, 100],
        duration: INTRO_MS - 200,
        ease: 'inOutQuart',
        onUpdate: writeCounter,
      },
      200
    );

    // ---------- EXIT ----------
    let exit: ReturnType<typeof createTimeline> | null = null;

    function runExit() {
      if (cancelled) return;
      counterState.value = 100;
      writeCounter();

      exit = createTimeline({
        onComplete: () => {
          if (cancelled) return;
          document.body.style.overflow = previousOverflow;
          setScrollPaused(false);
          finishRef.current();
        },
      });

      if (contentRef.current) {
        exit.add(
          contentRef.current,
          {
            opacity: [1, 0],
            translateY: [0, -22],
            scale: [1, 1.04],
            duration: 480,
            ease: 'inCubic',
          },
          0
        );
      }

      if (topPanelRef.current) {
        exit.add(
          topPanelRef.current,
          {
            translateY: ['0%', '-101%'],
            duration: 900,
            ease: 'inOutExpo',
          },
          340
        );
      }
      if (bottomPanelRef.current) {
        exit.add(
          bottomPanelRef.current,
          {
            translateY: ['0%', '101%'],
            duration: 900,
            ease: 'inOutExpo',
          },
          340
        );
      }

      // Start the Hero entrance just as the curtain begins to part
      exit.call(() => {
        if (!cancelled) revealRef.current();
      }, 560);
    }

    return () => {
      cancelled = true;
      intro.revert();
      exit?.revert();
      document.body.style.overflow = previousOverflow;
      setScrollPaused(false);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading Kanchana Piyasekara's portfolio"
      className="fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Split curtain halves — plain paper, no borders, so there is no visible seam before they part */}
      <div
        ref={topPanelRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-paper will-change-transform"
      />
      <div
        ref={bottomPanelRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-paper will-change-transform"
      />

      {/* Content layer that fades before the curtain parts */}
      <div
        ref={contentRef}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 will-change-transform"
      >
        {/* Subtle blueprint grid + ambient orbs */}
        <div
          className="pointer-events-none absolute inset-0 tech-grid [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_72%)]"
          aria-hidden="true"
        />
        <div
          ref={(el) => {
            orbRefs.current[0] = el;
          }}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute -top-20 right-[18%] w-[420px] h-[300px] rounded-full theme-orb-1 blur-3xl"
          aria-hidden="true"
        />
        <div
          ref={(el) => {
            orbRefs.current[1] = el;
          }}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute bottom-[-4rem] left-[12%] w-[360px] h-[280px] rounded-full theme-orb-2 blur-3xl"
          aria-hidden="true"
        />

        {/* Top-left / top-right meta */}
        <div
          ref={metaRef}
          style={{ opacity: 0 }}
          className="absolute top-6 inset-x-6 sm:top-8 sm:inset-x-10 flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-ink-muted"
        >
          <span>Portfolio</span>
          <span>{new Date().getFullYear()}</span>
        </div>

        {/* Monogram inside a self-drawing progress ring */}
        <div className="relative w-[116px] h-[116px] sm:w-[132px] sm:h-[132px] mb-9 sm:mb-10">
          <svg
            viewBox="0 0 120 120"
            className="absolute inset-0 w-full h-full -rotate-90"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#18181B" />
                <stop offset="100%" stopColor="#71717A" />
              </linearGradient>
            </defs>
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="rgba(24,24,27,0.09)"
              strokeWidth="1.5"
            />
            <circle
              ref={ringRef}
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="2"
              strokeLinecap="round"
              pathLength={1}
              style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
            />
          </svg>

          <div
            ref={monogramRef}
            style={{ opacity: 0 }}
            className="absolute inset-[22px] sm:inset-[26px] rounded-[1.35rem] liquid-glass-btn-primary overflow-hidden flex items-center justify-center"
          >
            <img
              src="/images/kanchana-mark-white.png"
              alt=""
              aria-hidden="true"
              className="relative z-10 h-8 sm:h-9 w-auto object-contain select-none translate-x-[1px]"
            />
            <span
              ref={shineRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
              style={{ transform: 'translateX(-120%)' }}
            />
          </div>
        </div>

        {/* Name — masked per-letter rise */}
        <div className="font-display font-bold text-ink text-center leading-[0.98] tracking-[-0.04em] text-[2.6rem] sm:text-6xl">
          {NAME_LINES.map((line) => (
            <span
              key={line}
              className="block overflow-hidden pb-[0.12em] -mb-[0.12em]"
            >
              {line.split('').map((char, charIdx, chars) => (
                <span
                  key={`${line}-${charIdx}`}
                  data-loader-letter
                  style={{
                    transform: 'translateY(115%)',
                    opacity: 0,
                    color:
                      line === NAME_LINES[1]
                        ? letterColor(charIdx, chars.length)
                        : undefined,
                  }}
                  className="inline-block will-change-transform"
                >
                  {char}
                </span>
              ))}
            </span>
          ))}
        </div>

        <p
          ref={roleRef}
          style={{ opacity: 0 }}
          className="mt-5 sm:mt-6 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-ink-secondary text-center"
        >
          Project Management <span className="text-ink-muted">·</span> Business Analysis
        </p>

        {/* Progress bar + counter */}
        <div className="absolute bottom-8 sm:bottom-10 inset-x-6 sm:inset-x-10 max-w-md mx-auto">
          <div className="flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-ink-muted mb-2.5">
            <span>Loading portfolio</span>
            <span ref={counterRef} className="tabular-nums text-ink font-semibold">
              000
            </span>
          </div>
          <div className="h-[2px] w-full rounded-full bg-zinc-900/10 overflow-hidden">
            <div
              ref={barRef}
              style={{ transform: 'scaleX(0)' }}
              className="h-full w-full origin-left rounded-full theme-gradient-bar"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
