import React from 'react';
import { motion } from 'framer-motion';
import {
    Sun, Hexagon, Target
} from 'lucide-react';

// Use the newly generated 'Realism' images
import solarImg from '../../assets/images/solar_nature_hills.png'; // Updated to nature landscape
import crystalEyeImg from '../../assets/images/crystal_eye.jpg';    // Crystal split top
import crystalCityImg from '../../assets/images/crystal_city.jpg';  // Crystal split bottom

const cores = [
    {
        id: 'solar',
        title: 'Solar Dynamics',
        // Punchy Copy: Igniting Creation
        description: 'From abstract vision to shipped reality. We build the systems that build the world.',
        focus: 'Product Innovation & Creation',
        purpose: 'Create what doesn’t exist yet.',
        icon: Sun,
        color: 'from-orange-500 to-amber-500',
        text: 'text-orange-600',
        image: solarImg
    },
    {
        id: 'crystal',
        title: 'Crystal Logic',
        // Punchy Copy: Clarifying Signal
        description: 'Scaling your reach beyond boundaries. Expanding influence with absolute precision.',
        focus: 'Feedback & Information Clarity',
        purpose: 'Turn feedback into precision.',
        icon: Hexagon,
        color: 'from-pink-500 to-rose-500',
        text: 'text-pink-600',
        // Split images: Top (Eye) / Bottom (City)
        images: [crystalEyeImg, crystalCityImg]
    }
];

const CoreIntelligenceGrid = () => {
    return (
        <section className="relative w-full py-24 px-6 md:px-12 bg-white overflow-hidden">
            <div className="max-w-[1400px] mx-auto relative z-10">

                {/* Section Header */}
                <div className="text-center max-w-3xl mb-16 mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
                        Core Dimensions of Hitas
                    </h2>
                    <p className="text-xl text-slate-500 leading-relaxed">
                        We engineer the fabric of modern life.
                    </p>
                </div>

                {/* 2x2 Grid - Cinematic Realism Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {cores.map((core, index) => (
                        <motion.div
                            key={core.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            // Outer Container with Perspective
                            className="group relative h-[400px] w-full cursor-pointer perspective-1000 transform-style-3d"
                        >
                            {/* 1. Colored Glow Backend (Only on Hover) */}
                            {/* CHANGED: opacity-0 by default, opacity-100 on hover */}
                            <div className={`absolute -inset-[2px] rounded-[2.6rem] bg-gradient-to-br ${core.color} opacity-0 blur-xl group-hover:opacity-60 group-hover:blur-2xl transition-all duration-500 ease-out`} />

                            {/* 2. White Glass Border Wrapper (Always Visible) */}
                            <div className="relative h-full w-full rounded-[2.5rem] p-[3px] bg-gradient-to-br from-white/90 via-white/40 to-white/10 border border-white/60 backdrop-blur-md shadow-xl group-hover:border-white/80 transition-all">

                                {/* 3. Inner Content */}
                                <div className="relative w-full h-full bg-slate-950 rounded-[2.3rem] overflow-hidden">

                                    {/* Full Background Image with Overlay */}
                                    <div className="absolute inset-0 bg-slate-900">
                                        {core.images ? (
                                            // 50:50 Split Layout for Crystal
                                            <div className="flex flex-col h-full w-full">
                                                <div className="h-1/2 w-full relative overflow-hidden">
                                                    <img
                                                        src={core.images[0]}
                                                        alt="Crystal Top"
                                                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                                                    />
                                                </div>
                                                <div className="h-1/2 w-full relative overflow-hidden">
                                                    <img
                                                        src={core.images[1]}
                                                        alt="Crystal Bottom"
                                                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                                                    />
                                                </div>
                                            </div>
                                        ) : (
                                            // Standard Single Image
                                            <img
                                                src={core.image}
                                                alt={core.title}
                                                className={`w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ${core.id === 'solar' ? 'object-[50%_25%]' : 'object-center'}`}
                                            />
                                        )}
                                        {/* Gradient Overlay for Text Readability - Lighter */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-60 group-hover:opacity-50 transition-opacity" />
                                    </div>

                                    {/* Content Layer - Bottom Aligned */}
                                    <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col justify-end h-full z-10">

                                        {/* Title & Desc */}
                                        <div className="mb-6">
                                            <h3 className={`text-3xl font-bold mb-3 bg-gradient-to-r ${core.color} bg-clip-text text-transparent`}>
                                                {core.title}
                                            </h3>
                                            <p className="text-slate-200 text-lg font-medium leading-relaxed max-w-md group-hover:text-white transition-colors">
                                                {core.description}
                                            </p>
                                        </div>

                                        {/* Footer: Focus Pill */}
                                        <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                                            <div className="flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20">
                                                <Target size={12} className="text-white" />
                                                <span>{core.focus}</span>
                                            </div>
                                            <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-400 group-hover:text-white/80 transition-colors ml-auto">
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>

                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default CoreIntelligenceGrid;
