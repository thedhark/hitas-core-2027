import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

const PHASE_START = 1.1;
const PHASE_END = 3.25;
const LOOP_DURATION = PHASE_END - PHASE_START; // 2.15s

// 10 editorial portrait cards evenly ordered around an oval ring around "Endless possibilities"
const RING_CARDS = [
  {
    id: 'card-1',
    angle: -162,
    rx: 37,
    ry: 33,
    bg: 'from-lime-200 to-emerald-300',
    resolveAt: 1.45,
    src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=320&q=80',
    alt: 'Editorial portrait in green coat',
  },
  {
    id: 'card-2',
    angle: -126,
    rx: 37,
    ry: 33,
    bg: 'from-amber-200 to-yellow-400',
    resolveAt: 1.57,
    src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=320&q=80',
    alt: 'Streetwear yellow jacket portrait',
  },
  {
    id: 'card-3',
    angle: -90,
    rx: 37,
    ry: 33,
    bg: 'from-sky-200 to-blue-400',
    resolveAt: 1.69,
    src: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=320&q=80',
    alt: 'Blue tee studio portrait',
  },
  {
    id: 'card-4',
    angle: -54,
    rx: 37,
    ry: 33,
    bg: 'from-zinc-200 to-slate-400',
    resolveAt: 1.81,
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=320&q=80',
    alt: 'Editorial glasses portrait',
  },
  {
    id: 'card-5',
    angle: -18,
    rx: 37,
    ry: 33,
    bg: 'from-cyan-200 to-sky-400',
    resolveAt: 1.93,
    src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=320&q=80',
    alt: 'Fashion denim jacket portrait',
  },
  {
    id: 'card-6',
    angle: 18,
    rx: 37,
    ry: 33,
    bg: 'from-orange-200 to-rose-400',
    resolveAt: 2.05,
    src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=320&q=80',
    alt: 'Warm studio fashion portrait',
  },
  {
    id: 'card-7',
    angle: 54,
    rx: 37,
    ry: 33,
    bg: 'from-violet-200 to-fuchsia-400',
    resolveAt: 2.17,
    src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=320&q=80',
    alt: 'Minimal monochrome portrait',
  },
  {
    id: 'card-8',
    angle: 90,
    rx: 37,
    ry: 33,
    bg: 'from-indigo-200 to-blue-500',
    resolveAt: 2.29,
    src: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=320&q=80',
    alt: 'Editorial red scarf portrait',
  },
  {
    id: 'card-9',
    angle: 126,
    rx: 37,
    ry: 33,
    bg: 'from-emerald-200 to-teal-400',
    resolveAt: 1.35,
    isSelected: true,
    src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=320&q=80',
    alt: 'Selected denim portrait',
  },
  {
    id: 'card-10',
    angle: 162,
    rx: 37,
    ry: 33,
    bg: 'from-lime-200 to-green-400',
    resolveAt: 2.41,
    src: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=320&q=80',
    alt: 'Green sunglasses studio portrait',
  },
];

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);

function IridescentWash({ intensity = 1 }) {
  if (intensity <= 0.01) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      style={{ opacity: intensity }}
    >
      <div
        className="w-full h-full"
        style={{
          background:
            'radial-gradient(circle at 20% 25%, rgba(0, 240, 255, 0.92), transparent 55%), radial-gradient(circle at 82% 22%, rgba(255, 0, 212, 0.9), transparent 52%), radial-gradient(circle at 55% 78%, rgba(30, 100, 255, 0.92), transparent 58%), radial-gradient(circle at 85% 82%, rgba(190, 255, 45, 0.85), transparent 50%), linear-gradient(135deg, #00e5ff 0%, #ff00cc 48%, #2563eb 100%)',
          mixBlendMode: 'normal',
          filter: 'saturate(1.35) contrast(1.08)',
        }}
      />
    </div>
  );
}

export default function OnePhotoShowcaseLayout({ standalone = false }) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.35 });

  const [localElapsed, setLocalElapsed] = useState(0);
  const lastTimeRef = useRef(null);

  useEffect(() => {
    if (!isInView && !standalone) {
      lastTimeRef.current = null;
      return;
    }

    let rafId;
    const tick = (now) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const dt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      setLocalElapsed((prev) => {
        const next = prev + dt;
        return next >= LOOP_DURATION ? 0 : next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, standalone]);

  // Map 0.0s -> 2.15s directly onto the 1.1s -> 3.25s effect window
  const elapsed = PHASE_START + localElapsed;

  const ringExpand = easeOutCubic((elapsed - 1.1) / 0.55);
  const ringExit = elapsed > 3.0 ? 1 - clamp01((elapsed - 3.0) / 0.25) : 1;
  const orbitDeg = elapsed > 2.55 ? easeOutCubic((elapsed - 2.55) / 0.7) * 42 : 0;
  const ringMotionBlur =
    elapsed > 2.75 && elapsed < 3.25
      ? Math.sin(clamp01((elapsed - 2.75) / 0.5) * Math.PI) * 3.5
      : 0;

  const endlessFull = 'Endless possibilities';
  const endlessChars =
    elapsed < 1.15
      ? 0
      : Math.min(
          endlessFull.length,
          Math.floor(((elapsed - 1.15) / 0.62) * endlessFull.length)
        );

  return (
    <section
      ref={containerRef}
      className={
        standalone
          ? 'relative min-h-screen w-full bg-white overflow-hidden select-none'
          : 'relative w-full h-[540px] sm:h-[640px] md:h-[720px] bg-white overflow-hidden select-none'
      }
    >
      {/* Full-Bleed Free-Floating Endless Possibilities Canvas */}
      <div
        className="relative w-full h-full flex items-center justify-center"
        style={{ opacity: ringExit }}
      >
        {/* Center typed phrase */}
        <h3 className="relative z-20 text-2xl sm:text-4xl md:text-5xl font-normal tracking-[-0.03em] text-[#111111]">
          {endlessFull.slice(0, endlessChars)}
        </h3>

        {/* Oval ring of 10 editorial portrait cards */}
        <div className="absolute inset-0 pointer-events-none">
          {RING_CARDS.map((card) => {
            const rad = ((card.angle + orbitDeg) * Math.PI) / 180;
            const xPct = 50 + Math.cos(rad) * card.rx * ringExpand;
            const yPct = 50 + Math.sin(rad) * card.ry * ringExpand;

            const resolved = clamp01((elapsed - card.resolveAt) / 0.35);
            const cardIridescent = 1 - resolved;
            const cardBlur = (1 - resolved) * 6 + ringMotionBlur;
            const showBlueBox = card.isSelected && elapsed >= 1.45;

            return (
              <div
                key={card.id}
                className="absolute w-[11.5%] max-w-[155px] aspect-square"
                style={{
                  left: `${xPct}%`,
                  top: `${yPct}%`,
                  transform: `translate(-50%, -50%) scale(${0.45 + 0.55 * ringExpand})`,
                }}
              >
                <div
                  className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${card.bg} shadow-sm`}
                  style={{
                    filter: cardBlur > 0.1 ? `blur(${cardBlur.toFixed(1)}px)` : undefined,
                  }}
                >
                  <img
                    src={card.src}
                    alt={card.alt}
                    className="w-full h-full object-cover"
                  />
                  <IridescentWash intensity={cardIridescent * 0.92} />
                </div>

                {/* Blue selection bounding box with 4 corner anchors */}
                {showBlueBox && (
                  <div className="absolute -inset-[2px] border-[1.5px] border-[#4DA6FF] z-30">
                    <span className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-white border border-[#4DA6FF]" />
                    <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-white border border-[#4DA6FF]" />
                    <span className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-white border border-[#4DA6FF]" />
                    <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-white border border-[#4DA6FF]" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
