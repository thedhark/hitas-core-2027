import React, { useId } from 'react';

const PipeTracks = () => (
  <>
    {/* Primary continuous 45° 3D pipe with smooth rounded bends */}
    <path d="M -16 32 L 88 136 A 28 28 0 0 1 88 176 L 16 248 A 28 28 0 0 0 16 288 L 112 384" />
    {/* Secondary ordered 3D pipe segment */}
    <path d="M 64 0 L 144 80 A 28 28 0 0 1 144 120 L 112 152" />
  </>
);

const EdgePatternSvg = ({ idPrefix }) => {
  const patternId = `${idPrefix}-pattern`;
  const pipeGradId = `${idPrefix}-pipe-grad`;
  const sphereGradId = `${idPrefix}-sphere-grad`;
  const shadowId = `${idPrefix}-pipe-shadow`;

  return (
    <svg className="w-full h-full" aria-hidden="true">
      <defs>
        {/* Soft surface cast shadow so the 3D pipe sits visibly outside/above the surface */}
        <filter id={shadowId} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="3" dy="5" stdDeviation="3.5" floodColor="#0f172a" floodOpacity="0.18" />
        </filter>

        {/* Cylindrical 3D pipe surface gradient (lit top-left, shaded underside) */}
        <linearGradient id={pipeGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#E2E8F0" />
          <stop offset="78%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>

        {/* Raised 3D sphere node gradient */}
        <radialGradient id={sphereGradId} cx="32%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#E2E8F0" />
          <stop offset="85%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#64748B" />
        </radialGradient>

        <pattern
          id={patternId}
          width="192"
          height="384"
          patternUnits="userSpaceOnUse"
        >
          <g filter={`url(#${shadowId})`}>
            {/* Single solid 3D cylindrical pipe body — zero double lines */}
            <g
              fill="none"
              stroke={`url(#${pipeGradId})`}
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <PipeTracks />
            </g>

            {/* Ordered 3D spherical nodes aligned to the grid */}
            <circle cx="44" cy="92" r="14" fill={`url(#${sphereGradId})`} />
            <circle cx="92" cy="288" r="14" fill={`url(#${sphereGradId})`} />
          </g>
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
};

export default function EdgeReliefOverlay() {
  const uid = useId().replace(/:/g, '');

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden select-none"
    >
      {/* Left Edge — Raised 3D Pipes */}
      <div
        className="absolute inset-y-0 left-0 w-24 sm:w-36 lg:w-44"
        style={{
          maskImage: 'linear-gradient(to right, rgba(0,0,0,1) 45%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,1) 45%, rgba(0,0,0,0) 100%)',
        }}
      >
        <EdgePatternSvg idPrefix={`${uid}-left`} />
      </div>

      {/* Right Edge — Exact Symmetrical Mirror */}
      <div
        className="absolute inset-y-0 right-0 w-24 sm:w-36 lg:w-44 -scale-x-100"
        style={{
          maskImage: 'linear-gradient(to right, rgba(0,0,0,1) 45%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,1) 45%, rgba(0,0,0,0) 100%)',
        }}
      >
        <EdgePatternSvg idPrefix={`${uid}-right`} />
      </div>
    </div>
  );
}
