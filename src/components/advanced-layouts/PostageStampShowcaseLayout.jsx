import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import heroArogyonCenterSvg from '../../assets/hero-arogyon-center.svg';
import heroSkylineSvg from '../../assets/hero-skyline.svg';

const TARGET_STEP = 24;
const STAMP_RADIUS = 5.6;

/**
 * Generates a symmetric SVG postage-stamp mask data URI for any card dimensions
 * so all four edges have evenly spaced semicircular scallops and clean corner teeth.
 */
function buildPostageStampMaskUrl(width, height) {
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

export default function PostageStampShowcaseLayout() {
  const uid = useId().replace(/:/g, '');
  const cardRef = useRef(null);
  const [cardSize, setCardSize] = useState({ width: 920, height: 500 });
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
    <section
      aria-label="Arogyon ON Postage Stamp Layout"
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between snap-start"
      style={{
        background:
          'radial-gradient(110% 42% at 50% 0%, #d8ecff 0%, #98c9ff 22%, rgba(62, 152, 255, 0) 64%), radial-gradient(95% 58% at 50% 46%, #1f82ff 0%, #156fff 48%, #215bf7 100%), linear-gradient(180deg, #b8dcff 0%, #2a8aff 24%, #186eff 58%, #3456f6 88%, #6d7df7 100%)',
      }}
    >
      {/* Atmospheric Cloud & Mist Layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[1]" aria-hidden="true">
        <div
          className="absolute -top-[60px] -left-[10%] -right-[10%] h-[260px] blur-[28px]"
          style={{
            background:
              'radial-gradient(ellipse 80% 70% at 50% 15%, rgba(242, 249, 255, 0.78) 0%, rgba(195, 226, 255, 0.42) 45%, rgba(120, 185, 255, 0) 100%)',
          }}
        />
        <div
          className="absolute rounded-full pointer-events-none w-[38vw] max-w-[520px] h-[240px] bottom-[8vh] -left-[8vw] blur-[40px]"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(222, 234, 255, 0.44) 0%, rgba(162, 192, 255, 0.16) 55%, rgba(120, 160, 255, 0) 80%)',
          }}
        />
        <div
          className="absolute rounded-full pointer-events-none w-[36vw] max-w-[500px] h-[220px] bottom-[6vh] -right-[6vw] blur-[38px]"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(232, 238, 255, 0.48) 0%, rgba(170, 192, 255, 0.18) 52%, rgba(120, 155, 255, 0) 80%)',
          }}
        />
        <div
          className="absolute rounded-full pointer-events-none w-[56vw] max-w-[780px] h-[300px] -bottom-[95px] -left-[10vw] blur-[36px]"
          style={{
            background:
              'radial-gradient(ellipse at 45% 55%, rgba(245, 248, 255, 0.88) 0%, rgba(216, 226, 255, 0.58) 42%, rgba(140, 165, 255, 0) 76%)',
          }}
        />
        <div
          className="absolute rounded-full pointer-events-none w-[52vw] max-w-[720px] h-[280px] -bottom-[85px] -right-[10vw] blur-[34px]"
          style={{
            background:
              'radial-gradient(ellipse at 55% 55%, rgba(246, 248, 255, 0.88) 0%, rgba(214, 224, 255, 0.56) 44%, rgba(130, 155, 255, 0) 76%)',
          }}
        />
        <div
          className="absolute rounded-full pointer-events-none w-[72vw] max-w-[980px] h-[220px] -bottom-[105px] left-1/2 -translate-x-1/2 blur-[32px]"
          style={{
            background:
              'radial-gradient(ellipse at 50% 60%, rgba(235, 240, 255, 0.78) 0%, rgba(182, 198, 255, 0.44) 52%, rgba(110, 136, 255, 0) 80%)',
          }}
        />

        {/* Organic SVG Cloud Wisps */}
        <svg
          className="absolute inset-x-0 bottom-0 w-full h-64 opacity-50 mix-blend-screen"
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
        >
          <defs>
            <filter id={`softCloud-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.012 0.024"
                numOctaves="4"
                seed="7"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="38"
                xChannelSelector="R"
                yChannelSelector="G"
              />
              <feGaussianBlur stdDeviation="12" />
            </filter>
            <linearGradient id={`cloudFade-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="45%" stopColor="#e5eeff" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <g filter={`url(#softCloud-${uid})`}>
            <ellipse cx="180" cy="235" rx="340" ry="85" fill={`url(#cloudFade-${uid})`} />
            <ellipse cx="1260" cy="238" rx="320" ry="80" fill={`url(#cloudFade-${uid})`} />
            <ellipse cx="720" cy="255" rx="520" ry="74" fill={`url(#cloudFade-${uid})`} />
          </g>
        </svg>
      </div>

      {/* Static Grey-Gradient Dot-Grid Overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-[12]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(226, 232, 240, 0.85) 0%, rgba(148, 163, 184, 0.55) 1.3px, transparent 1.75px)',
          backgroundSize: '48px 48px',
          backgroundPosition: '24px 18px',
        }}
      />

      {/* Centered Stretched White Postage Stamp Card with Full Arogyon Content */}
      <div className="relative z-20 flex-1 w-full flex items-center justify-center px-4 sm:px-8 py-12 sm:py-16">
        <div className="w-full max-w-[960px] flex items-center justify-center">
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="w-full transition-[transform,filter] duration-300 ease-out will-change-transform"
          style={{
            transform: tilt,
            transformStyle: 'preserve-3d',
            filter:
              'drop-shadow(0 26px 40px rgba(8, 32, 118, 0.28)) drop-shadow(0 10px 18px rgba(10, 42, 138, 0.16)) drop-shadow(0 2px 5px rgba(10, 42, 138, 0.1))',
          }}
        >
          <div
            ref={cardRef}
            className="relative w-full h-[460px] sm:h-[500px] overflow-hidden flex flex-col justify-between items-center pt-8 sm:pt-10 pb-2 px-4"
            style={{
              background:
                'radial-gradient(120% 45% at 50% 0%, #ffffff 0%, #ffffff 55%, rgba(240, 247, 255, 0) 100%), radial-gradient(100% 45% at 50% 100%, #e8f1ff 0%, #f5f9ff 45%, #ffffff 100%), linear-gradient(180deg, #ffffff 0%, #fbfdff 60%, #f1f6ff 100%)',
              WebkitMaskImage: maskUrl,
              maskImage: maskUrl,
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskSize: '100% 100%',
              maskSize: '100% 100%',
            }}
          >
            {/* Subtle Grey Gradient Dot Texture & Sky Bounce Light inside the White Stamp */}
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
              style={{
                backgroundImage:
                  'radial-gradient(circle, rgba(148, 163, 184, 0.24) 1.1px, transparent 1.55px), radial-gradient(85% 32% at 50% 100%, rgba(126, 176, 255, 0.14) 0%, rgba(255, 255, 255, 0) 100%)',
                backgroundSize: '32px 32px, 100% 100%',
                backgroundPosition: '16px 16px, 0 0',
              }}
            />

            {/* Centerpiece (Arogyon + ON + Store Badges) */}
            <div className="relative z-[5] flex-1 min-h-0 w-full flex items-center justify-center px-4 pb-2">
              <img
                src={heroArogyonCenterSvg}
                alt="Arogyon on Google Play and App Store"
                className="w-full max-w-[185px] sm:max-w-[215px] h-full max-h-[195px] object-contain select-none block"
              />
            </div>

            {/* Edge-to-Edge Indian Monuments Skyline */}
            <div className="relative z-[5] w-full shrink-0 flex items-end justify-center px-2">
              <img
                src={heroSkylineSvg}
                alt="Indian Monuments Skyline"
                className="w-full h-auto max-h-[195px] sm:max-h-[230px] object-contain object-bottom select-none block"
              />
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
