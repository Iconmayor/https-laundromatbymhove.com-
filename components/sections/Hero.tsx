'use client';

import { heroCopy } from '@/content/site';
import { useEffect, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { stages, variantOrder, type Variant } from '@/lib/siteConfig';
import FloorDust from '../three/FloorDust';
import Stage, { heroPhotos } from '../three/Stage';
import BubbleField from '../ui/BubbleField';
import Icon from '../ui/Icon';
import BookAppLink from '../ui/BookAppLink';
import StudioLoader from '../ui/StudioLoader';
import HeroFloat from '../ui/HeroFloat';

const defaultVariant: Variant = 'home-cleaning';

export default function Hero() {
  const [variant, setVariant] = useState<Variant>(defaultVariant);
  const [paused, setPaused] = useState(false);
  const current = stages[variant];

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      setPaused(media.matches || document.documentElement.dataset.motion === 'paused');
    };
    syncMotion();
    media.addEventListener('change', syncMotion);
    return () => media.removeEventListener('change', syncMotion);
  }, []);

  function toggleMotion() {
    const nextPaused = !paused;
    document.documentElement.dataset.motion = nextPaused ? 'paused' : 'live';
    setPaused(nextPaused);
    window.dispatchEvent(new Event('studio-motion'));
  }

  return (
    <section className="hero" data-theme={variant} style={{ '--hero-theme': current.theme } as CSSProperties}>
      <picture className="hero-back">
        <source srcSet="/images/studio-marble-mobile.webp" media="(max-width: 767px)" />
        <img src="/images/studio-marble.webp" alt="" width="1664" height="920" fetchPriority="high" />
      </picture>
      <div className="hero-tone" aria-hidden="true" />
      <HeroFloat variant={variant} />
      {variant === defaultVariant && <FloorDust hero />}

      <div className="shell hero-layout">
        <div className="hero-copy">
          <span className="eyebrow light"><i />{heroCopy.eyebrow}</span>
          <div className="hero-content" id="hero-service-copy" aria-live="polite" aria-atomic="true">
            <h1><span>{current.title[0]}</span>{' '}<em>{current.title[1]}</em></h1>
            <p>{current.description}</p>
          </div>
          <div className="hero-actions">
            {current.action === 'Get a Quote' ? <Link href={`/book?service=${variant}`} className="button primary"><Icon name="bag" size={17} />{current.action}</Link> : <BookAppLink className="button primary" service={variant}><Icon name="bag" size={17} />{current.action}</BookAppLink>}
            <a href="#services" className="button secondary">{heroCopy.viewServices}</a>
          </div>
        </div>

        <Stage key={current.scene} model={current.scene} kind="hero" label={`${current.name}${heroCopy.modelSuffix}`} className="hero-stage" />
        <StudioLoader />
        <BubbleField />
        <div className="variant-switch" role="group" aria-label={heroCopy.pickerLabel}>
          {variantOrder.map((service) => (
            <button
              key={service}
              type="button"
              aria-controls="hero-service-copy"
              aria-pressed={service === variant}
              onClick={() => setVariant(service)}
            >
              <span className="mini-product">
                <img src={heroPhotos[stages[service].scene] ? `/images/hero/${heroPhotos[stages[service].scene]}.webp` : `/posters/${stages[service].scene}.webp`} alt="" width="54" height="42" />
              </span>
              <span>{stages[service].name}</span>
            </button>
          ))}
        </div>

        <div className="hero-bottom">
          <a href="#services" className="scroll-cue"><span><Icon name="down" size={15} /></span>{heroCopy.scrollToExplore}</a>
          <div className="scene-meta">
            <button type="button" className="motion-button" aria-label={paused ? heroCopy.playMotion : heroCopy.pauseMotion} aria-pressed={paused} onClick={toggleMotion}>
              <Icon name={paused ? 'play' : 'pause'} size={13} />
            </button>
            <span>{current.name}{heroCopy.care}</span><i />
            <span>{String(variantOrder.indexOf(variant) + 1).padStart(2, '0')}{heroCopy.separator}{String(variantOrder.length).padStart(2, '0')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
