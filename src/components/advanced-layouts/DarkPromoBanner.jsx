import React from 'react';
import { ArrowRight } from 'lucide-react';

const DarkPromoBanner = ({ onOpenPage }) => {
    return (
        <section className="relative w-full py-24 px-6 md:px-12 bg-white overflow-hidden font-sans">
            <div className="max-w-[1240px] mx-auto relative z-10">
                <div className="bg-[#0B1121] rounded-[3rem] p-12 md:p-20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 text-white shadow-2xl border border-slate-800">

                    {/* Background Blobs/Glows */}
                    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-[3rem]">
                        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[120px]"></div>
                        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px]"></div>
                        {/* Shimmer/Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50"></div>
                    </div>

                    {/* Content */}
                    <div className="w-full relative z-10 flex flex-col items-center text-center">
                        <p className="text-lg md:text-2xl text-slate-200 max-w-2xl mb-10 leading-relaxed font-medium">
                            From intelligent ecosystems to life-saving technology, we are building the infrastructure of tomorrow.
                        </p>

                        <button
                            onClick={() => onOpenPage && onOpenPage('contact')}
                            className="group flex items-center gap-3 px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-sm shadow-xl hover:bg-indigo-50 hover:scale-105 transition-all duration-300"
                        >
                            Partner with Us
                            <ArrowRight size={16} className="text-indigo-600 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default DarkPromoBanner;
