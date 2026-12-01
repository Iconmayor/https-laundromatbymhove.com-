'use client';
import { useEffect, useRef } from 'react';

type Bubble = { x: number; y: number; r: number; vx: number; vy: number; ph: number; hue: number; temp: boolean; age: number };
type Bit = { x: number; y: number; vx: number; vy: number; r: number; a: number; hue: number };
type Ring = { x: number; y: number; r: number; a: number };
type Drop = { x: number; y: number; vx: number; vy: number; r: number; a: number };

/**
 * Interactive iridescent soap bubbles on a single fixed 2D canvas.
 * - rise and sway, react to scroll speed
 * - cursor repels, click / tap pops with droplets
 * - `bubble-burst` CustomEvent ({x,y,count?}) spawns a burst
 * - `studio-brush` (mop head position) releases bubbles from the mop
 */
export default function BubbleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return;
    const pref = matchMedia('(prefers-reduced-motion: reduce)');
    const bubbles: Bubble[] = [];
    const bits: Bit[] = [];
    const rings: Ring[] = [];
    const drops: Drop[] = [];
    const mouse = { x: -999, y: -999 };
    let w = 0, h = 0, raf = 0, last = 0, t = 0, scrollV = 0, lastY = scrollY, nextBrush = 0;

    const target = () => (innerWidth < 760 ? 9 : 20);
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);

    function spawn(init: boolean, at?: { x: number; y: number; r?: number }, temp = false): Bubble {
      const r = at?.r ?? 5 + Math.pow(Math.random(), 2.2) * 34;
      return {
        x: at?.x ?? rnd(0, w), y: at?.y ?? (init ? rnd(0, h) : h + r + rnd(0, 120)), r,
        vx: 0, vy: -(14 + r * 1.1 + rnd(0, 10)), ph: rnd(0, 6.28), hue: rnd(170, 300), temp, age: 0,
      };
    }
    function fill() {
      const n = target();
      let main = bubbles.filter(b => !b.temp).length;
      while (main < n) { bubbles.push(spawn(true)); main++; }
      for (let i = bubbles.length - 1; i >= 0 && main > n; i--) if (!bubbles[i].temp) { bubbles.splice(i, 1); main--; }
    }
    function pop(b: Bubble) {
      const n = Math.round(6 + b.r * 0.35);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.283 + rnd(-0.2, 0.2), s = rnd(40, 120) + b.r * 2;
        bits.push({ x: b.x + Math.cos(a) * b.r * 0.8, y: b.y + Math.sin(a) * b.r * 0.8, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: rnd(0.8, 2.2), a: 0.9, hue: b.hue });
      }
      rings.push({ x: b.x, y: b.y, r: b.r, a: 0.7 });
      if (b.temp) b.y = -999; else Object.assign(b, spawn(false));
    }
    function splash(x: number, y: number, power = 1) {
      const n = Math.round(16 * power);
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + rnd(-0.95, 0.95), s = rnd(140, 380) * power;
        drops.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: rnd(1.4, 4.2), a: 1 });
      }
      rings.push({ x, y, r: 6, a: 0.8 }, { x, y, r: 2, a: 0.6 });
      if (drops.length > 160) drops.splice(0, drops.length - 160);
    }
    function resize() {
      const dpr = Math.min(2, devicePixelRatio || 1);
      w = innerWidth; h = innerHeight;
      cv!.width = Math.round(w * dpr); cv!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      fill();
    }
    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; t += dt;
      const sy = scrollY; scrollV += ((sy - lastY) / Math.max(dt, 0.001) - scrollV) * Math.min(1, dt * 6); lastY = sy;
      ctx!.clearRect(0, 0, w, h);
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i]; b.age += dt;
        b.x += (Math.sin(t * 0.8 + b.ph) * 12 + b.vx) * dt;
        b.y += (b.vy - scrollV * 0.22 * (b.r / 30)) * dt;
        const dx = b.x - mouse.x, dy = b.y - mouse.y, d = Math.hypot(dx, dy), reach = b.r + 110;
        if (d < reach && d > 0.1) { const k = Math.pow(1 - d / reach, 2) * 600; b.vx += (dx / d) * k * dt; b.y += (dy / d) * k * dt * 0.6; }
        b.vx *= Math.pow(0.04, dt);
        if (b.y < -b.r - 20 || b.x < -b.r - 60 || b.x > w + b.r + 60 || b.y > h + 400) {
          if (b.temp) { bubbles.splice(i, 1); continue; }
          Object.assign(b, spawn(false));
        }
        if (b.temp && b.age > 7) { bubbles.splice(i, 1); continue; }
        const g = ctx!.createRadialGradient(b.x - b.r * 0.3, b.y - b.r * 0.35, b.r * 0.05, b.x, b.y, b.r);
        g.addColorStop(0, 'rgba(255,255,255,.26)'); g.addColorStop(0.6, 'rgba(190,225,255,.05)');
        g.addColorStop(0.88, `hsla(${b.hue},95%,78%,.2)`); g.addColorStop(1, `hsla(${(b.hue + 60) % 360},95%,80%,.5)`);
        ctx!.fillStyle = g; ctx!.beginPath(); ctx!.arc(b.x, b.y, b.r, 0, 6.283); ctx!.fill();
        ctx!.lineWidth = 1; ctx!.strokeStyle = `hsla(${b.hue + Math.sin(t + b.ph) * 40},100%,85%,.42)`; ctx!.stroke();
        ctx!.fillStyle = 'rgba(255,255,255,.72)'; ctx!.beginPath();
        ctx!.ellipse(b.x - b.r * 0.38, b.y - b.r * 0.4, b.r * 0.2, b.r * 0.11, -0.7, 0, 6.283); ctx!.fill();
      }
      for (let i = bits.length - 1; i >= 0; i--) {
        const p = bits[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 90 * dt; p.vx *= Math.pow(0.2, dt); p.a -= dt * 1.7;
        if (p.a <= 0) { bits.splice(i, 1); continue; }
        ctx!.fillStyle = `hsla(${p.hue},100%,88%,${p.a})`; ctx!.beginPath(); ctx!.arc(p.x, p.y, p.r, 0, 6.283); ctx!.fill();
      }
      for (let i = drops.length - 1; i >= 0; i--) {
        const q = drops[i]; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 760 * dt; q.vx *= Math.pow(0.35, dt); q.a -= dt * 0.9;
        if (q.a <= 0 || q.y > h + 20) { drops.splice(i, 1); continue; }
        const g = ctx!.createRadialGradient(q.x - q.r * 0.3, q.y - q.r * 0.3, 0, q.x, q.y, q.r * 1.3);
        g.addColorStop(0, `rgba(235,247,255,${q.a})`); g.addColorStop(1, `rgba(96,159,242,${q.a * 0.75})`);
        ctx!.fillStyle = g; ctx!.beginPath(); ctx!.ellipse(q.x, q.y, q.r, q.r * (1 + Math.min(0.9, Math.abs(q.vy) / 700)), Math.atan2(q.vy, q.vx) - Math.PI / 2 + Math.PI / 2, 0, 6.283); ctx!.fill();
      }
      for (let i = rings.length - 1; i >= 0; i--) {
        const q = rings[i]; q.r += 90 * dt; q.a -= dt * 2.2;
        if (q.a <= 0) { rings.splice(i, 1); continue; }
        ctx!.strokeStyle = `rgba(210,238,255,${q.a})`; ctx!.lineWidth = 1.2; ctx!.beginPath(); ctx!.arc(q.x, q.y, q.r, 0, 6.283); ctx!.stroke();
      }
    }
    const paused = () => pref.matches || document.documentElement.dataset.motion === 'paused' || document.hidden;
    function sync() {
      cancelAnimationFrame(raf); raf = 0;
      if (paused()) { ctx!.clearRect(0, 0, w, h); return; }
      last = performance.now(); raf = requestAnimationFrame(frame);
    }
    const onMove = (e: PointerEvent) => { if (e.pointerType === 'mouse') { mouse.x = e.clientX; mouse.y = e.clientY; } };
    const onLeave = () => { mouse.x = mouse.y = -999; };
    const onSplash = (e: Event) => {
      const d = (e as CustomEvent<{ x: number; y: number; power?: number }>).detail;
      if (d && !paused()) splash(d.x, d.y, d.power ?? 1);
    };
    const onDown = (e: PointerEvent) => {
      let best: Bubble | null = null, bd = 1e9;
      for (const b of bubbles) { const d = Math.hypot(b.x - e.clientX, b.y - e.clientY); if (d < b.r + 16 && d < bd) { bd = d; best = b; } }
      if (best) pop(best); else if (e.pointerType === 'mouse' || e.pointerType === 'touch') splash(e.clientX, e.clientY, 0.6);
    };
    const onBurst = (e: Event) => {
      const { x, y, count = 6 } = (e as CustomEvent<{ x: number; y: number; count?: number }>).detail || ({} as { x: number; y: number; count?: number });
      if (typeof x !== 'number' || typeof y !== 'number' || paused()) return;
      for (let i = 0; i < Math.min(14, count); i++) bubbles.push(spawn(false, { x: x + rnd(-24, 24), y: y + rnd(-10, 14), r: rnd(3, 11) }, true));
    };
    const onBrush = (e: Event) => {
      if (paused() || performance.now() < nextBrush || bubbles.length > 48) return;
      const { x, y } = (e as CustomEvent<{ x: number; y: number }>).detail;
      nextBrush = performance.now() + 170;
      if (Math.random() < 0.55) bubbles.push(spawn(false, { x: x + rnd(-14, 14), y, r: rnd(3, 9) }, true));
    };

    resize(); sync();
    addEventListener('resize', resize);
    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    addEventListener('bubble-burst', onBurst);
    addEventListener('water-splash', onSplash);
    addEventListener('studio-brush', onBrush);
    addEventListener('studio-motion', sync);
    document.addEventListener('visibilitychange', sync);
    pref.addEventListener('change', sync);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', resize); removeEventListener('pointermove', onMove); removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerleave', onLeave); removeEventListener('bubble-burst', onBurst); removeEventListener('water-splash', onSplash); removeEventListener('studio-brush', onBrush);
      removeEventListener('studio-motion', sync); document.removeEventListener('visibilitychange', sync); pref.removeEventListener('change', sync);
    };
  }, []);

  return <canvas ref={ref} className="bubble-canvas" aria-hidden="true" />;
}
