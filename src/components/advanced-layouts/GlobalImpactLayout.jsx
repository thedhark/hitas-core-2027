import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import medflamesLogo from '../../assets/medflames-logo.png';
import PostageStampFrame from './PostageStampFrame';
import { GLOBAL_LOGOS, GlobalHitasMark } from '../LogoShowcaseSection';

const GlobalImpactLayout = ({ onOpenPage }) => {
    const uid = useId().replace(/:/g, '');

    return (
        <section
            className="relative w-full py-20 px-4 md:px-12 flex flex-col justify-center items-center font-sans overflow-hidden group/section snap-start"
            style={{
                background:
                    'radial-gradient(110% 45% at 50% 0%, #f0f9ff 0%, #bae6fd 26%, rgba(125, 211, 252, 0) 66%), radial-gradient(95% 58% at 50% 48%, #60a5fa 0%, #3b82f6 52%, #6366f1 100%), linear-gradient(180deg, #e0f2fe 0%, #7dd3fc 24%, #38bdf8 54%, #60a5fa 86%, #93c5fd 100%)',
            }}
        >
            {/* Bright Atmospheric Cloud & Mist Layers */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-[1]" aria-hidden="true">
                <div
                    className="absolute -top-[60px] -left-[10%] -right-[10%] h-[260px] blur-[28px]"
                    style={{
                        background:
                            'radial-gradient(ellipse 80% 70% at 50% 15%, rgba(255, 255, 255, 0.9) 0%, rgba(224, 242, 254, 0.55) 45%, rgba(186, 230, 253, 0) 100%)',
                    }}
                />
                <div
                    className="absolute rounded-full pointer-events-none w-[56vw] max-w-[780px] h-[280px] -bottom-[95px] -left-[10vw] blur-[36px]"
                    style={{
                        background:
                            'radial-gradient(ellipse at 45% 55%, rgba(255, 255, 255, 0.94) 0%, rgba(224, 242, 254, 0.68) 42%, rgba(186, 230, 253, 0) 76%)',
                    }}
                />
                <div
                    className="absolute rounded-full pointer-events-none w-[52vw] max-w-[720px] h-[260px] -bottom-[85px] -right-[10vw] blur-[34px]"
                    style={{
                        background:
                            'radial-gradient(ellipse at 55% 55%, rgba(255, 255, 255, 0.94) 0%, rgba(224, 242, 254, 0.66) 44%, rgba(186, 230, 253, 0) 76%)',
                    }}
                />
                <svg
                    className="absolute inset-x-0 bottom-0 w-full h-56 opacity-60 mix-blend-screen"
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
                            <stop offset="45%" stopColor="#f0f9ff" stopOpacity="0.55" />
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

            {/* Crisp Grey-Gradient Dot-Grid Overlay */}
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

            {/* Bright Luminous Perforated Postage Stamp Card */}
            <PostageStampFrame
                className="relative z-10 w-full max-w-[1300px]"
                innerClassName="h-auto min-h-[480px] md:h-[480px] flex flex-col items-center justify-between py-8 md:py-6"
                dropShadow="drop-shadow(0 24px 44px rgba(14, 116, 214, 0.24)) drop-shadow(0 8px 18px rgba(56, 189, 248, 0.18))"
                style={{
                    background:
                        'radial-gradient(120% 45% at 50% 0%, #ffffff 0%, #ffffff 65%, rgba(240, 249, 255, 0) 100%), radial-gradient(100% 45% at 50% 100%, #e0f2fe 0%, #f8fcff 45%, #ffffff 100%), linear-gradient(180deg, #ffffff 0%, #ffffff 65%, #f0f9ff 100%)',
                }}
            >
                {/* Randomly Placed GlobalHitasMark Logos Inside Panel Edges */}
                <div className="pointer-events-none absolute -left-10 sm:-left-12 -top-10 sm:-top-12 z-[5] rotate-[14deg] opacity-90">
                    <GlobalHitasMark
                        image={GLOBAL_LOGOS[2].image}
                        className="w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 drop-shadow-xl"
                    />
                </div>
                <div className="pointer-events-none absolute -left-6 sm:-left-8 bottom-10 sm:bottom-12 z-[5] rotate-[10deg] opacity-85">
                    <GlobalHitasMark
                        image={GLOBAL_LOGOS[0].image}
                        className="w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 drop-shadow-lg"
                    />
                </div>
                <div className="pointer-events-none absolute -right-8 sm:-right-10 -bottom-8 sm:-bottom-10 z-[5] -rotate-[20deg] opacity-90">
                    <GlobalHitasMark
                        image={GLOBAL_LOGOS[3].image}
                        className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 drop-shadow-xl"
                    />
                </div>

                {/* Bright Sky Bounce Glows & Subtle Grey Gradient Dots inside Card */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage:
                                'radial-gradient(circle, rgba(148, 163, 184, 0.2) 1.1px, transparent 1.55px)',
                            backgroundSize: '32px 32px',
                            backgroundPosition: '16px 16px',
                        }}
                    />
                    <div
                        className="absolute top-[-24%] right-[-10%] w-[560px] h-[560px] rounded-full blur-[120px] opacity-30 bg-sky-200"
                    />
                    <div
                        className="absolute bottom-[-24%] left-[-10%] w-[560px] h-[560px] rounded-full blur-[120px] opacity-25 bg-blue-300"
                    />
                </div>

                {/* Content Z-Index Wrapper */}
                <div className="relative z-10 flex flex-col items-center justify-between w-full h-full px-4 py-2">
                    {/* 1. Header with Dividers */}
                    <motion.div
                        initial={{ y: -10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        className="flex items-center gap-4 w-full max-w-[300px] md:max-w-[400px] mt-1"
                    >
                        <div className="h-[1px] flex-1 bg-sky-200/90"></div>
                        <span className="text-[10px] md:text-xs font-bold text-sky-700/80 uppercase tracking-[0.2em] whitespace-nowrap">Together for Health</span>
                        <div className="h-[1px] flex-1 bg-sky-200/90"></div>
                    </motion.div>

                    {/* 2. Hero Logo */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.1, duration: 0.6 }}
                        className="flex-1 flex items-center justify-center -my-2"
                    >
                        <img
                            src={medflamesLogo}
                            alt="Medflames"
                            className="h-32 md:h-60 w-auto object-contain drop-shadow-2xl filter brightness-105"
                        />
                    </motion.div>

                    {/* 3. Bottom Section: Icons & CTA */}
                    <div className="flex flex-col items-center gap-4 w-full mb-1">
                        {/* Icons Row */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            className="flex flex-wrap justify-center gap-x-6 md:gap-x-14 gap-y-4"
                        >
                            {[
                                { icon: "💼", label: "HR Services", color: "text-blue-600", border: "border-blue-100" },
                                { icon: "👤", label: "Prep Platform", color: "text-rose-600", border: "border-rose-100" },
                                { icon: "💚", label: "Community", color: "text-emerald-600", border: "border-emerald-100" },
                                { icon: "🔬", label: "Diagnostics", color: "text-indigo-600", border: "border-indigo-100" },
                                { icon: "🎓", label: "Researchers", color: "text-violet-600", border: "border-violet-100" },
                                { icon: "❤️", label: "Health & Science", color: "text-red-500", border: "border-red-100" }
                            ].map((item, idx) => (
                                <div key={idx} className="flex flex-col items-center gap-2 md:gap-2.5 group cursor-pointer min-w-[60px] md:min-w-[70px]">
                                    <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-md shadow-sky-100/80 border flex items-center justify-center text-lg md:text-xl group-hover:-translate-y-1 group-hover:shadow-lg transition-all duration-300 ${item.color} ${item.border}`}>
                                        {item.icon}
                                    </div>
                                    <span className="text-[9px] md:text-[10px] font-bold text-slate-600 group-hover:text-sky-700 transition-colors text-center leading-tight whitespace-nowrap">{item.label}</span>
                                </div>
                            ))}
                        </motion.div>

                        {/* CTA Button */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="mt-2"
                        >
                            <a
                                href="https://www.medflames.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-2.5 md:py-3 rounded-full font-bold shadow-lg shadow-sky-400/35 hover:shadow-sky-500/45 hover:scale-105 transition-all duration-300 flex items-center gap-2 text-sm md:text-base cursor-pointer z-50 relative"
                            >
                                Explore Medflames
                                <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                            </a>
                        </motion.div>

                        <a href="https://www.medflames.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-sky-600 font-medium text-xs mt-3 transition-colors z-20 relative">
                            www.medflames.com
                        </a>
                    </div>
                </div>
            </PostageStampFrame>
        </section>
    );
};

export default GlobalImpactLayout;
