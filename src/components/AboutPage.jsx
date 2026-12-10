import React, { useEffect } from 'react';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import hitasLogoIcon from '../assets/hitas-logo.svg';

const PILLARS = [
  {
    title: 'Empirical Engineering',
    description:
      'Every architecture begins with measurable reality—eliminating speculative complexity in favor of systems that hold under real-world load.'
  },
  {
    title: 'Sovereign Infrastructure',
    description:
      'Organizations retain complete ownership over their intelligence pipelines, clinical data, and operational workflows.'
  },
  {
    title: 'Cross-Sector Depth',
    description:
      'From healthcare and business intelligence to education and spatial browsing, we build foundational tools built to endure.'
  }
];

export default function AboutPage({ onNavigate }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 flex flex-col">
      {/* Minimalist White Header */}
      <header className="relative w-full p-4 sm:p-6 lg:p-8 grid grid-cols-3 items-center gap-4 border-b border-slate-100">
        <div className="justify-self-start">
          <nav className="hidden lg:flex items-center gap-6 px-6 py-2 rounded-full bg-white border border-slate-200/80 text-sm font-medium shadow-[0_2px_16px_rgba(15,23,42,0.04)]">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="text-slate-500 hover:text-slate-950 transition-colors"
            >
              Products
            </a>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about');
              }}
              className="text-slate-950 font-semibold"
            >
              About
            </a>
            <a
              href="/careers"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/careers');
              }}
              className="text-slate-500 hover:text-slate-950 transition-colors"
            >
              Careers
            </a>
          </nav>
        </div>

        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="justify-self-center flex items-center gap-3 shrink-0"
        >
          <img src={hitasLogoIcon} alt="HITAS Core" className="w-[45px] h-[45px] object-contain" />
          <span className="text-xl font-semibold tracking-tight text-black whitespace-nowrap">HITAS CORE</span>
        </a>

        <a
          href="mailto:Support@hitascore.com"
          className="justify-self-end flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200/90 text-sm font-medium text-slate-900 shadow-[0_2px_12px_rgba(15,23,42,0.05)] transition-all shrink-0"
        >
          <Mail className="w-4 h-4 text-slate-600" />
          <span>Contact</span>
        </a>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 sm:px-8 py-16 sm:py-24">
        <div className="max-w-3xl space-y-6 pb-14 border-b border-slate-200">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            About HITAS Core
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 leading-[1.08]">
            Real value has weight.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            HITAS Core is a technology and intelligence organization headquartered in Bengaluru. We design and operate foundational software across healthcare, business intelligence, education, and spatial web systems—built for precision, longevity, and measurable consequence.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-14 border-b border-slate-200">
          {PILLARS.map((pillar) => (
            <div key={pillar.title} className="space-y-3">
              <h2 className="text-lg font-semibold text-slate-950">{pillar.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>

        {/* Ecosystem & Headquarters */}
        <div className="pt-14 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Headquarters
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
              <MapPin className="w-4 h-4 text-slate-500" />
              <span>JBR Tech Park, Whitefield, Bengaluru</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://hitasbi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-xs sm:text-sm font-medium text-slate-800 transition-colors"
            >
              <span>hitasbi.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://arogyon.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-xs sm:text-sm font-medium text-slate-800 transition-colors"
            >
              <span>arogyon.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://medflames.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-xs sm:text-sm font-medium text-slate-800 transition-colors"
            >
              <span>Medflames.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
