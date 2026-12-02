import { useEffect, useRef, useState } from 'react';

// Scroll-linked background: the AI chip starts exploded at the top of the page and
// assembles as the visitor scrolls down. Runs on all screen sizes; phones (under 1024px)
// load a lighter, centre-cropped frame set. Off for visitors who prefer reduced motion.
const FRAME_COUNT = 30;
const MOBILE_MAX = 1023;
const frameUrl = (i: number, mobile: boolean) =>
  `/chip-frames/${mobile ? 'm/' : ''}chip-${String(i).padStart(2, '0')}.webp`;
const MOTION_QUERY = '(prefers-reduced-motion: no-preference)';

const ScrollChipBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia(MOTION_QUERY);
    const small = window.matchMedia(`(max-width: ${MOBILE_MAX}px)`);
    const update = () => {
      setEnabled(motion.matches);
      setMobile(small.matches);
    };
    update();
    motion.addEventListener('change', update);
    small.addEventListener('change', update);
    return () => {
      motion.removeEventListener('change', update);
      small.removeEventListener('change', update);
    };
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
    let lastW = 0;
    let lastH = 0;

    const scrollProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };

    const drawFrame = (img: HTMLImageElement, alpha: number) => {
      const cw = canvas.width;
      const ch = canvas.height;
      // Desktop: "contain", slightly inset. Phones: the frames are already centre-cropped,
      // so fit them to the width and keep the chip a readable size in a tall screen.
      const scale = mobile
        ? Math.min(cw / img.width, (ch * 0.6) / img.height) * 0.98
        : Math.min(cw / img.width, ch / img.height) * 0.95;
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
      const w = window.innerWidth;
      const h = window.innerHeight;
      // Phone browsers resize the viewport when the address bar shows or hides; ignore
      // those small height changes so the canvas does not flicker while scrolling.
      if (w === lastW && Math.abs(h - lastH) < 120) return;
      lastW = w;
      lastH = h;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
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
        img.src = frameUrl(i, mobile);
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
  }, [enabled, mobile]);

  if (!enabled) return null;

  const mask = mobile
    ? 'radial-gradient(ellipse 70% 42% at 50% 50%, #000 55%, transparent 100%)'
    : 'radial-gradient(ellipse 55% 60% at 50% 50%, #000 55%, transparent 100%)';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <canvas
        ref={canvasRef}
        className="h-full w-full transition-opacity duration-1000"
        style={{
          opacity: visible ? (mobile ? 0.3 : 0.36) : 0,
          // Fade the frame edges into the page background so no rectangle is visible
          WebkitMaskImage: mask,
          maskImage: mask,
        }}
      />
    </div>
  );
};

export default ScrollChipBackground;
