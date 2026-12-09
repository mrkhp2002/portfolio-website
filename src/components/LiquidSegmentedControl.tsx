import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface LiquidSegmentedControlProps<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
  size?: 'sm' | 'md';
  className?: string;
}

interface PillRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function LiquidSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = 'md',
  className = '',
}: LiquidSegmentedControlProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [rect, setRect] = useState<PillRect | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [gelPulseKey, setGelPulseKey] = useState(0);
  const prevValueRef = useRef<T>(value);

  const measureActive = useCallback(() => {
    const activeIndex = options.indexOf(value);
    const btn = buttonRefs.current[activeIndex];
    if (!btn) return;
    setRect({
      x: btn.offsetLeft,
      y: btn.offsetTop,
      width: btn.offsetWidth,
      height: btn.offsetHeight,
    });
  }, [options, value]);

  useLayoutEffect(() => {
    measureActive();
    if (prevValueRef.current !== value) {
      setHasAnimated(true);
      setGelPulseKey((k) => k + 1);
      prevValueRef.current = value;
    }
  }, [measureActive, value]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const ro = new ResizeObserver(() => {
      measureActive();
    });
    ro.observe(container);
    // Re-measure once fonts settle
    if (document.fonts?.ready) {
      document.fonts.ready.then(measureActive);
    }
    return () => ro.disconnect();
  }, [measureActive]);

  const paddingClass =
    size === 'sm' ? 'px-3.5 py-1.5 text-xs' : 'px-4 py-1.5 text-xs';

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`relative inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full liquid-glass-pill ${className}`}
    >
      {/* Smooth local-space liquid-gel active pill (immune to ScrollSmoother matrix3d) */}
      {rect && (
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{
            x: rect.x,
            y: rect.y,
            width: rect.width,
            height: rect.height,
          }}
          transition={
            hasAnimated
              ? {
                  type: 'spring',
                  stiffness: 230,
                  damping: 22,
                  mass: 1.05,
                }
              : { duration: 0 }
          }
          className="pointer-events-none absolute top-0 left-0 z-0 will-change-transform"
        >
          {/* Viscous liquid-gel stretch & squash shell */}
          <motion.div
            key={gelPulseKey}
            initial={
              gelPulseKey > 0 ? { scaleX: 1, scaleY: 1 } : false
            }
            animate={
              gelPulseKey > 0
                ? {
                    scaleX: [1, 1.13, 0.96, 1.02, 1],
                    scaleY: [1, 0.89, 1.04, 0.99, 1],
                  }
                : { scaleX: 1, scaleY: 1 }
            }
            transition={{
              duration: 0.56,
              times: [0, 0.28, 0.58, 0.82, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-zinc-700/94 via-zinc-900/95 to-zinc-950/95 border border-white/25 ring-1 ring-zinc-900/80 shadow-[0_1px_1px_rgba(255,255,255,0.45)_inset,0_-1px_1px_rgba(255,255,255,0.16)_inset,0_10px_22px_-6px_rgba(24,24,27,0.45),0_3px_8px_-2px_rgba(24,24,27,0.28)]"
          >
            {/* Curved top liquid specular glare */}
            <span className="pointer-events-none absolute inset-x-[8%] top-[1px] h-[52%] rounded-full bg-gradient-to-b from-white/38 via-white/12 to-transparent" />
            {/* Bottom internal refraction bounce */}
            <span className="pointer-events-none absolute inset-x-[16%] bottom-[1px] h-[1px] bg-gradient-to-r from-transparent via-white/38 to-transparent" />
          </motion.div>
        </motion.div>
      )}

      {options.map((option, idx) => {
        const active = value === option;
        return (
          <button
            key={option}
            ref={(el) => {
              buttonRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option)}
            className={`relative z-10 rounded-full font-semibold transition-colors duration-300 select-none ${paddingClass} ${
              active
                ? 'text-white'
                : 'text-ink-secondary hover:text-ink'
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
