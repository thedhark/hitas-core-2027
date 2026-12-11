import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import medflamesFlameLogo from '../../assets/medflames-flame-logo.svg';
import PostageStampFrame from './PostageStampFrame';

const OrangeHitasMark = ({ className = '', variant = 0 }) => {
    const uid = useId().replace(/:/g, '');
    const clipId = `${uid}-clip`;
    const gradId = `${uid}-grad`;

    const palettes = [
        ['#ef1d0a', '#f97316', '#fde047'],
        ['#dc2626', '#fb923c', '#fbbf24'],
        ['#ff6a00', '#f97316', '#fff04d'],
    ];
    const [c1, c2, c3] = palettes[variant % palettes.length];

    return (
        <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
            <defs>
                <clipPath id={clipId}>
                    <path d="M 128.64 359.32 A 164 164 0 0 1 359.32 128.64 L 320.83 167.13 A 110 110 0 0 0 167.13 320.83 Z" />
                    <path d="M 383.36 152.68 A 164 164 0 0 1 152.68 383.36 L 191.17 344.87 A 110 110 0 0 0 344.87 191.17 Z" />
                    <path d="M 84 428 C 172 320 321 171 428 84 C 340 192 191 341 84 428 Z" />
                </clipPath>
                <linearGradient id={gradId} x1="64" y1="64" x2="448" y2="448" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor={c1} />
                    <stop offset="52%" stopColor={c2} />
                    <stop offset="100%" stopColor={c3} />
                </linearGradient>
            </defs>
            <rect width="512" height="512" clipPath={`url(#${clipId})`} fill={`url(#${gradId})`} />
        </svg>
    );
};

const GlobalImpactLayout = ({ onOpenPage }) => {
    const uid = useId().replace(/:/g, '');

    return (
        <section
            className="relative min-h-screen w-full py-12 px-4 sm:px-8 flex flex-col justify-center items-center font-sans overflow-hidden group/section snap-start"
            style={{
                background:
                    'radial-gradient(110% 45% at 50% 0%, #fff7ed 0%, #fed7aa 26%, rgba(251, 146, 60, 0) 66%), radial-gradient(95% 58% at 50% 48%, #f97316 0%, #ea580c 52%, #dc2626 100%), linear-gradient(180deg, #ffedd5 0%, #fdba74 22%, #fb923c 52%, #ea580c 84%, #f97316 100%)',
            }}
        >
            {/* Warm Flame-Gradient Atmospheric Cloud & Mist Layers */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-[1]" aria-hidden="true">
                <div
                    className="absolute -top-[60px] -left-[10%] -right-[10%] h-[260px] blur-[28px]"
                    style={{
                        background:
                            'radial-gradient(ellipse 80% 70% at 50% 15%, rgba(255, 251, 235, 0.92) 0%, rgba(254, 215, 170, 0.55) 45%, rgba(251, 146, 60, 0) 100%)',
                    }}
                />
                <div
                    className="absolute rounded-full pointer-events-none w-[56vw] max-w-[780px] h-[280px] -bottom-[95px] -left-[10vw] blur-[36px]"
                    style={{
                        background:
                            'radial-gradient(ellipse at 45% 55%, rgba(255, 247, 237, 0.92) 0%, rgba(254, 215, 170, 0.65) 42%, rgba(251, 146, 60, 0) 76%)',
                    }}
                />
                <div
                    className="absolute rounded-full pointer-events-none w-[52vw] max-w-[720px] h-[260px] -bottom-[85px] -right-[10vw] blur-[34px]"
                    style={{
                        background:
                            'radial-gradient(ellipse at 55% 55%, rgba(255, 247, 237, 0.92) 0%, rgba(254, 215, 170, 0.64) 44%, rgba(251, 146, 60, 0) 76%)',
                    }}
                />
                <svg
                    className="absolute inset-x-0 bottom-0 w-full h-56 opacity-55 mix-blend-screen"
                    viewBox="0 0 1440 260"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <filter id={`impactCloud-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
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
                        <linearGradient id={`impactFade-${uid}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                            <stop offset="45%" stopColor="#fff7ed" stopOpacity="0.55" />
                            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.98" />
                        </linearGradient>
                    </defs>
                    <g filter={`url(#impactCloud-${uid})`}>
                        <ellipse cx="180" cy="235" rx="340" ry="85" fill={`url(#impactFade-${uid})`} />
                        <ellipse cx="1260" cy="238" rx="320" ry="80" fill={`url(#impactFade-${uid})`} />
                        <ellipse cx="720" cy="255" rx="520" ry="74" fill={`url(#impactFade-${uid})`} />
                    </g>
                </svg>
            </div>

            {/* Crisp Grey-Gradient Dot-Grid Overlay on Outer Sky (Big Layout Only) */}
            <div
                className="absolute inset-0 pointer-events-none z-[5]"
                aria-hidden="true"
                style={{
                    backgroundImage:
                        'radial-gradient(circle, rgba(255, 255, 255, 0.85) 0%, rgba(148, 163, 184, 0.5) 1.3px, transparent 1.75px)',
                    backgroundSize: '48px 48px',
                    backgroundPosition: '24px 18px',
                }}
            />

            {/* Perforated Warm Apricot-Orange Postage Stamp Card — Matching Flame Palette (No Black) */}
            <PostageStampFrame
                className="relative z-10 w-full max-w-[960px]"
                innerClassName="h-[460px] sm:h-[500px] flex flex-col items-center justify-between py-7 px-6"
                dropShadow="drop-shadow(0 26px 46px rgba(194, 65, 12, 0.34)) drop-shadow(0 10px 20px rgba(234, 88, 12, 0.24))"
                style={{
                    background:
                        'radial-gradient(120% 48% at 50% 0%, #fffaf5 0%, #ffedd5 52%, rgba(254, 215, 170, 0) 100%), radial-gradient(100% 48% at 50% 100%, #fdba74 0%, #fed7aa 48%, #ffedd5 100%), linear-gradient(180deg, #fff7ed 0%, #ffedd5 52%, #fed7aa 100%)',
                }}
            >
                {/* Randomly Placed Orange-Gradient HITAS Inlets Inside Panel Edges */}
                <div className="pointer-events-none absolute -left-10 sm:-left-12 -top-10 sm:-top-12 z-[5] rotate-[14deg] opacity-90">
                    <OrangeHitasMark
                        variant={0}
                        className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 drop-shadow-[0_12px_24px_rgba(234,88,12,0.28)]"
                    />
                </div>
                <div className="pointer-events-none absolute -left-6 sm:-left-8 bottom-10 sm:bottom-12 z-[5] rotate-[10deg] opacity-85">
                    <OrangeHitasMark
                        variant={1}
                        className="w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 drop-shadow-[0_10px_20px_rgba(220,38,38,0.24)]"
                    />
                </div>
                <div className="pointer-events-none absolute -right-8 sm:-right-10 -bottom-8 sm:-bottom-10 z-[5] -rotate-[20deg] opacity-90">
                    <OrangeHitasMark
                        variant={2}
                        className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 drop-shadow-[0_12px_24px_rgba(249,115,22,0.28)]"
                    />
                </div>

                {/* Warm Flame Ambient Glows inside Card */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
                    <div className="absolute top-[-24%] right-[-10%] w-[460px] h-[460px] rounded-full blur-[120px] opacity-40 bg-amber-200" />
                    <div className="absolute bottom-[-24%] left-[-10%] w-[460px] h-[460px] rounded-full blur-[120px] opacity-35 bg-orange-300" />
                </div>

                {/* Content Z-Index Wrapper */}
                <div className="relative z-10 flex flex-col items-center justify-between w-full h-full px-4 py-1">
                    {/* 1. Header with Dividers */}
                    <motion.div
                        initial={{ y: -10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        className="flex items-center gap-4 w-full max-w-[300px] md:max-w-[380px] mt-1"
                    >
                        <div className="h-[1px] flex-1 bg-orange-300/80"></div>
                        <span className="text-[10px] md:text-xs font-bold text-orange-900/75 uppercase tracking-[0.2em] whitespace-nowrap">Together for Health</span>
                        <div className="h-[1px] flex-1 bg-orange-300/80"></div>
                    </motion.div>

                    {/* 2. Custom Gradient Flame Logo + Medflames Wordmark */}
                    <motion.div
                        initial={{ scale: 0.92, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.1, duration: 0.6 }}
                        className="flex-1 flex flex-col items-center justify-center gap-2 -my-2"
                    >
                        <img
                            src={medflamesFlameLogo}
                            alt="Medflames Flame Logo"
                            className="h-24 sm:h-28 md:h-32 w-auto object-contain drop-shadow-[0_12px_24px_rgba(234,88,12,0.28)]"
                        />
                        <span className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-red-600 via-orange-600 to-amber-500 bg-clip-text text-transparent">
                            Medflames
                        </span>
                    </motion.div>

                    {/* 3. Bottom Section: Icons & CTA */}
                    <div className="flex flex-col items-center gap-3.5 w-full mb-1">
                        {/* Icons Row */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            className="flex flex-wrap justify-center gap-x-5 md:gap-x-10 gap-y-3"
                        >
                            {[
                                { icon: "💼", label: "HR Services" },
                                { icon: "👤", label: "Prep Platform" },
                                { icon: "💚", label: "Community" },
                                { icon: "🔬", label: "Diagnostics" },
                                { icon: "🎓", label: "Researchers" },
                                { icon: "❤️", label: "Health & Science" }
                            ].map((item, idx) => (
                                <div key={idx} className="flex flex-col items-center gap-1.5 group cursor-pointer min-w-[54px] md:min-w-[64px]">
                                    <div className="w-9 h-9 md:w-11 md:h-11 rounded-full bg-white/85 border border-orange-200/80 shadow-md shadow-orange-200/50 flex items-center justify-center text-base md:text-lg group-hover:-translate-y-1 group-hover:bg-white transition-all duration-300">
                                        {item.icon}
                                    </div>
                                    <span className="text-[9px] md:text-[10px] font-bold text-orange-950/75 group-hover:text-red-600 transition-colors text-center leading-tight whitespace-nowrap">{item.label}</span>
                                </div>
                            ))}
                        </motion.div>

                        {/* CTA Button */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="mt-1"
                        >
                            <a
                                href="https://www.medflames.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 hover:brightness-110 text-white px-7 py-2.5 rounded-full font-bold shadow-lg shadow-orange-500/35 hover:shadow-orange-600/45 hover:scale-105 transition-all duration-300 flex items-center gap-2 text-sm cursor-pointer z-50 relative"
                            >
                                Explore Medflames
                                <ArrowRight className="w-4 h-4" />
                            </a>
                        </motion.div>

                        <a href="https://www.medflames.com" target="_blank" rel="noopener noreferrer" className="text-orange-800/70 hover:text-red-600 font-medium text-xs transition-colors z-20 relative">
                            www.medflames.com
                        </a>
                    </div>
                </div>
            </PostageStampFrame>
        </section>
    );
};

export default GlobalImpactLayout;
