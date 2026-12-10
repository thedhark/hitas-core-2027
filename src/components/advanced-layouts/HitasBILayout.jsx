import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Orb from './Orb';

const HitasBILayout = ({ onOpenPage }) => {
    return (
        <section className="relative w-full min-h-screen flex justify-center items-center bg-white overflow-hidden pb-10">
            {/* Main Card - Full Screen Adaptation */}
            <div className="relative w-full h-[90vh] mx-6 rounded-[3rem] overflow-hidden shadow-2xl shadow-slate-200/80">
                {/* Background Gradient: Luminous Sky Blue & Ice Cyan */}
                <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-sky-100 to-blue-200" />
                <div className="pointer-events-none absolute -top-24 -left-16 w-[420px] h-[420px] rounded-full bg-cyan-300/30 blur-[100px]" />
                <div className="pointer-events-none absolute -bottom-24 right-10 w-[480px] h-[480px] rounded-full bg-blue-400/25 blur-[110px]" />

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0 flex flex-col md:flex-row items-center justify-center md:justify-between px-6 md:px-24 pt-12 md:pt-0"
                >
                    <div className="flex-1 max-w-2xl z-10 flex flex-col justify-center h-1/2 md:h-auto">
                        <h2 className="text-5xl md:text-9xl font-extrabold tracking-tight text-slate-900 mb-6 md:mb-8 leading-tight">
                            Hitas<span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">BI</span>
                        </h2>
                        <div className="space-y-6 mb-8 md:mb-12">
                            <p className="text-xl md:text-4xl font-medium text-slate-800 leading-snug">
                                Business Intelligence. Engineered for Real-Time Decisions.
                            </p>

                        </div>
                        {/* CTA Button */}
                        <button
                            onClick={() => onOpenPage && onOpenPage('hitas-bi')}
                            className="group flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-full font-bold text-sm shadow-lg shadow-blue-600/25 hover:bg-blue-700 hover:scale-105 transition-all duration-300 w-fit"
                        >
                            Explore Hitas BI
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    {/* Orb Container - Centered and Responsive */}
                    <div className="flex flex-1 items-center justify-center scale-[0.8] md:scale-125 h-1/2 md:h-auto mt-[-40px] md:mt-0">
                        <div className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] flex items-center justify-center relative z-0">
                            <Orb />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HitasBILayout;
