import { useEffect, useRef } from 'react';
import { WORDMARK_PATHS, WORDMARK_VIEWBOX } from './Wordmark';

/**
 * The hero: the TAMO letters as windows onto falling jacaranda blossoms,
 * the trees that line Maputo's avenues every spring.
 * Pauses when off-screen or hidden; draws one still frame for reduced motion.
 */
const TONES = ['#8E7DB5', '#A493C7', '#7666A0', '#B9ABD6', '#6B5C8C', '#C8BCE0'];

function makePetal(w, h, scatter, bg) {
  const s = (0.6 + Math.random() * 0.9) * (bg ? 4.2 : Math.max(2.2, h / 26));
  return {
    x: Math.random() * w,
    y: scatter ? Math.random() * h : -s * 4 - Math.random() * h * 0.5,
    s,
    vy: (0.18 + Math.random() * 0.35) * (bg ? 1.6 : h / 120),
    sway: Math.random() * Math.PI * 2,
    swaySpeed: 0.008 + Math.random() * 0.012,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.03,
    tone: TONES[(Math.random() * TONES.length) | 0],
    alpha: bg ? 0.12 + Math.random() * 0.22 : 0.55 + Math.random() * 0.45,
  };
}

// On narrow screens the word is set on two lines, TA over MO, so the letters stay large.
const STACKED = { w: 314, h: 262, rows: [{ from: 0, to: 4, dx: 0, dy: 0 }, { from: 4, to: 7, dx: -306, dy: 142 }] };
const SINGLE = { w: WORDMARK_VIEWBOX.w, h: WORDMARK_VIEWBOX.h, rows: [{ from: 0, to: 7, dx: 0, dy: 0 }] };

function buildClip(layout) {
  const clip = new Path2D();
  for (const row of layout.rows) {
    const m = new DOMMatrix().translate(row.dx, row.dy);
    WORDMARK_PATHS.slice(row.from, row.to).forEach((d) => clip.addPath(new Path2D(d), m));
  }
  return clip;
}

export default function PetalField({ className = '', background = false, stacked = false }) {
  const canvasRef = useRef(null);
  const layout = stacked ? STACKED : SINGLE;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clip = buildClip(layout);

    let w = 0, h = 0, dpr = 1, petals = [], raf = 0, visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const count = background ? Math.round(Math.min(45, Math.max(14, (w * h) / 32000))) : Math.round(Math.min(140, Math.max(50, w / 7)));
      petals = Array.from({ length: count }, () => makePetal(w, h, true, background));
    };

    const drawPetal = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.tone;
      // A jacaranda flower seen from the side: a soft five-lobed bell.
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        ctx.ellipse(Math.cos(a) * p.s * 0.55, Math.sin(a) * p.s * 0.55, p.s * 0.62, p.s * 0.42, a, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.globalAlpha = p.alpha * 0.7;
      ctx.fillStyle = '#EDE7F6';
      ctx.beginPath();
      ctx.arc(0, 0, p.s * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const frame = (step) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (background) {
        for (const p of petals) {
          if (step) { p.sway += p.swaySpeed; p.y += p.vy; p.x += Math.sin(p.sway) * 0.45; p.rot += p.vr; if (p.y - p.s * 2 > h) Object.assign(p, makePetal(w, h, false, true)); }
          drawPetal(p);
        }
        return;
      }
      ctx.save();
      const scale = w / layout.w;
      ctx.scale(scale, scale);
      ctx.clip(clip);
      ctx.fillStyle = '#1C1B26';
      ctx.fillRect(0, 0, layout.w, layout.h);
      ctx.restore();

      ctx.save();
      ctx.scale(w / layout.w, w / layout.w);
      ctx.clip(clip);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const p of petals) {
        if (step) {
          p.sway += p.swaySpeed;
          p.y += p.vy;
          p.x += Math.sin(p.sway) * 0.35;
          p.rot += p.vr;
          if (p.y - p.s * 2 > h) Object.assign(p, makePetal(w, h, false, background));
        }
        drawPetal(p);
      }
      ctx.restore();
    };

    const loop = () => {
      if (visible && !document.hidden) frame(true);
      raf = requestAnimationFrame(loop);
    };

    resize();
    frame(false);
    const ro = new ResizeObserver(() => { resize(); frame(false); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [background, layout]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={background ? undefined : { aspectRatio: `${layout.w} / ${layout.h}` }}
      role={background ? undefined : 'img'}
      aria-hidden={background || undefined}
      aria-label={background ? undefined : 'TAMO'}
    />
  );
}
