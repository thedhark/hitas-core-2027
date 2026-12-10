import React, { useEffect, useMemo, useRef, useState } from 'react';

const TARGET_STEP = 24;
const STAMP_RADIUS = 5.6;

/**
 * Generates a symmetric SVG postage-stamp mask data URI for any card dimensions
 * so all four edges have evenly spaced semicircular scallops and clean corner teeth.
 */
export function buildPostageStampMaskUrl(width, height) {
  const w = Math.max(200, Math.round(width));
  const h = Math.max(200, Math.round(height));
  const cols = Math.max(6, Math.round(w / TARGET_STEP));
  const rows = Math.max(6, Math.round(h / TARGET_STEP));
  const stepX = w / cols;
  const stepY = h / rows;

  const circles = [];
  for (let i = 0; i < cols; i++) {
    const x = (i + 0.5) * stepX;
    circles.push(`<circle cx="${x.toFixed(2)}" cy="0" r="${STAMP_RADIUS}" fill="black"/>`);
    circles.push(`<circle cx="${x.toFixed(2)}" cy="${h}" r="${STAMP_RADIUS}" fill="black"/>`);
  }
  for (let j = 0; j < rows; j++) {
    const y = (j + 0.5) * stepY;
    circles.push(`<circle cx="0" cy="${y.toFixed(2)}" r="${STAMP_RADIUS}" fill="black"/>`);
    circles.push(`<circle cx="${w}" cy="${y.toFixed(2)}" r="${STAMP_RADIUS}" fill="black"/>`);
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <defs>
        <mask id="m">
          <rect width="${w}" height="${h}" fill="white"/>
          ${circles.join('')}
        </mask>
      </defs>
      <rect width="${w}" height="${h}" fill="white" mask="url(#m)"/>
    </svg>
  `.trim();

  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/**
 * Wraps any showcase card in a responsive perforated postage-stamp mask
 * with contoured drop-shadow and subtle 3D mouse-tilt.
 */
export default function PostageStampFrame({
  children,
  className = '',
  innerClassName = '',
  style = {},
  dropShadow = 'drop-shadow(0 26px 40px rgba(8, 32, 118, 0.28)) drop-shadow(0 10px 18px rgba(10, 42, 138, 0.16))',
}) {
  const cardRef = useRef(null);
  const [cardSize, setCardSize] = useState({ width: 960, height: 480 });
  const [tilt, setTilt] = useState('perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)');

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setCardSize((prev) =>
          Math.abs(prev.width - rect.width) < 1 && Math.abs(prev.height - rect.height) < 1
            ? prev
            : { width: rect.width, height: rect.height }
        );
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const maskUrl = useMemo(
    () => buildPostageStampMaskUrl(cardSize.width, cardSize.height),
    [cardSize.width, cardSize.height]
  );

  const handleMouseMove = (e) => {
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateX = (-y * 3.5).toFixed(2);
    const rotateY = (x * 3.5).toFixed(2);
    setTilt(`perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`);
  };

  const handleMouseLeave = () => {
    setTilt('perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)');
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-[transform,filter] duration-300 ease-out will-change-transform ${className}`}
      style={{
        transform: tilt,
        transformStyle: 'preserve-3d',
        filter: dropShadow,
      }}
    >
      <div
        ref={cardRef}
        className={`relative w-full overflow-hidden ${innerClassName}`}
        style={{
          ...style,
          WebkitMaskImage: maskUrl,
          maskImage: maskUrl,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskSize: '100% 100%',
          maskSize: '100% 100%',
        }}
      >
        {children}
      </div>
    </div>
  );
}
