import { useEffect, useRef } from 'react';
import { ScrollSmoother } from '../lib/smoothScroll';

/**
 * Progressive top scroll-edge canopy that activates while scrolling down:
 * - Dissolves content cleanly above and directly behind the floating Liquid Glass navbar
 *   using a 3-tier masked progressive blur (Android Chrome & iOS Safari safe — no overflow:hidden).
 * - Reacts elastically to downward scroll velocity so the frosted top mist & subtle drag wake
 *   stretch downward as if the page is smoothly dragging out from above.
 */
export function TopScrollDragEdge() {
  const rootRef = useRef<HTMLDivElement>(null);
  const blurLayerRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const wakeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const blurLayer = blurLayerRef.current;
    const veil = veilRef.current;
    const wake = wakeRef.current;
    if (!root || !blurLayer || !veil || !wake) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId = 0;
    let lastY = window.scrollY;
    let lastTime = performance.now();
    let currentPresence = 0;
    let currentDrag = 0;
    let targetDrag = 0;

    const applyStyles = (presence: number, drag: number) => {
      const clampedPresence = Math.max(0, Math.min(1, presence));
      blurLayer.style.opacity = clampedPresence.toFixed(3);

      // Elastic downward stretch while scrolling down; slight tuck when scrolling up
      const stretch = prefersReducedMotion ? 1 : 1 + drag * 0.42;
      veil.style.opacity = (clampedPresence * (0.94 + Math.max(0, drag) * 0.06)).toFixed(3);
      veil.style.transform = `scaleY(${stretch.toFixed(4)})`;

      // Subtle trailing drag-wake shadow ribbon visible while actively pulling downward
      const wakeStrength = prefersReducedMotion
        ? 0
        : clampedPresence * Math.max(0, drag);
      wake.style.opacity = (wakeStrength * 0.9).toFixed(3);
      wake.style.transform = `translateY(${(wakeStrength * 14).toFixed(2)}px) scaleY(${(
        1 +
        wakeStrength * 0.55
      ).toFixed(4)})`;
    };

    const tick = (now: number) => {
      const smoother = ScrollSmoother.get();
      const y = smoother ? smoother.scrollTop() : window.scrollY;
      const dt = Math.max(8, now - lastTime);
      lastTime = now;

      // Positive velocity = scrolling down (page moving up under navbar)
      const rawVelocity = smoother
        ? smoother.getVelocity()
        : ((y - lastY) / dt) * 1000;
      lastY = y;

      const targetPresence = Math.max(0, Math.min(1, (y - 6) / 48));

      if (prefersReducedMotion) {
        currentPresence = targetPresence;
        currentDrag = 0;
      } else {
        // Normalize downward velocity (~0..1400 px/s -> 0..1), allow slight negative tuck (-0.12) scrolling up
        const normalized = Math.max(-0.12, Math.min(1, rawVelocity / 1250));
        targetDrag = y > 10 ? normalized : 0;

        // Smooth spring-like damping (fast catch-up on pull, silky elastic settle on release)
        currentPresence += (targetPresence - currentPresence) * 0.22;
        const dragLerp = Math.abs(targetDrag) > Math.abs(currentDrag) ? 0.24 : 0.1;
        currentDrag += (targetDrag - currentDrag) * dragLerp;
      }

      applyStyles(currentPresence, currentDrag);

      const stillMoving =
        Math.abs(targetPresence - currentPresence) > 0.004 ||
        Math.abs(targetDrag - currentDrag) > 0.004 ||
        Math.abs(rawVelocity) > 8;

      if (stillMoving) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentPresence = targetPresence;
        currentDrag = 0;
        applyStyles(currentPresence, 0);
        rafId = 0;
      }
    };

    const kick = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Initial paint sync
    kick();

    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('wheel', kick, { passive: true });
    window.addEventListener('touchmove', kick, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', kick);
      window.removeEventListener('wheel', kick);
      window.removeEventListener('touchmove', kick);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-30 pointer-events-none select-none"
    >
      {/* 3-tier masked progressive optical blur (no overflow-hidden or transform on blurred layers for Android Chrome reliability) */}
      <div ref={blurLayerRef} style={{ opacity: 0 }}>
        <div className="top-drag-blur-1" />
        <div className="top-drag-blur-2" />
        <div className="top-drag-blur-3" />
      </div>

      {/* Velocity-elastic atmospheric paper-mist feather that stretches smoothly downward while scrolling */}
      <div
        ref={veilRef}
        style={{ opacity: 0, transform: 'scaleY(1)' }}
        className="top-drag-veil origin-top will-change-transform"
      />

      {/* Soft liquid drag-wake plume trailing beneath the navbar during active downward scrolling */}
      <div
        ref={wakeRef}
        style={{ opacity: 0, transform: 'translateY(0px) scaleY(1)' }}
        className="top-drag-wake origin-top will-change-transform"
      />
    </div>
  );
}
