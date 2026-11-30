'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { motion } from '@/lib/motion';

export default function StudioLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches || root.dataset.motion === 'paused' || root.dataset.studio === 'fallback') return;

    const reveal = window.setTimeout(() => setVisible(true), motion.loader.showAfter);
    const timeout = window.setTimeout(finish, motion.loader.timeout);
    function finish() {
      window.clearTimeout(reveal);
      window.clearTimeout(timeout);
      setVisible(false);
    }
    function fallback() {
      if (root.dataset.studio === 'fallback') finish();
    }

    window.addEventListener('studio-webgl-ready', finish);
    window.addEventListener('studio-mode', fallback);
    window.addEventListener('studio-motion', finish);
    reduced.addEventListener('change', finish);
    return () => {
      window.clearTimeout(reveal);
      window.clearTimeout(timeout);
      window.removeEventListener('studio-webgl-ready', finish);
      window.removeEventListener('studio-mode', fallback);
      window.removeEventListener('studio-motion', finish);
      reduced.removeEventListener('change', finish);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="studio-loader" aria-hidden="true" style={{ '--loader-duration': motion.loader.sweep + 'ms' } as CSSProperties}>
      <span className="studio-loader-track" />
      <img src="/posters/mop.webp" alt="" width="32" height="38" />
    </div>
  );
}
