import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export { gsap, ScrollTrigger, ScrollSmoother };

export function scrollToTarget(target: string | number) {
  const smoother = ScrollSmoother.get();

  if (target === 0 || target === '#home' || target === '#') {
    if (smoother) {
      smoother.scrollTo(0, true);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }

  if (typeof target === 'string') {
    const el = document.querySelector(target);
    if (!el) return;
    if (smoother) {
      smoother.scrollTo(el, true, 'top 84px');
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return;
  }

  if (smoother) {
    smoother.scrollTo(target, true);
  } else {
    window.scrollTo({ top: target, behavior: 'smooth' });
  }
}

export function setScrollPaused(paused: boolean) {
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
