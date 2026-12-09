import { useEffect, useRef } from 'react';
import { gsap } from '../lib/smoothScroll';

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const barEl = barRef.current;
    if (!barEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        barEl,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#smooth-content',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.35,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      className="fixed top-0 inset-x-0 z-50 h-[3px] pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        style={{ transform: 'scaleX(0)' }}
        className="h-full origin-left theme-gradient-bar shadow-[0_0_12px_rgba(var(--t-accent-rgb),0.55)] will-change-transform"
      />
    </div>
  );
}
