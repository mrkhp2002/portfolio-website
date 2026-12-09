import { useEffect, useLayoutEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  ScrollSmoother,
  ScrollTrigger,
  scrollToTarget,
} from './lib/smoothScroll';
import { ScrollProgress } from './components/ScrollProgress';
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
  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.15,
      effects: true,
      smoothTouch: 0.1,
      ignoreMobileResize: true,
    });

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

    // Handle initial hash navigation on page load
    if (window.location.hash) {
      const hash = window.location.hash;
      window.setTimeout(() => {
        scrollToTarget(hash);
      }, 80);
    }

    return () => {
      window.clearTimeout(resizeTimeout);
      resizeObserver?.disconnect();
      smoother.kill();
    };
  }, []);

  // Route same-page anchor links smoothly through ScrollSmoother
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
        window.history.replaceState(null, '', href === '#' ? '#home' : href);
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Fixed elements live OUTSIDE #smooth-wrapper per GSAP ScrollSmoother architecture */}
      <ScrollProgress />
      <Navbar />

      <div id="smooth-wrapper" className="bg-paper text-ink">
        <div id="smooth-content" className="min-h-screen pt-20">
          <main>
            <Hero />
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
    </MotionConfig>
  );
}
