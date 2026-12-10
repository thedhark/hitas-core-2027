import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const STROKES = [
    { id: 's1', stops: ['#06D6F2', '#0EA5E9', '#0284C7'], from: 'bottom-left' },
    { id: 's2', stops: ['#3730A3', '#4F46E5', '#2563EB'], from: 'top-right' },
    { id: 's3', stops: ['#6D28D9', '#9333EA', '#EC268F'], from: 'bottom-left' },
    { id: 's4', stops: ['#EA580C', '#FF4D2E', '#FB923C'], from: 'top-right' },
    { id: 's5', stops: ['#06D6F2', '#0EA5E9', '#0284C7'], from: 'bottom-left' },
    { id: 's6', stops: ['#3730A3', '#4F46E5', '#2563EB'], from: 'top-right' },
    { id: 's7', stops: ['#6D28D9', '#9333EA', '#EC268F'], from: 'bottom-left' },
    { id: 's8', stops: ['#EA580C', '#FF4D2E', '#FB923C'], from: 'top-right' },
    { id: 's9', stops: ['#06D6F2', '#0EA5E9', '#0284C7'], from: 'bottom-left' },
    { id: 's10', stops: ['#3730A3', '#4F46E5', '#2563EB'], from: 'top-right' },
    { id: 's11', stops: ['#6D28D9', '#9333EA', '#EC268F'], from: 'bottom-left' },
    { id: 's12', stops: ['#EA580C', '#FF4D2E', '#FB923C'], from: 'top-right' }
];

const BLADE_PATH =
    'M 0 36 C 120 6, 260 0, 500 0 C 740 0, 880 6, 1000 36 C 880 66, 740 72, 500 72 C 260 72, 120 66, 0 36 Z';

const IndustriesGraphicLayout = () => {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, amount: 0.15 });

    return (
        <section className="relative w-full py-20 bg-white flex flex-col items-center justify-center overflow-hidden">
            <div className="relative z-10 w-full max-w-[1200px] px-8 sm:px-12 mb-12 text-center">
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
                    Industries We Empower
                </h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                    Delivering tailored intelligence and diverse solutions across critical sectors.
                </p>
            </div>

            {/* 12 Level, Evenly-Spaced 45° Tapered Strokes (Pure Visual Motif) */}
            <div
                ref={containerRef}
                className="relative z-10 w-full max-w-[1380px] mx-auto px-6 sm:px-10 grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-4 lg:gap-2"
            >
                {STROKES.map((stroke, index) => {
                    const isFromTopRight = stroke.from === 'top-right';
                    const startX = isFromTopRight ? 100 : -100;
                    const startY = isFromTopRight ? -100 : 100;

                    return (
                        <div
                            key={stroke.id}
                            className="relative w-full h-56 sm:h-64 flex items-center justify-center"
                        >
                            <div className="-rotate-45 flex items-center justify-center">
                                <motion.div
                                    initial={{ x: startX, y: startY, opacity: 0 }}
                                    animate={
                                        isInView
                                            ? { x: 0, y: 0, opacity: 1 }
                                            : { x: startX, y: startY, opacity: 0 }
                                    }
                                    transition={{
                                        duration: 0.75,
                                        delay: index * 0.08,
                                        ease: [0.22, 1, 0.36, 1]
                                    }}
                                    className="w-[210px] sm:w-[240px] h-4 sm:h-5 drop-shadow-[0_10px_18px_rgba(15,23,42,0.18)]"
                                >
                                    <svg
                                        viewBox="0 0 1000 72"
                                        preserveAspectRatio="none"
                                        aria-hidden="true"
                                        className="w-full h-full"
                                    >
                                        <defs>
                                            <linearGradient
                                                id={`blade-grad-${stroke.id}`}
                                                x1="0%"
                                                y1="0%"
                                                x2="100%"
                                                y2="0%"
                                            >
                                                <stop offset="0%" stopColor={stroke.stops[0]} />
                                                <stop offset="50%" stopColor={stroke.stops[1]} />
                                                <stop offset="100%" stopColor={stroke.stops[2]} />
                                            </linearGradient>
                                            <linearGradient
                                                id={`blade-sheen-${stroke.id}`}
                                                x1="0%"
                                                y1="0%"
                                                x2="0%"
                                                y2="100%"
                                            >
                                                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
                                                <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0" />
                                                <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
                                            </linearGradient>
                                        </defs>
                                        <path d={BLADE_PATH} fill={`url(#blade-grad-${stroke.id})`} />
                                        <path d={BLADE_PATH} fill={`url(#blade-sheen-${stroke.id})`} />
                                    </svg>
                                </motion.div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default IndustriesGraphicLayout;
