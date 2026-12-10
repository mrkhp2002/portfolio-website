import { useEffect, useLayoutEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  SCROLL_SPEED,
  ScrollSmoother,
  ScrollTrigger,
  scrollToTarget,
} from './lib/smoothScroll';
import { ScrollProgress } from './components/ScrollProgress';
import { TopScrollDragEdge } from './components/TopScrollDragEdge';
import { ChristmasSnow } from './components/ChristmasSnow';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  // Skip the loading sequence entirely for users who prefer reduced motion
  const [skipIntro] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [loading, setLoading] = useState(!skipIntro);
  const [revealed, setRevealed] = useState(skipIntro);

  useLayoutEffect(() => {
    // Always start cleanly at the Hero section on load / refresh (desktop & mobile)
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }
    window.scrollTo(0, 0);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.9,
      speed: SCROLL_SPEED,
      effects: true,
      effectsPadding: 140,
      smoothTouch: 0.42,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);

    // Keep ScrollTrigger / ScrollSmoother height synchronized when content height changes
    const contentEl = document.getElementById('smooth-content');
    let resizeTimeout: number | undefined;
    const resizeObserver = contentEl
      ? new ResizeObserver(() => {
          window.clearTimeout(resizeTimeout);
          resizeTimeout = window.setTimeout(() => {
            ScrollTrigger.refresh();
          }, 180);
        })
      : null;

    if (contentEl && resizeObserver) {
      resizeObserver.observe(contentEl);
    }

    return () => {
      window.clearTimeout(resizeTimeout);
      resizeObserver?.disconnect();
      smoother.kill();
    };
  }, []);

  // Route same-page anchor links smoothly through ScrollSmoother without locking a hash in the URL
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.length < 1) return;
      if (href === '#' || href === '#home' || document.querySelector(href)) {
        e.preventDefault();
        scrollToTarget(href);
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Fixed elements live OUTSIDE #smooth-wrapper per GSAP ScrollSmoother architecture */}
      <ScrollProgress />
      <TopScrollDragEdge />
      <Navbar ready={revealed} />
      <ChristmasSnow />

      <div id="smooth-wrapper" className="bg-paper text-ink">
        <div id="smooth-content" className="min-h-screen pt-20">
          <main>
            <Hero ready={revealed} />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Education />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>

      {/* Anime.js loading screen — sits above everything until the curtain parts */}
      {loading && (
        <Preloader
          onReveal={() => setRevealed(true)}
          onFinish={() => setLoading(false)}
        />
      )}
    </MotionConfig>
  );
}
