'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { comparisonCopy } from '@/content/site';
import { motion } from '@/lib/motion';
import Icon from '../ui/Icon';

const photoSizes = '(min-width: 1440px) 1276px, 91vw';

export default function Compare() {
  const { surfaces } = comparisonCopy;
  const [active, setActive] = useState(0);
  const [value, setValue] = useState(50);
  const viewport = useRef<HTMLDivElement>(null);
  const interacted = useRef(false);

  useEffect(() => {
    const element = viewport.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (!element || reduced.matches || !('IntersectionObserver' in window)) return;

    let frame = 0;
    let startedAt = 0;
    function demonstrate(now: number) {
      if (interacted.current || reduced.matches || document.documentElement.dataset.motion === 'paused') return;
      if (!startedAt) startedAt = now;
      const progress = Math.min(1, (now - startedAt) / motion.comparison.duration);
      setValue(Math.round(50 + motion.comparison.travel * Math.sin(progress * Math.PI)));
      if (progress < 1) frame = requestAnimationFrame(demonstrate);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      frame = requestAnimationFrame(demonstrate);
    }, { threshold: motion.comparison.visibility });
    observer.observe(element);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  function chooseSurface(index: number) {
    interacted.current = true;
    setActive(index);
    setValue(50);
  }

  const current = surfaces[active];
  const photo = '/images/comparison/' + current.id + '.webp';

  return (
    <section id="surface-comparison" className="section compare theme-navy" data-theme="navy">
      <div className="shell">
        <div className="editorial-head" data-reveal>
          <div>
            <span className="eyebrow"><i />{comparisonCopy.eyebrow}</span>
            <h2>{comparisonCopy.title} <em>{comparisonCopy.accent}</em></h2>
          </div>
          <p className="lead">{comparisonCopy.lead}</p>
        </div>
        <div className="surface-picker" aria-label={comparisonCopy.chooseSurface}>
          {surfaces.map((surface, index) => (
            <button key={surface.id} type="button" aria-pressed={active === index} onClick={() => chooseSurface(index)}>
              {surface.label}
            </button>
          ))}
        </div>
        <div ref={viewport} className="comparison" style={{ '--split': value + '%', '--photo-position': current.position } as CSSProperties}>
          <Image src={photo} fill sizes={photoSizes} alt={current.label + comparisonCopy.afterDescription} />
          <Image className="comparison-before" src={'/images/comparison/' + current.id + '-before.webp'} fill sizes={photoSizes} alt={current.label + comparisonCopy.beforeDescription} />
          <span className="before-chip">{comparisonCopy.before}</span>
          <span className="after-chip">{comparisonCopy.after}</span>
          <span className="comparison-handle" aria-hidden="true"><i><Icon name="switch" size={21} /></i></span>
          <input
            type="range"
            aria-label={comparisonCopy.revealPrefix + current.label}
            min="0"
            max="100"
            value={value}
            onChange={event => { interacted.current = true; setValue(event.currentTarget.valueAsNumber); }}
          />
        </div>
        <p className="comparison-note">{comparisonCopy.note}</p>
      </div>
    </section>
  );
}
