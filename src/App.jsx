import React, { useEffect, useState } from 'react';
import HeroNextLayoutOptions from './components/advanced-layouts/HeroNextLayoutOptions';
import TriangleBrowserSection from './components/advanced-layouts/TriangleBrowserSection';
import GlobalImpactLayout from './components/advanced-layouts/GlobalImpactLayout';
import CometExploreBanner from './components/advanced-layouts/CometExploreBanner';
import OnePhotoShowcaseLayout from './components/advanced-layouts/OnePhotoShowcaseLayout';
import CareersHomeLayout from './components/advanced-layouts/CareersHomeLayout';
import PostageStampShowcaseLayout from './components/advanced-layouts/PostageStampShowcaseLayout';
import Footer from './components/Footer';
import LegalPage, { resolveLegalDocFromPath } from './components/LegalPage';
import AboutPage from './components/AboutPage';
import CareersPage from './components/CareersPage';
import MotionAssetsPage from './components/MotionAssetsPage';

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path) => {
    if (path !== window.location.pathname) {
      window.history.pushState({}, '', path);
      setPathname(path);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOpenPage = (pageId) => {
    if (pageId === 'triangle-browser') {
      window.open('https://www.trianglebrowser.com', '_blank', 'noopener,noreferrer');
    } else if (pageId === 'hitas-bi') {
      window.open('https://hitasbi.com', '_blank', 'noopener,noreferrer');
    } else if (pageId === 'arogyon') {
      window.open('https://arogyon.com', '_blank', 'noopener,noreferrer');
    } else if (pageId === 'careers') {
      navigate('/careers');
    } else if (pageId === 'about') {
      navigate('/about');
    }
  };

  const cleanPath = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const legalDocId = resolveLegalDocFromPath(pathname);

  if (cleanPath === '/about') {
    return (
      <div className="min-h-screen w-full bg-white text-slate-900 overflow-x-hidden">
        <AboutPage onNavigate={navigate} />
        <Footer onNavigate={navigate} />
      </div>
    );
  }

  if (cleanPath === '/careers') {
    return (
      <div className="min-h-screen w-full bg-white text-slate-900 overflow-x-hidden">
        <CareersPage onNavigate={navigate} />
        <Footer onNavigate={navigate} />
      </div>
    );
  }

  if (cleanPath === '/motion-assets') {
    return (
      <div className="min-h-screen w-full bg-white text-slate-900 overflow-x-hidden">
        <MotionAssetsPage onNavigate={navigate} />
        <Footer onNavigate={navigate} />
      </div>
    );
  }

  if (cleanPath === '/one-photo') {
    return (
      <div className="min-h-screen w-full bg-white text-slate-900 overflow-x-hidden">
        <OnePhotoShowcaseLayout standalone />
        <Footer onNavigate={navigate} />
      </div>
    );
  }

  if (cleanPath === '/stamp-showcase') {
    return (
      <div className="min-h-screen w-full bg-white text-slate-900 overflow-x-hidden">
        <PostageStampShowcaseLayout onNavigate={navigate} />
        <Footer onNavigate={navigate} />
      </div>
    );
  }

  if (legalDocId) {
    return (
      <div className="min-h-screen w-full bg-white text-slate-900 overflow-x-hidden">
        <LegalPage docId={legalDocId} onNavigate={navigate} />
        <Footer onNavigate={navigate} />
      </div>
    );
  }

  return (
    <main className="relative min-h-screen w-full bg-white text-slate-900 overflow-x-hidden snap-y snap-proximity">
      <HeroNextLayoutOptions onOpenPage={handleOpenPage} onNavigate={navigate} />
      <PostageStampShowcaseLayout />
      <OnePhotoShowcaseLayout />
      <TriangleBrowserSection onOpenPage={handleOpenPage} />
      <CometExploreBanner />
      <GlobalImpactLayout onOpenPage={handleOpenPage} />
      <CareersHomeLayout onOpenCareers={() => handleOpenPage('careers')} />
      <Footer onNavigate={navigate} />
    </main>
  );
}
