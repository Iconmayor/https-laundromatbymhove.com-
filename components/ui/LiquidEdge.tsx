'use client';
import { useEffect, useRef } from 'react';

/** Animated liquid edge between the hero and the next section, with a falling drop. Decorative only. */
export default function LiquidEdge() {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  useEffect(() => {
    const el = svg.current, p = path.current;
    if (!el || !p) return;
    let raf = 0, visible = true, t = 0, last = performance.now(), lastY = scrollY, amp = 5;
    const W = 1440, H = 26, N = 36;
    const draw = () => {
      let d = `M0 ${H} L0 ${H - 8}`;
      for (let i = 0; i <= N; i++) {
        const x = (i / N) * W;
        const y = H - 11 - amp * (Math.sin(i * 0.55 + t * 1.5) * 0.6 + Math.sin(i * 1.3 - t * 2.1) * 0.4);
        d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
      }
      p.setAttribute('d', d + ` L${W} ${H} Z`);
    };
    const stopped = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'paused';
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const v = Math.abs(scrollY - lastY) / Math.max(dt, 0.001); lastY = scrollY;
      amp += (Math.min(11, 4 + v * 0.01) - amp) * 0.08;
      t += dt; draw();
      if (visible && !stopped() && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && visible && !stopped()) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    draw();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); });
    io.observe(el);
    document.addEventListener('visibilitychange', start);
    addEventListener('studio-motion', start);
    return () => { cancelAnimationFrame(raf); io.disconnect(); document.removeEventListener('visibilitychange', start); removeEventListener('studio-motion', start); };
  }, []);
  return (
    <div className="liquid-edge" aria-hidden="true">
      <svg ref={svg} viewBox="0 0 1440 26" preserveAspectRatio="none"><path ref={path} fill="#edf4fd" /></svg>
      <i className="liquid-drop" /><i className="liquid-drop" /><i className="liquid-drop" />
    </div>
  );
}
