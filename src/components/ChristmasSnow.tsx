import { useEffect, useRef } from 'react';
import { ScrollSmoother } from '../lib/smoothScroll';

interface Snowflake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  alpha: number;
  crystal: boolean;
  angle: number;
  spin: number;
}

/**
 * Festive winter snowfall canvas overlay tuned for a light Titanium Mono canvas:
 * uses cool frost-blue rims with crisp white cores so flakes read clearly over both
 * light paper sections and photography without obstructing text or interactions.
 */
export function ChristmasSnow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes: Snowflake[] = [];
    let rafId = 0;

    const makeFlake = (randomY: boolean): Snowflake => {
      const layer = Math.random();
      const isForeground = layer > 0.72;
      const isCrystal = layer > 0.78;
      const r = isCrystal
        ? 4.4 + Math.random() * 3.8
        : isForeground
          ? 2.8 + Math.random() * 2.4
          : 1.5 + Math.random() * 2.0;

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -14 - Math.random() * 40,
        r,
        vy: isForeground
          ? 0.55 + Math.random() * 0.65
          : 0.28 + Math.random() * 0.42,
        vx: (Math.random() - 0.5) * 0.28,
        swayAmp: 0.35 + Math.random() * 0.85,
        swayFreq: 0.008 + Math.random() * 0.014,
        phase: Math.random() * Math.PI * 2,
        alpha: isForeground
          ? 0.58 + Math.random() * 0.3
          : 0.34 + Math.random() * 0.28,
        crystal: isCrystal,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.012,
      };
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 46 : 76;
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => makeFlake(true));
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(makeFlake(true));
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    const drawCrystal = (f: Snowflake) => {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.angle);
      ctx.globalAlpha = f.alpha;

      // Soft frost aura for visibility on light backgrounds
      ctx.strokeStyle = 'rgba(125, 168, 214, 0.78)';
      ctx.lineWidth = Math.max(1.05, f.r * 0.19);
      ctx.lineCap = 'round';

      const arm = f.r;
      const branchPos = arm * 0.58;
      const branchLen = arm * 0.34;

      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const theta = (i * Math.PI) / 3;
        const cos = Math.cos(theta);
        const sin = Math.sin(theta);

        ctx.moveTo(0, 0);
        ctx.lineTo(cos * arm, sin * arm);

        const bx = cos * branchPos;
        const by = sin * branchPos;
        const left = theta - 0.65;
        const right = theta + 0.65;
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(left) * branchLen, by + Math.sin(left) * branchLen);
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(right) * branchLen, by + Math.sin(right) * branchLen);
      }
      ctx.stroke();

      // Bright snow core dot
      ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(1.1, f.r * 0.22), 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawSoftFlake = (f: Snowflake) => {
      ctx.save();
      ctx.globalAlpha = f.alpha;

      // Cool frost ring + luminous white core so flakes read smoothly over light paper and dark photos
      const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.45);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
      grad.addColorStop(0.45, 'rgba(186, 214, 242, 0.85)');
      grad.addColorStop(0.8, 'rgba(130, 170, 214, 0.35)');
      grad.addColorStop(1, 'rgba(130, 170, 214, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r * 1.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    resize();

    const renderFrame = (stepMotion: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const smoother = ScrollSmoother.get();
      const scrollVelocity = smoother ? smoother.getVelocity() : 0;
      const scrollNudge = Math.max(-1.6, Math.min(2.2, -scrollVelocity / 900));

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        if (stepMotion) {
          f.phase += f.swayFreq;
          f.angle += f.spin;
          f.x += f.vx + Math.sin(f.phase) * f.swayAmp;
          f.y += f.vy + scrollNudge * (f.r / 5.5);

          if (f.y > height + 16) {
            flakes[i] = makeFlake(false);
            continue;
          }
          if (f.y < -60) {
            f.y = height + 10;
          }
          if (f.x > width + 16) f.x = -14;
          else if (f.x < -16) f.x = width + 14;
        }

        if (f.crystal) {
          drawCrystal(f);
        } else {
          drawSoftFlake(f);
        }
      }
    };

    if (prefersReducedMotion) {
      renderFrame(false);
    } else {
      const loop = () => {
        renderFrame(true);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[45] pointer-events-none select-none"
    />
  );
}
