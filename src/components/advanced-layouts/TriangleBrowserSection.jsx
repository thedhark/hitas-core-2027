import React, { useId } from 'react';
import { motion } from 'framer-motion';
import TriangleBrowserLayout from './TriangleBrowserLayout';
import PostageStampFrame from './PostageStampFrame';
import { GLOBAL_LOGOS, GlobalHitasMark } from '../LogoShowcaseSection';

const TriangleBrowserSection = ({ onOpenPage }) => {
    const uid = useId().replace(/:/g, '');

    return (
        <section
            className="relative min-h-screen w-full py-12 px-4 sm:px-8 flex flex-col justify-center items-center overflow-hidden snap-start"
            style={{
                background:
                    'radial-gradient(110% 42% at 50% 0%, #3f3f46 0%, #18181b 32%, rgba(9, 13, 22, 0) 68%), radial-gradient(95% 58% at 50% 46%, #18181b 0%, #090d16 55%, #111827 100%), linear-gradient(180deg, #27272a 0%, #090d16 48%, #1e293b 100%)',
            }}
        >
            {/* Atmospheric Dark Mist & Silver Cloud Layers */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-[1]" aria-hidden="true">
                <div
                    className="absolute -top-[60px] -left-[10%] -right-[10%] h-[240px] blur-[32px]"
                    style={{
                        background:
                            'radial-gradient(ellipse 80% 70% at 50% 15%, rgba(226, 232, 240, 0.22) 0%, rgba(148, 163, 184, 0.1) 45%, rgba(15, 23, 42, 0) 100%)',
                    }}
                />
                <div
                    className="absolute rounded-full pointer-events-none w-[56vw] max-w-[780px] h-[280px] -bottom-[95px] -left-[10vw] blur-[40px]"
                    style={{
                        background:
                            'radial-gradient(ellipse at 45% 55%, rgba(148, 163, 184, 0.22) 0%, rgba(71, 85, 105, 0.12) 45%, rgba(15, 23, 42, 0) 76%)',
                    }}
                />
                <div
                    className="absolute rounded-full pointer-events-none w-[52vw] max-w-[720px] h-[260px] -bottom-[85px] -right-[10vw] blur-[38px]"
                    style={{
                        background:
                            'radial-gradient(ellipse at 55% 55%, rgba(148, 163, 184, 0.2) 0%, rgba(71, 85, 105, 0.1) 45%, rgba(15, 23, 42, 0) 76%)',
                    }}
                />
                <svg
                    className="absolute inset-x-0 bottom-0 w-full h-56 opacity-25 mix-blend-screen"
                    viewBox="0 0 1440 260"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <filter id={`tbCloud-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
                            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.024" numOctaves="4" seed="11" result="noise" />
                            <feDisplacementMap in="SourceGraphic" in2="noise" scale="38" xChannelSelector="R" yChannelSelector="G" />
                            <feGaussianBlur stdDeviation="12" />
                        </filter>
                        <linearGradient id={`tbFade-${uid}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0" />
                            <stop offset="50%" stopColor="#94a3b8" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.65" />
                        </linearGradient>
                    </defs>
                    <g filter={`url(#tbCloud-${uid})`}>
                        <ellipse cx="220" cy="235" rx="340" ry="85" fill={`url(#tbFade-${uid})`} />
                        <ellipse cx="1220" cy="238" rx="320" ry="80" fill={`url(#tbFade-${uid})`} />
                        <ellipse cx="720" cy="255" rx="520" ry="74" fill={`url(#tbFade-${uid})`} />
                    </g>
                </svg>
            </div>

            {/* Subtle Grey Dot-Grid Overlay */}
            <div
                className="absolute inset-0 pointer-events-none z-[4]"
                aria-hidden="true"
                style={{
                    backgroundImage:
                        'radial-gradient(circle, rgba(148, 163, 184, 0.42) 1.25px, transparent 1.7px)',
                    backgroundSize: '48px 48px',
                    backgroundPosition: '24px 18px',
                }}
            />

            {/* Perforated Dark Postage Stamp Card — Matched to Arogyon Stamp Size */}
            <PostageStampFrame
                className="relative z-10 w-full max-w-[960px]"
                innerClassName="h-[460px] sm:h-[500px]"
                dropShadow="drop-shadow(0 28px 48px rgba(0, 0, 0, 0.65)) drop-shadow(0 8px 18px rgba(0, 0, 0, 0.45))"
                style={{
                    background:
                        'radial-gradient(120% 45% at 50% 0%, #27272a 0%, #18181b 55%, #09090b 100%), linear-gradient(135deg, #18181b 0%, #09090b 60%, #000000 100%)',
                }}
            >
                {/* Randomly Placed GlobalHitasMark Logos Inside Panel Edges */}
                <div className="pointer-events-none absolute -right-10 sm:-right-12 -top-8 sm:-top-10 z-[5] -rotate-[16deg] opacity-85">
                    <GlobalHitasMark
                        image={GLOBAL_LOGOS[3].image}
                        className="w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 drop-shadow-xl"
                    />
                </div>
                <div className="pointer-events-none absolute -right-6 sm:-right-8 bottom-8 sm:bottom-10 z-[5] -rotate-[8deg] opacity-80">
                    <GlobalHitasMark
                        image={GLOBAL_LOGOS[1].image}
                        className="w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 drop-shadow-lg"
                    />
                </div>
                <div className="pointer-events-none absolute -left-8 sm:-left-10 -bottom-8 sm:-bottom-10 z-[5] rotate-[22deg] opacity-85">
                    <GlobalHitasMark
                        image={GLOBAL_LOGOS[0].image}
                        className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 drop-shadow-xl"
                    />
                </div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="relative z-10 w-full h-full flex flex-col md:flex-row items-center justify-center md:justify-between px-6 md:px-14 py-8 md:py-0 gap-6"
                >
                    {/* Left Content */}
                    <div className="flex-1 max-w-sm text-center md:text-left z-10">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">
                            Triangle Browser
                        </h2>
                        <a href="https://www.trianglebrowser.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white font-medium mb-5 block text-base transition-colors">
                            www.trianglebrowser.com
                        </a>

                        <button
                            onClick={() => onOpenPage('triangle-browser')}
                            className="mt-4 md:mt-6 mx-auto md:mx-0 w-12 h-12 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full transition-all flex items-center justify-center hover:scale-110 group"
                        >
                            <span className="text-xl group-hover:translate-x-1 transition-transform">&rarr;</span>
                        </button>
                    </div>

                    {/* Right Animation - 16:9 Frame */}
                    <div className="flex flex-1 items-center justify-center w-full">
                        <div className="w-full max-w-[320px] md:max-w-[440px] aspect-video rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-black">
                            <TriangleBrowserLayout />
                        </div>
                    </div>
                </motion.div>
            </PostageStampFrame>
        </section>
    );
};

export default TriangleBrowserSection;
