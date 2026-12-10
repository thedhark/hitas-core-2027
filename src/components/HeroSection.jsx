import React from 'react';
import hitasHero3dBg from '../assets/hitas-hero-3d.jpg';

export default function HeroSection() {
  return (
    <section className="w-full bg-white p-3 sm:p-4 snap-start">
      <div className="relative isolate w-full rounded-[22px] sm:rounded-[28px] overflow-hidden bg-white min-h-[calc(100vh-2rem)] flex items-center border border-slate-200/70">
        {/* Studio 3D Rendered Background */}
        <img
          src={hitasHero3dBg}
          alt="HITAS Core 3D Visual"
          className="absolute inset-0 w-full h-full object-cover object-center select-none"
        />

        {/* Left Editorial Typography */}
        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-8 sm:px-14 lg:px-20 py-14">
          <div className="max-w-lg space-y-6 text-left">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-slate-950">
              <span className="block">Science.</span>
              <span className="block">Systems.</span>
              <span className="block bg-gradient-to-r from-[#06D6F2] via-[#2563EB] to-[#EC268F] bg-clip-text text-transparent">
                Real Impact.
              </span>
            </h2>

            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-slate-500">
              HEALTH &nbsp;|&nbsp; INTELLIGENCE &nbsp;|&nbsp; DATA &nbsp;|&nbsp; CORE
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
