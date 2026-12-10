import React, { useId } from 'react';
import heroArogyonCenterSvg from '../assets/hero-arogyon-center.svg';
import heroSkylineSvg from '../assets/hero-skyline.svg';
import forestValleyImg from '../assets/textures/forest-valley.jpg';
import oceanWavesImg from '../assets/textures/ocean-waves.jpg';
import auroraMountainImg from '../assets/textures/aurora-mountain.jpg';
import lavaEarthImg from '../assets/textures/lava-earth.jpg';

export const GLOBAL_LOGOS = [
  { id: 'forest', image: forestValleyImg, alt: 'HITAS Core Nature' },
  { id: 'ocean', image: oceanWavesImg, alt: 'HITAS Core Ocean' },
  { id: 'aurora', image: auroraMountainImg, alt: 'HITAS Core Aurora' },
  { id: 'lava', image: lavaEarthImg, alt: 'HITAS Core Energy' },
];

export const GlobalHitasMark = ({ image, className = '' }) => {
  const clipId = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <path d="M 128.64 359.32 A 164 164 0 0 1 359.32 128.64 L 320.83 167.13 A 110 110 0 0 0 167.13 320.83 Z" />
          <path d="M 383.36 152.68 A 164 164 0 0 1 152.68 383.36 L 191.17 344.87 A 110 110 0 0 0 344.87 191.17 Z" />
          <path d="M 84 428 C 172 320 321 171 428 84 C 340 192 191 341 84 428 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <image
          href={image}
          x="0"
          y="0"
          width="512"
          height="512"
          preserveAspectRatio="xMidYMid slice"
        />
      </g>
    </svg>
  );
};

const HEART_PATH =
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';

const STAR_PATH =
  'M12 1.5L14.4 9.6L22.5 12L14.4 14.4L12 22.5L9.6 14.4L1.5 12L9.6 9.6Z';

const BORDER_ANGLES = [-28, 22, -14, 26, -10, 18, -24, 12, -18, 28, -8, 20];
const BORDER_GRADS = ['heartGradA', 'heartGradB', 'heartGradC'];

const buildOverlappingHearts = (count, offset, revealStep, shimmerStep, reverse = false, revealBase = 0, shimmerBase = 0) =>
  Array.from({ length: count }, (_, idx) => {
    const stepIdx = reverse ? count - 1 - idx : idx;
    return {
      key: `${offset}-${idx}`,
      size: idx % 3 === 0 ? 54 : idx % 2 === 0 ? 48 : 42,
      rotate: BORDER_ANGLES[(idx + offset) % BORDER_ANGLES.length],
      grad: BORDER_GRADS[(idx + offset) % BORDER_GRADS.length],
      revealDelay: `${(revealBase + stepIdx * revealStep).toFixed(3)}s`,
      shimmerDelay: `${(shimmerBase + stepIdx * shimmerStep).toFixed(2)}s`,
    };
  });

const TOP_BORDER_HEARTS = buildOverlappingHearts(95, 0, 0.008, 0.02, false, 0.05, 1.5);
const BOTTOM_BORDER_HEARTS = buildOverlappingHearts(95, 7, 0.008, 0.02, true, 0.85, 3.6);

const BorderHeart = ({ size, rotate, grad, gradPrefix, revealDelay, shimmerDelay, edge }) => {
  const driftMap = {
    top: 'translateY(-14px)',
    right: 'translateX(14px)',
    bottom: 'translateY(14px)',
    left: 'translateX(-14px)',
  };

  return (
    <div
      style={{
        width: size,
        height: size,
        '--reveal-drift': driftMap[edge],
        animationDelay: revealDelay,
      }}
      className="hero-heart-cinematic-reveal shrink-0"
    >
      <svg
        viewBox="0 0 24 24"
        style={{ animationDelay: shimmerDelay }}
        className="w-full h-full hero-border-shimmer"
      >
        <g transform={`rotate(${rotate} 12 12)`}>
          <path d={HEART_PATH} fill={`url(#${gradPrefix}-${grad})`} />
        </g>
      </svg>
    </div>
  );
};

export const HeroBlueHeartsOverlay = () => {
  const gradPrefix = useId().replace(/:/g, '');
  return (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[15] overflow-hidden select-none">
    <style>{`
      @keyframes heroHeartCinematicReveal {
        0% {
          opacity: 0;
          transform: var(--reveal-drift) scale(0.28) rotate(-28deg);
          filter: brightness(1.7) saturate(1.4);
        }
        55% {
          opacity: 1;
          transform: translate(0, 0) scale(1.12) rotate(4deg);
          filter: brightness(1.3) saturate(1.2);
        }
        100% {
          opacity: 1;
          transform: translate(0, 0) scale(1) rotate(0deg);
          filter: brightness(1) saturate(1);
        }
      }
      @keyframes heroBorderMinimalShimmer {
        0%, 100% { filter: brightness(1); }
        16% { filter: brightness(1.22) saturate(1.1); }
        32% { filter: brightness(1); }
      }
      .hero-heart-cinematic-reveal {
        opacity: 0;
        will-change: transform, opacity, filter;
        animation: heroHeartCinematicReveal 0.95s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      .hero-border-shimmer {
        animation: heroBorderMinimalShimmer 5.6s ease-in-out infinite;
      }
    `}</style>

    {/* Shared Blue Gradients */}
    <svg width="0" height="0" className="absolute">
      <defs>
        <linearGradient id={`${gradPrefix}-heartGradA`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0057FF" />
          <stop offset="55%" stopColor="#0297FE" />
          <stop offset="100%" stopColor="#2CD3FF" />
        </linearGradient>
        <linearGradient id={`${gradPrefix}-heartGradB`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id={`${gradPrefix}-heartGradC`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0297FE" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
      </defs>
    </svg>

    {/* Top Border: Large Overlapping Hearts Sliced Flush Along Top Line */}
    <div className="absolute inset-x-0 -top-4 sm:-top-5 overflow-hidden flex items-center justify-center -space-x-4">
      {TOP_BORDER_HEARTS.map((item) => (
        <BorderHeart
          key={item.key}
          size={item.size}
          rotate={item.rotate}
          grad={item.grad}
          gradPrefix={gradPrefix}
          revealDelay={item.revealDelay}
          shimmerDelay={item.shimmerDelay}
          edge="top"
        />
      ))}
    </div>

    {/* Bottom Border: Large Overlapping Hearts Sliced Flush Along Bottom Line */}
    <div className="absolute inset-x-0 -bottom-4 sm:-bottom-5 overflow-hidden flex items-center justify-center -space-x-4">
      {BOTTOM_BORDER_HEARTS.map((item) => (
        <BorderHeart
          key={item.key}
          size={item.size}
          rotate={item.rotate}
          grad={item.grad}
          gradPrefix={gradPrefix}
          revealDelay={item.revealDelay}
          shimmerDelay={item.shimmerDelay}
          edge="bottom"
        />
      ))}
    </div>
  </div>
  );
};

export default function LogoShowcaseSection() {
  return (
    <section className="relative w-full pt-8 md:pt-12 pb-20 px-4 md:px-12 flex flex-col justify-center items-center bg-white overflow-x-clip snap-start">
      {/* Main Card — Matched to Triangle Browser & Medflames size (max-w-[1300px], h-[480px]) */}
      <div
        className="relative isolate w-full max-w-[1300px] h-[480px] rounded-[3rem] overflow-hidden flex flex-col justify-between bg-[linear-gradient(180deg,#BCE4F7_0%,#D6EFFB_38%,#ECF8FE_68%,#FFFFFF_100%)] shadow-2xl shadow-blue-100/50"
      >
        {/* Randomly Placed GlobalHitasMark Logos Inside Panel Edges */}
        <div className="pointer-events-none absolute -left-10 sm:-left-12 top-6 sm:top-4 z-[6] -rotate-12 opacity-90">
          <GlobalHitasMark
            image={GLOBAL_LOGOS[0].image}
            className="w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 drop-shadow-lg"
          />
        </div>
        <div className="pointer-events-none absolute left-4 sm:left-8 -bottom-10 sm:-bottom-12 z-[6] rotate-[8deg] opacity-85">
          <GlobalHitasMark
            image={GLOBAL_LOGOS[2].image}
            className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 drop-shadow-md"
          />
        </div>
        <div className="pointer-events-none absolute -right-8 sm:-right-12 top-1/2 -translate-y-1/2 z-[6] rotate-[18deg] opacity-90">
          <GlobalHitasMark
            image={GLOBAL_LOGOS[1].image}
            className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 drop-shadow-lg"
          />
        </div>

        {/* Crisp Solid Blue-Gradient Hearts & Star Sparkles (Zero Blur) */}
        <HeroBlueHeartsOverlay />

        {/* Centerpiece (Arogyon + on + Store Badges) & Edge-to-Edge Skyline */}
        <div className="relative z-10 flex-1 min-h-0 w-full flex flex-col justify-between items-center">
          <div className="flex-1 min-h-0 w-full flex items-center justify-center px-4 pt-7 pb-0">
            <img
              src={heroArogyonCenterSvg}
              alt="Arogyon on Google Play and App Store"
              className="w-full max-w-[165px] sm:max-w-[190px] h-full max-h-[160px] object-contain select-none block"
            />
          </div>
          <div className="w-full shrink-0 flex items-end justify-center">
            <img
              src={heroSkylineSvg}
              alt="Indian Monuments Skyline"
              className="w-full h-auto max-h-[210px] sm:max-h-[240px] object-contain object-bottom select-none block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
