'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Decorative 3D depth layer. Adds no text and no markup: it only animates
 * existing elements (transform, clip-path, opacity), so site copy is untouched.
 * Skips the 3D canvas stages so the WebGL objects stay aligned with their slots.
 */
export default function Depth3D() {
  const path = usePathname();

  useEffect(() => {
    const pref = matchMedia('(prefers-reduced-motion: reduce)');
    const root = document.documentElement;
    let restore = () => {};

    function install() {
      restore();
      const off = pref.matches || root.dataset.motion === 'paused';
      root.classList.toggle('depth-on', !off);
      if (off) { restore = () => root.classList.remove('depth-on'); return; }
      const fine = matchMedia('(pointer:fine)').matches;
      const narrow = innerWidth < 760;
      const cleanup: (() => void)[] = [];

      const ctx = gsap.context(() => {
        // 1. Service photos swing in on a 3D hinge and un-mask.
        gsap.utils.toArray<HTMLElement>('.chapter .photo-reveal').forEach(el => {
          const dir = el.closest('.chapter-swap') ? -1 : 1;
          const a = narrow ? 6 : 14;
          gsap.fromTo(el,
            { rotationY: -a * dir, rotationX: narrow ? 3 : 7, z: -90, transformPerspective: 1200, clipPath: 'inset(8% 8% 8% 8% round 28px)' },
            { rotationY: 0, rotationX: 0, z: 0, clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none',
              scrollTrigger: { trigger: el, start: 'top 94%', end: 'top 40%', scrub: 1 } });
        });

        // 2. Index links and steps rise out of depth, staggered.
        const rise = (sel: string, from: gsap.TweenVars, to: gsap.TweenVars) => {
          const items = gsap.utils.toArray<HTMLElement>(sel);
          if (!items.length) return;
          gsap.set(items, from);
          ScrollTrigger.batch(items, {
            start: 'top 94%', once: true,
            onEnter: batch => gsap.to(batch, { ...to, stagger: 0.09, duration: 0.95, ease: 'power3.out', overwrite: 'auto' }),
          });
        };
        rise('.service-index-grid .index-card', { opacity: 0, rotationX: -40, y: 26, transformPerspective: 900, transformOrigin: '50% 100%' }, { opacity: 1, rotationX: 0, y: 0 });
        rise('.steps > li', { opacity: 0, rotationX: -32, z: -70, y: 30, transformPerspective: 900, transformOrigin: '50% 100%' }, { opacity: 1, rotationX: 0, z: 0, y: 0 });
        // Pricing cards keep their pointer tilt, so rise with CSS variables only.
        const cards = gsap.utils.toArray<HTMLElement>('.pricing-grid .price-card');
        if (cards.length) {
          gsap.set(cards, { '--rise': 46, '--scl': 0.94, opacity: 0 });
          ScrollTrigger.batch(cards, {
            start: 'top 94%', once: true,
            onEnter: batch => gsap.to(batch, { '--rise': 0, '--scl': 1, opacity: 1, stagger: 0.1, duration: 0.95, ease: 'power3.out', overwrite: 'auto' }),
          });
        }

        // Water splashes: when each service picture enters view, and periodically under the hero mop.
        const splash = (x: number, y: number, power = 1) => window.dispatchEvent(new CustomEvent('water-splash', { detail: { x, y, power } }));
        gsap.utils.toArray<HTMLElement>('.chapter-art').forEach(el => {
          ScrollTrigger.create({ trigger: el, start: 'top 70%', once: true, onEnter: () => {
            const b = el.getBoundingClientRect();
            splash(b.left + b.width * 0.5, Math.min(innerHeight - 40, b.bottom - 30), 1.4);
            window.dispatchEvent(new CustomEvent('bubble-burst', { detail: { x: b.left + b.width * 0.5, y: b.bottom - 40, count: 8 } }));
          } });
        });
        const timer = window.setInterval(() => { if (scrollY < innerHeight * 0.5 && !document.hidden) splash(innerWidth * (narrow ? 0.5 : 0.68), innerHeight * 0.8, 1); }, 4800);
        cleanup.push(() => window.clearInterval(timer));

        // 3. Headlines un-mask upward.
        gsap.utils.toArray<HTMLElement>('.editorial-head h2, .chapter-copy h2, .feature-copy h2').forEach(el => {
          gsap.fromTo(el, { clipPath: 'inset(0 0 105% 0)', y: 34 },
            { clipPath: 'inset(0 0 -12% 0)', y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 93%', once: true } });
        });

        // 4. Hero background dollies back as the page scrolls; copy lifts away.
        const hero = document.querySelector<HTMLElement>('.hero');
        if (hero) {
          const img = hero.querySelector<HTMLElement>('.hero-back img');
          if (img) gsap.to(img, { yPercent: 10, scale: 1.12, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
          const copy = hero.querySelector<HTMLElement>('.hero-copy');
          if (copy) gsap.to(copy, { y: -54, opacity: 0.35, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 25%', scrub: true } });
        }
      });

      // 5. Pointer-driven depth: hero background parallax + magnetic buttons.
      if (fine) {
        const hero = document.querySelector<HTMLElement>('.hero');
        const img = hero?.querySelector<HTMLElement>('.hero-back img');
        if (hero && img) {
          const qx = gsap.quickTo(img, 'x', { duration: 0.9, ease: 'power3.out' });
          const qy = gsap.quickTo(img, 'y', { duration: 0.9, ease: 'power3.out' });
          const move = (e: PointerEvent) => { qx((e.clientX / innerWidth - 0.5) * -26); qy((e.clientY / innerHeight - 0.5) * -16); };
          window.addEventListener('pointermove', move, { passive: true });
          cleanup.push(() => { window.removeEventListener('pointermove', move); gsap.set(img, { clearProps: 'x,y' }); });
        }
        document.querySelectorAll<HTMLElement>('.button, .nav-book').forEach(el => {
          const move = (e: PointerEvent) => {
            const b = el.getBoundingClientRect();
            gsap.to(el, { '--mx': (e.clientX - b.left - b.width / 2) * 0.22, '--my': (e.clientY - b.top - b.height / 2) * 0.3, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
          };
          const leave = () => gsap.to(el, { '--mx': 0, '--my': 0, duration: 0.6, ease: 'elastic.out(1,.5)', overwrite: 'auto' });
          el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
          cleanup.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); gsap.set(el, { clearProps: '--mx,--my' }); });
        });
      }

      restore = () => { ctx.revert(); cleanup.forEach(fn => fn()); root.classList.remove('depth-on'); };
    }

    install();
    pref.addEventListener('change', install);
    window.addEventListener('studio-motion', install);
    return () => { restore(); pref.removeEventListener('change', install); window.removeEventListener('studio-motion', install); };
  }, [path]);

  return null;
}
