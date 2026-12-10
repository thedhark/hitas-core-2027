import React, { useEffect, useState } from 'react';

const SPLASH_POOL = [
  '/motion-assets/vector-splashes/cyan-wave-splash.svg',
  '/motion-assets/vector-splashes/magenta-liquid-splash.svg',
  '/motion-assets/vector-splashes/solar-amber-splash.svg',
  '/motion-assets/vector-splashes/ocean-mint-splash.svg',
  '/motion-assets/paint-splashes/cobalt-paint-splatter.svg',
  '/motion-assets/paint-splashes/crimson-ink-burst.svg',
  '/motion-assets/paint-splashes/violet-pigment-drop.svg',
  '/motion-assets/fireworks-crackers/hitas-spectrum-cracker.svg',
  '/motion-assets/fireworks-crackers/gold-sparkler-burst.svg',
  '/motion-assets/fireworks-crackers/neon-confetti-pop.svg',
  '/motion-assets/fireworks-crackers/emerald-sky-firework.svg',
  '/motion-assets/motion-particles/cyan-orbital-pulse.svg',
  '/motion-assets/motion-particles/magenta-quantum-ring.svg',
];

export default function ClickSplashOverlay() {
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    const handlePointerDown = (e) => {
      const target = e.target;
      if (target && target.closest && target.closest('[data-hero-section], button, a, input, textarea, select')) {
        return;
      }

      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const src = SPLASH_POOL[Math.floor(Math.random() * SPLASH_POOL.length)];
      const rotation = Math.floor(Math.random() * 360);
      const size = 110 + Math.floor(Math.random() * 50);

      setBursts((prev) => [
        ...prev.slice(-6),
        { id, x: e.clientX, y: e.clientY, src, rotation, size },
      ]);

      window.setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
      }, 950);
    };

    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden select-none"
    >
      {bursts.map((b) => (
        <img
          key={b.id}
          src={b.src}
          alt=""
          style={{
            left: b.x,
            top: b.y,
            width: b.size,
            height: b.size,
            transform: `translate(-50%, -50%) rotate(${b.rotation}deg)`,
          }}
          className="fixed opacity-85 animate-ping [animation-duration:900ms] [animation-iteration-count:1]"
        />
      ))}
    </div>
  );
}
