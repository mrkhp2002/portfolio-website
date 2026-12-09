import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export { gsap, ScrollTrigger, ScrollSmoother };

export const SCROLL_SPEED = 0.94;

let activeScrollTween: gsap.core.Tween | null = null;
let detachInterruptListeners: (() => void) | null = null;

function cancelActiveScroll() {
  if (activeScrollTween) {
    activeScrollTween.kill();
    activeScrollTween = null;
  }
  if (detachInterruptListeners) {
    detachInterruptListeners();
    detachInterruptListeners = null;
  }
}

export function scrollToTarget(target: string | number) {
  cancelActiveScroll();

  const smoother = ScrollSmoother.get();
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  let targetY = 0;

  if (target === 0 || target === '#home' || target === '#') {
    targetY = 0;
  } else if (typeof target === 'number') {
    targetY = Math.max(0, target);
  } else if (typeof target === 'string') {
    const el = document.querySelector(target);
    if (!el) return;
    if (smoother) {
      targetY = Math.max(0, smoother.offset(el, 'top 84px'));
    } else {
      const rect = el.getBoundingClientRect();
      targetY = Math.max(0, window.scrollY + rect.top - 84);
    }
  }

  const scrollSpeed = smoother ? SCROLL_SPEED : 1;

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  // Convert ScrollSmoother content offset into native window.scrollY coordinates
  const nativeTargetY = Math.min(maxScroll, targetY / scrollSpeed);

  if (prefersReducedMotion) {
    window.scrollTo(0, nativeTargetY);
    smoother?.scrollTop(targetY);
    return;
  }

  const startY = window.scrollY;
  const distance = Math.abs(nativeTargetY - startY);
  if (distance < 4) return;

  // Unhurried, silky S-curve duration scaled smoothly by travel distance (1.25s - 2.6s)
  const duration = Math.min(2.6, Math.max(1.25, 1.05 + distance / 3600));
  const proxy = { y: startY };

  // Let the user take back control instantly if they scroll manually mid-glide
  const onUserInterrupt = () => cancelActiveScroll();
  const onKeyInterrupt = (e: KeyboardEvent) => {
    if (
      ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Space', 'Home', 'End'].includes(
        e.code
      )
    ) {
      cancelActiveScroll();
    }
  };

  window.addEventListener('wheel', onUserInterrupt, { passive: true });
  window.addEventListener('touchstart', onUserInterrupt, { passive: true });
  window.addEventListener('keydown', onKeyInterrupt, { passive: true });
  detachInterruptListeners = () => {
    window.removeEventListener('wheel', onUserInterrupt);
    window.removeEventListener('touchstart', onUserInterrupt);
    window.removeEventListener('keydown', onKeyInterrupt);
  };

  activeScrollTween = gsap.to(proxy, {
    y: nativeTargetY,
    duration,
    ease: 'power3.inOut',
    onUpdate: () => {
      window.scrollTo(0, proxy.y);
    },
    onComplete: () => {
      window.scrollTo(0, nativeTargetY);
      cancelActiveScroll();
    },
  });
}

export function setScrollPaused(paused: boolean) {
  if (paused) cancelActiveScroll();
  const smoother = ScrollSmoother.get();
  if (smoother) {
    smoother.paused(paused);
  }
}

let refreshTimer: number | undefined;

export function refreshScrollSmoother(delayMs = 380) {
  window.clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(() => {
    ScrollTrigger.refresh();
  }, delayMs);
}
