import { useEffect, useRef, useState } from 'react';

// Scroll-linked background: the AI chip starts exploded at the top of the page and
// assembles as the visitor scrolls down. Desktop only (min-width 1024px); it is fully
// off on phones/tablets and for visitors who prefer reduced motion (no frames are loaded).
const FRAME_COUNT = 30;
const frameUrl = (i: number) => `/chip-frames/chip-${String(i).padStart(2, '0')}.webp`;
const DESKTOP_QUERY = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

const ScrollChipBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      return;
    }
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const images: (HTMLImageElement | null)[] = Array(FRAME_COUNT).fill(null);
    let current = 0; // smoothed progress 0..1
    let drawn = -1;
    let raf = 0;
    let stopped = false;

    const scrollProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };

    const drawFrame = (img: HTMLImageElement, alpha: number) => {
      const cw = canvas.width;
      const ch = canvas.height;
      // "contain" fit, slightly inset so the chip never touches the edges
      const scale = Math.min(cw / img.width, ch / img.height) * 0.95;
      const w = img.width * scale;
      const h = img.height * scale;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    };

    const draw = (p: number) => {
      const f = p * (FRAME_COUNT - 1);
      const i = Math.floor(f);
      const t = f - i;
      const a = images[i];
      if (!a) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawFrame(a, 1);
      // Cross-fade into the next frame so 30 frames feel continuous over a long scroll
      const b = images[Math.min(i + 1, FRAME_COUNT - 1)];
      if (b && t > 0.001) drawFrame(b, t);
      ctx.globalAlpha = 1;
      drawn = p;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      draw(current);
    };

    const tick = () => {
      if (stopped) return;
      const target = scrollProgress();
      // Ease toward the scroll position so the chip glides instead of jumping
      current += (target - current) * 0.1;
      if (Math.abs(target - current) < 0.0005) current = target;
      if (Math.abs(current - drawn) > 0.0002) draw(current);
      raf = requestAnimationFrame(tick);
    };

    // Load the first frame first so the page shows something immediately, then the rest
    const load = (i: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          images[i] = img;
          resolve();
        };
        img.onerror = () => resolve();
        img.src = frameUrl(i);
      });

    current = scrollProgress();
    resize();
    window.addEventListener('resize', resize);
    load(0).then(() => {
      if (stopped) return;
      draw(current);
      setVisible(true);
      raf = requestAnimationFrame(tick);
      for (let i = 1; i < FRAME_COUNT; i++) load(i);
    });

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <canvas
        ref={canvasRef}
        className="h-full w-full transition-opacity duration-1000"
        style={{
          opacity: visible ? 0.36 : 0,
          // Fade the frame edges into the page background so no rectangle is visible
          WebkitMaskImage: 'radial-gradient(ellipse 55% 60% at 50% 50%, #000 55%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 55% 60% at 50% 50%, #000 55%, transparent 100%)',
        }}
      />
    </div>
  );
};

export default ScrollChipBackground;
