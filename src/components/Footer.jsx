import React from 'react';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import hitasLogoIcon from '../assets/hitas-logo.svg';
import SingularityHitasMark from './SingularityHitasMark';

const ECOSYSTEM_LINKS = [
  { label: 'hitasbi.com', tag: 'BI', href: 'https://hitasbi.com' },
  { label: 'arogyon.com', tag: 'Health', href: 'https://arogyon.com' },
  { label: 'Medflames.com', tag: 'Clinical', href: 'https://medflames.com' },
  { label: 'trianglebrowser.com', tag: 'Web', href: 'https://www.trianglebrowser.com' }
];

const LEGAL_LINKS = [
  { label: 'Terms of Service', shortLabel: 'Terms', path: '/terms-of-service' },
  { label: 'Privacy Policy', shortLabel: 'Privacy', path: '/privacy-policy' },
  { label: 'Cancellation & Refunds', shortLabel: 'Refunds', path: '/refund-policy' },
  { label: 'Conditions', shortLabel: 'Conditions', path: '/conditions' },
  { label: 'Data & API Policy', shortLabel: 'Data Policy', path: '/data-policy' }
];

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/hitascore/' },
  { label: 'X (Twitter)', href: 'https://x.com/HitasCore/' },
  { label: 'Instagram', href: 'https://www.instagram.com/hitas.core/' }
];

export default function Footer({ onNavigate }) {
  const handleLegalClick = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <footer className="relative w-full bg-black text-slate-400 overflow-hidden snap-start border-t border-white/10">
      {/* Oversized Black-Hole Singularity HITAS Core Logos bleeding off Bottom-Left & Bottom-Right */}
      <SingularityHitasMark
        timeOffset={0}
        className="pointer-events-none absolute -left-20 sm:-left-28 lg:-left-36 -bottom-16 sm:-bottom-24 lg:-bottom-28 w-56 h-56 sm:w-80 sm:h-80 lg:w-[28rem] lg:h-[28rem] opacity-95 select-none"
      />
      <SingularityHitasMark
        timeOffset={4.5}
        className="pointer-events-none absolute -right-20 sm:-right-28 lg:-right-36 -bottom-16 sm:-bottom-24 lg:-bottom-28 w-56 h-56 sm:w-80 sm:h-80 lg:w-[28rem] lg:h-[28rem] opacity-95 select-none"
      />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-10">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-14 border-b border-white/10">
          {/* Brand & Official Entity */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <img
                src={hitasLogoIcon}
                alt="HITAS Core"
                className="w-9 h-9 object-contain"
              />
              <span className="text-xl font-semibold tracking-tight text-white">
                HITAS <span className="font-light text-blue-400">Core</span>
              </span>
            </div>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Health &amp; Sovereign Intelligence infrastructure for clinical analytics, enterprise automation, and connected platforms.
            </p>

            <div className="pt-1 space-y-2.5 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <span>JBR Tech Park, Whitefield, Bengaluru</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                <a
                  href="mailto:Support@hitascore.com"
                  className="hover:text-white transition-colors"
                >
                  Support@hitascore.com
                </a>
              </div>
            </div>
          </div>

          {/* Ecosystem Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Ecosystem
            </h3>
            <ul className="space-y-3">
              {ECOSYSTEM_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-white/10 text-slate-300 border border-white/15">
                      {item.tag}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Pages */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Legal
            </h3>
            <ul className="space-y-3 text-sm">
              {LEGAL_LINKS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLegalClick(e, item.path)}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Connect
            </h3>
            <ul className="space-y-3 text-sm">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} HITAS Core. All rights reserved.</span>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLegalClick(e, item.path)}
                className="hover:text-white transition-colors"
              >
                {item.shortLabel}
              </a>
            ))}
          </div>
        </div>

        {/* Architectural Oversized Wordmark */}
        <div
          aria-hidden="true"
          className="relative z-10 mt-12 sm:mt-16 select-none overflow-hidden text-center"
        >
          <span className="block text-[clamp(3.25rem,13vw,10.5rem)] font-bold tracking-[-0.04em] leading-[0.85] text-white/[0.06]">
            HITAS CORE
          </span>
        </div>
      </div>
    </footer>
  );
}
