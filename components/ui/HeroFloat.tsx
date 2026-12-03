'use client';
import { useEffect, useRef, type CSSProperties } from 'react';

type Item = { l: number; t: number; s: number; d: number; b: number; r: number; k: number };
const sets: Record<string, string[]> = {
  laundry: ['iron', 'kaftan', 'oxford', 'blazer', 'tee'],
  'home-cleaning': ['bucket', 'sprayer', 'cloth', 'bottle', 'towels'],
  'office-cleaning': ['scrubber', 'extractor', 'bottle', 'cloth', 'sprayer'],
  fumigation: ['sprayer', 'bottle', 'extractor', 'construction-vacuum', 'bucket'],
};
// left%, top%, size px, depth (parallax), blur px, rotation deg, float phase
const layout: Item[] = [
  { l: 55, t: 13, s: 120, d: 0.55, b: 0, r: -14, k: 0 },
  { l: 78, t: 7, s: 78, d: 1.1, b: 2.5, r: 18, k: 1.3 },
  { l: 49, t: 66, s: 190, d: 1.6, b: 5, r: 10, k: 2.1 },
  { l: 79, t: 66, s: 96, d: 0.8, b: 0, r: -20, k: 3.4 },
  { l: 3, t: 74, s: 70, d: 1.3, b: 3, r: 24, k: 4.2 },
];

/** Decorative real-product objects floating at different depths around the hero stage. */
export default function HeroFloat({ variant }: { variant: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const hero = el.parentElement as HTMLElement;
    const fine = matchMedia('(pointer:fine)').matches;
    let px = 0, py = 0, cx = 0, cy = 0, raf = 0;
    const stopped = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'paused';
    const tick = () => {
      raf = 0;
      cx += (px - cx) * 0.08; cy += (py - cy) * 0.08;
      el.style.setProperty('--px', cx.toFixed(3));
      el.style.setProperty('--py', cy.toFixed(3));
      el.style.setProperty('--sy', Math.min(1, scrollY / Math.max(1, hero.offsetHeight)).toFixed(3));
      if (Math.abs(px - cx) > 0.002 || Math.abs(py - cy) > 0.002) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf && !stopped()) raf = requestAnimationFrame(tick); };
    const move = (e: PointerEvent) => { px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5; kick(); };
    if (fine) addEventListener('pointermove', move, { passive: true });
    addEventListener('scroll', kick, { passive: true });
    kick();
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); removeEventListener('scroll', kick); };
  }, []);
  const files = sets[variant] || sets['home-cleaning'];
  return (
    <div ref={box} className="hero-float" aria-hidden="true">
      {layout.map((it, i) => (
        <span key={variant + i} className="hero-float-item" style={{ left: it.l + '%', top: it.t + '%', width: it.s, height: it.s, '--d': it.d, '--b': it.b + 'px', '--r': it.r + 'deg', '--k': -it.k + 's', '--i': i } as CSSProperties}>
          <img src={(files[i % files.length] === 'cloth' ? '/images/hero/shirts' : '/posters/' + files[i % files.length]) + '.webp'} alt="" width="160" height="160" loading="lazy" decoding="async" />
        </span>
      ))}
    </div>
  );
}
