import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Copy, Download, FolderOpen, Moon, Search, Sun } from 'lucide-react';
import hitasLogoIcon from '../assets/hitas-logo.svg';

export default function MotionAssetsPage({ onNavigate }) {
  const [data, setData] = useState({ categories: [], assets: [] });
  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [darkCanvas, setDarkCanvas] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    fetch('/motion-assets/manifest.json')
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch(() => {});
  }, []);

  const filteredAssets = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.assets.filter((item) => {
      const catMatch = activeCategory === 'all' || item.category === activeCategory;
      const textMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [data.assets, activeCategory, query]);

  const handleCopySvg = async (asset) => {
    try {
      const res = await fetch(asset.url);
      const svgText = await res.text();
      await navigator.clipboard.writeText(svgText);
      setCopiedId(asset.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts
    }
  };

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 flex flex-col">
      {/* Sticky Minimalist Header */}
      <header className="sticky top-0 z-30 w-full bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="flex items-center gap-2.5 shrink-0"
          >
            <img src={hitasLogoIcon} alt="HITAS Core" className="w-8 h-8 object-contain" />
            <span className="text-lg font-semibold tracking-tight text-black">HITAS CORE</span>
          </a>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDarkCanvas((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-xs font-medium text-slate-800 transition-colors"
            >
              {darkCanvas ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{darkCanvas ? 'Light Preview' : 'Dark Preview'}</span>
            </button>

            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-950 hover:bg-slate-800 text-xs sm:text-sm font-medium text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 sm:px-8 py-12 sm:py-16">
        {/* Title & Local Directory Info */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-blue-600">
              <FolderOpen className="w-3.5 h-3.5" />
              <span>Local Motion Design Assets</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950">
              Motion &amp; Vector Asset Library
            </h1>
            <p className="text-sm text-slate-500 font-mono">
              C:\Users\DharK\Downloads\motion design assets\
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search splash, cracker, cloud..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-400"
            />
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 py-6">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
              activeCategory === 'all'
                ? 'bg-slate-950 text-white border-slate-950'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
            }`}
          >
            All ({data.assets.length})
          </button>

          {data.categories.map((cat) => {
            const count = data.assets.filter((a) => a.category === cat.id).length;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                  active
                    ? 'bg-slate-950 text-white border-slate-950'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                }`}
              >
                {cat.title} ({count})
              </button>
            );
          })}
        </div>

        {/* Asset Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-2">
          {filteredAssets.map((asset) => {
            const isCopied = copiedId === asset.id;
            return (
              <div
                key={asset.id}
                className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:border-slate-300 transition-all flex flex-col"
              >
                {/* Live Animated SVG Canvas */}
                <div
                  className={`relative h-52 flex items-center justify-center p-6 transition-colors ${
                    darkCanvas ? 'bg-slate-950' : 'bg-white'
                  }`}
                >
                  <img
                    src={asset.url}
                    alt={asset.name}
                    className="w-36 h-36 object-contain select-none"
                  />
                  <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/90 text-slate-700 border border-slate-200/80">
                    {asset.category.replace('-', ' ')}
                  </span>
                </div>

                {/* Metadata & Actions */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3 border-t border-slate-100">
                  <div>
                    <h2 className="text-sm font-semibold text-slate-950">{asset.name}</h2>
                    <p className="text-[11px] font-mono text-slate-400 truncate mt-0.5">
                      {asset.category}\{asset.filename}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleCopySvg(asset)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-medium text-slate-800 transition-colors"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{isCopied ? 'Copied' : 'Copy SVG'}</span>
                    </button>

                    <a
                      href={asset.url}
                      download={asset.filename}
                      className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-xs font-medium text-white transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>SVG</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
