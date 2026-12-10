import React, { useId, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Mail, Menu, X } from 'lucide-react';
import hitasLogoIcon from '../../assets/hitas-logo.svg';
import cosmicNebulaImg from '../../assets/textures/cosmic-nebula.jpg';
import hitasImpactVideoExt from '../../assets/hitas-impact-video-ext.mp4';
import { BorderBeam } from '../ui/border-beam';

const NAV_ITEMS = [
  { id: 'products', label: 'Products', path: '/' },
  { id: 'about', label: 'About', path: '/about' },
  { id: 'careers', label: 'Careers', path: '/careers' },
];

const CosmicHitasMark = ({ className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const clipId = `${uid}-clip`;
  const sheenGradId = `${uid}-sheen`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.04 }}
      className={`${className} will-change-transform`}
    >
      <motion.div
        animate={{ y: [-3, 3, -3], rotate: [-0.5, 0.5, -0.5] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-full h-full flex items-center justify-center"
      >
        <svg
          viewBox="0 0 512 512"
          className="relative w-full h-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <clipPath id={clipId}>
              <path d="M 128.64 359.32 A 164 164 0 0 1 359.32 128.64 L 320.83 167.13 A 110 110 0 0 0 167.13 320.83 Z" />
              <path d="M 383.36 152.68 A 164 164 0 0 1 152.68 383.36 L 191.17 344.87 A 110 110 0 0 0 344.87 191.17 Z" />
              <path d="M 84 428 C 172 320 321 171 428 84 C 340 192 191 341 84 428 Z" />
            </clipPath>

            <linearGradient id={sheenGradId} x1="80" y1="70" x2="432" y2="442" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
              <stop offset="32%" stopColor="#FFFFFF" stopOpacity="0.04" />
              <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="100%" stopColor="#E0E7FF" stopOpacity="0.16" />
              <animateTransform
                attributeName="gradientTransform"
                type="rotate"
                from="0 256 256"
                to="360 256 256"
                dur="16s"
                repeatCount="indefinite"
              />
            </linearGradient>
          </defs>

          <g clipPath={`url(#${clipId})`}>
            <image
              href={cosmicNebulaImg}
              x="0"
              y="0"
              width="512"
              height="512"
              preserveAspectRatio="xMidYMid slice"
            />
            <foreignObject x="0" y="0" width="512" height="512">
              <video
                xmlns="http://www.w3.org/1999/xhtml"
                src={hitasImpactVideoExt}
                poster={cosmicNebulaImg}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </foreignObject>
            <rect width="512" height="512" fill={`url(#${sheenGradId})`} />
          </g>
        </svg>
      </motion.div>
    </motion.div>
  );
};

const EDITORIAL_ITEMS = [
  {
    title: 'Ideas into impact',
    subtitle: 'Building thoughtful digital experiences.',
  },
  {
    title: 'Global industries',
    subtitle: 'HITAS Core across intelligent ecosystems.',
  },
  {
    title: 'Life-saving technology',
    subtitle: 'From clinical clarity to sovereign systems.',
  },
  {
    title: 'Infrastructure of tomorrow',
    subtitle: 'Designed for people, built to endure.',
  },
];

const ScrollGreyToBlackPresentation = () => {
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.72', 'end 0.35'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(0.999, latest));
    const idx = Math.floor(clamped * EDITORIAL_ITEMS.length);
    setActiveIdx(idx);
  });

  return (
    <div
      ref={containerRef}
      className="w-full max-w-5xl mx-auto px-6 py-16 sm:py-24 text-center flex flex-col items-center"
    >
      {/* Refined Editorial Eyebrow */}
      <p
        className="text-2xl sm:text-3xl text-slate-900 mb-10 tracking-[-0.02em]"
        style={{ fontFamily: "'Newsreader', Georgia, serif" }}
      >
        What we do
      </p>

      {/* Big Single-Screen Editorial Stack */}
      <div className="w-full space-y-6 sm:space-y-8">
        {EDITORIAL_ITEMS.map((item, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={item.title}
              onMouseEnter={() => setActiveIdx(idx)}
              className="cursor-pointer transition-all duration-500"
            >
              <h2
                className="text-5xl sm:text-6xl md:text-[4.75rem] leading-[1.06] tracking-[-0.025em] transition-colors duration-500"
                style={{
                  fontFamily: "'Newsreader', Georgia, serif",
                  fontWeight: 400,
                  color: isActive ? '#0F1F2E' : 'rgba(15, 23, 42, 0.14)',
                }}
              >
                {item.title}
              </h2>

              <motion.div
                initial={false}
                animate={{
                  height: isActive ? 'auto' : 0,
                  opacity: isActive ? 1 : 0,
                  marginTop: isActive ? 10 : 0,
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="text-sm sm:text-base text-slate-600 tracking-[-0.01em] font-normal">
                  {item.subtitle}
                </p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default function HeroNextLayoutOptions({ onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
    setMobileMenuOpen(false);
  };

  return (
    <section
      data-hero-section
      className="relative w-full bg-white text-slate-900 overflow-hidden flex flex-col snap-start"
    >
      {/* First screen (100vh): Header + Centered Cosmic Mark */}
      <div className="relative z-10 w-full min-h-screen flex flex-col justify-between">
        {/* Top Header */}
        <header className="relative z-20 w-full px-6 sm:px-10 lg:px-14 pt-7 sm:pt-9 flex items-center justify-between gap-2 sm:gap-4">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white hover:bg-slate-100 border border-slate-200/80 shadow-sm transition-colors shrink-0"
          >
            <img
              src={hitasLogoIcon}
              alt="HITAS Core"
              className="w-6 h-6 sm:w-8 sm:h-8 object-contain"
            />
            <span className="text-sm sm:text-base font-semibold tracking-tight text-slate-950 whitespace-nowrap">
              HITAS CORE
            </span>
          </a>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <nav className="hidden lg:flex items-center gap-6 px-6 py-2 rounded-full bg-white border border-slate-200/80 text-sm font-medium shadow-sm">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.path)}
                  className={`transition-colors ${
                    item.id === 'products'
                      ? 'text-slate-950 font-semibold'
                      : 'text-slate-500 hover:text-slate-950'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="mailto:Support@hitascore.com"
              className="relative overflow-hidden flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white hover:bg-slate-100 border border-slate-200/80 text-xs sm:text-sm font-medium text-slate-950 shadow-sm transition-all shrink-0"
            >
              <BorderBeam size={44} duration={6} colorFrom="#38bdf8" colorTo="#c084fc" borderWidth={1} />
              <Mail className="relative z-10 w-4 h-4 text-slate-600" />
              <span className="relative z-10">Contact</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white hover:bg-slate-100 border border-slate-200/80 text-slate-950 shadow-sm transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav className="relative z-20 lg:hidden mx-4 sm:mx-6 mt-3 flex flex-col gap-1 p-2 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200 text-slate-900 shadow-2xl">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.path)}
                className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  item.id === 'products'
                    ? 'bg-slate-100 text-slate-950 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        {/* Centered Cosmic Mark Section */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center">
          <CosmicHitasMark className="w-[530px] max-w-[92vw] aspect-square sm:w-[662px] sm:h-[662px] md:w-[794px] md:h-[794px] mb-4" />
        </div>
      </div>

      {/* Editorial Scroll-Reveal Presentation (Grey -> Black on Scroll) */}
      <div className="relative z-10 w-full pb-12 sm:pb-20">
        <ScrollGreyToBlackPresentation />
      </div>
    </section>
  );
}
