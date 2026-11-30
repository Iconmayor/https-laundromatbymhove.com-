export const motion = {
  ease: { reveal: 'power2.out', sweep: 'power3.inOut' },
  scroll: {
    activationOffset: 12,
    smoothing: 0.085,
    wheelMultiplier: 0.9,
    scrub: 1.2,
    reveal: 0.65,
    sectionTint: 0.8,
    stepProgress: 1,
    tilt: 0.24,
  },
  scene: { startDelay: 620, startupTimeout: 4500, sweep: 3.2 },
  loader: { showAfter: 150, sweep: 760, timeout: 2100 },
  comparison: { duration: 1150, travel: 19, visibility: 0.6 },
} as const;
