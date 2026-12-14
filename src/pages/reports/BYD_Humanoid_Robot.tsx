import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import PageHero from '../../../components/PageHero';

const BYD_Humanoid_Robot: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const navigate = useNavigate();

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    const ref = document.referrer;
    try {
      const sameOrigin = ref && new URL(ref).origin === window.location.origin;
      if (sameOrigin) navigate(-1); else navigate('/research');
    } catch { navigate('/research'); }
  };

  const syncIframeHeight = () => {
    const el = iframeRef.current;
    if (!el) return;
    try {
      const h = Math.max(
        el.contentWindow?.document?.documentElement?.scrollHeight || 0,
        el.contentWindow?.document?.body?.scrollHeight || 0,
        900
      );
      el.style.height = `${h + 32}px`;
    } catch {}
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans">
      <Navbar forceDark />
      <main>
        <PageHero compact eyebrow="EDITORIAL ANALYSIS" title="BYD Humanoid Robotics" description="Editorial analysis of BYD reported humanoid-robotics roadmaps and manufacturing ambitions.">
          <a href="/research" className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-slate-950/35 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-black/20 backdrop-blur-xl transition-all hover:border-volt hover:bg-slate-900">Browse Research <i className="fa-solid fa-arrow-right text-xs" /></a>
        </PageHero>
        <section className="bg-slate-950 px-4 pb-20 pt-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
          <div className="flex justify-between items-center mb-6">
            <a href="#" onClick={handleBack} className="text-volt hover:text-volt-light flex items-center gap-2">
              <i className="fa-solid fa-arrow-left"></i>
              Back
            </a>
            <a href="https://voltchina.substack.com/subscribe" target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-md bg-volt hover:bg-volt-hover text-white text-sm font-semibold">Subscribe for Access</a>
          </div>
          <iframe
            ref={iframeRef}
            title="BYD Humanoid Robot Strategy Analysis"
            src="/reports/byd-humanoid-robot.html"
            onLoad={() => {
              syncIframeHeight();
              window.setTimeout(syncIframeHeight, 600);
              window.setTimeout(syncIframeHeight, 1500);
            }}
            className="w-full rounded-xl border border-slate-800 bg-slate-950"
            style={{ minHeight: '1100px' }}
          />
        </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BYD_Humanoid_Robot;
