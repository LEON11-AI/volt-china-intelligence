import React, { useState } from 'react';
import { trackEvent } from '../src/lib/analytics';
import SubmissionNotice from './SubmissionNotice';

const Hero: React.FC = () => {
  const [email, setEmail] = useState('');
  const [noticeOpen, setNoticeOpen] = useState(false);

  const handleSubscribe = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email) return;
    trackEvent('click_subscribe');
    window.open(`https://voltchina.substack.com/subscribe?email=${encodeURIComponent(email)}&simple=true`, '_blank');
    setNoticeOpen(true);
  };

  return <>
    <style>{'@keyframes hero-map-drift { 0% { transform: scale(1.06) translate3d(-0.7%, -0.4%, 0); } 50% { transform: scale(1.09) translate3d(0.2%, 0.35%, 0); } 100% { transform: scale(1.12) translate3d(0.7%, -0.25%, 0); } } @keyframes hero-title-reveal { from { opacity: 0; transform: translate3d(0, 0.45em, 0); filter: blur(5px); } to { opacity: 1; transform: translate3d(0, 0, 0); filter: blur(0); } } .hero-map-motion { animation: hero-map-drift 28s ease-in-out infinite alternate; will-change: transform; } .hero-title-line { opacity: 0; animation: hero-title-reveal 700ms cubic-bezier(0.16, 1, 0.3, 1) forwards; will-change: transform, opacity, filter; } .hero-title-line:nth-child(1) { animation-delay: 90ms; } .hero-title-line:nth-child(2) { animation-delay: 190ms; } .hero-title-line:nth-child(3) { animation-delay: 290ms; } @media (prefers-reduced-motion: reduce) { .hero-map-motion { animation: none; transform: scale(1.06); } .hero-title-line { animation: none; opacity: 1; transform: none; filter: none; } }'}</style>
    <section className="relative min-h-[100svh] overflow-hidden pb-20 pt-32 lg:pb-28 lg:pt-48">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img src="/images/china-world-intelligence-map.png" alt="" className="hero-map-motion h-full w-full object-cover object-center opacity-60" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(2, 6, 23, 0.78) 0%, rgba(2, 6, 23, 0.48) 47%, rgba(2, 6, 23, 0.82) 100%)' }} />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-0 h-full w-full max-w-7xl -translate-x-1/2">
        <div className="absolute left-10 top-20 hidden h-72 w-72 rounded-full bg-volt/10 blur-[100px] md:block" />
        <div className="absolute bottom-20 right-10 hidden h-96 w-96 rounded-full bg-blue-900/10 blur-[120px] md:block" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[90rem] px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/35 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-volt shadow-lg shadow-black/20 backdrop-blur-xl animate-fade-in-up">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-volt opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-volt" /></span>
          Independent Engineering Investigative Media
        </div>

        <h1 className="hero-title-line mx-auto mb-6 max-w-[72rem] text-3xl font-black uppercase leading-[0.95] tracking-[-0.04em] text-white [text-wrap:balance] sm:text-5xl md:text-6xl lg:text-[clamp(3.5rem,4vw,4.6rem)]">
          Decoding the Engineering Behind China&apos;s EVs and Physical AI
        </h1>

        <p className="mx-auto mb-8 max-w-3xl text-base leading-[1.55] text-slate-300 md:text-lg">
          Whenever a Chinese automaker or hardware company announces an unbelievable breakthrough, VoltChina digs into primary Chinese filings, teardown specs, and physics models to show how it actually works, what is confirmed, and what compromises it took.
        </p>

        <div className="mb-4 flex flex-col flex-wrap items-center justify-center gap-3 sm:flex-row">
          <a href="https://www.youtube.com/@VOLTCHINA" target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-volt px-5 py-3 font-bold text-white shadow-lg shadow-volt/20 transition-all hover:bg-volt-hover hover:shadow-volt/40 sm:w-auto"><i className="fa-brands fa-youtube" /> Watch on YouTube</a>
          <a href="/checker" className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-volt/50 bg-volt/15 px-5 py-3 font-bold text-white shadow-lg shadow-black/20 backdrop-blur-xl transition-all hover:border-volt hover:bg-volt/25 sm:w-auto"><i className="fa-solid fa-sliders text-volt" /> 2027 EV Buy-or-Skip Checker</a>
          <a href="/media" className="w-full rounded-lg border border-white/20 bg-slate-950/35 px-5 py-3 font-bold text-white shadow-lg shadow-black/20 backdrop-blur-xl transition-all hover:border-volt/80 hover:bg-slate-950/55 hover:shadow-volt/10 sm:w-auto">Sponsorships &amp; Media Kit</a>
          <a href="/research/byd-solid-state-battery-2026" onClick={() => trackEvent('click_public_sample')} className="w-full rounded-lg border border-white/15 bg-slate-900/40 px-5 py-3 font-semibold text-slate-200 backdrop-blur-xl transition-all hover:border-white/35 hover:text-white sm:w-auto">Public Research Sample</a>
        </div>
        <p className="mb-8 text-sm font-medium text-slate-400">Primary Chinese-language documents, BOM &amp; physics checks, and zero PR hype &mdash; built for global EV buyers, engineers, and tech consumers.</p>

        <div className="mx-auto mb-16 max-w-3xl rounded-2xl border border-white/15 bg-slate-950/45 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-center gap-2 text-volt"><i className="fa-solid fa-envelope-open-text" /><span className="text-sm font-bold uppercase tracking-wider">Free Weekly Brief</span></div>
          <h3 className="mb-3 text-lg font-medium leading-snug text-slate-300 md:text-xl"><span className="mb-2 block text-2xl font-bold text-white md:text-3xl">Get the China EV &amp; Physical AI Engineering Brief</span>A weekly source-backed brief decoding China&apos;s EV, battery, charging, smart-driving, and physical AI breakthroughs &mdash; separating confirmed facts, company claims, and real-world trade-offs.</h3>
          <p className="mb-6 text-sm text-slate-400">Includes direct links to our primary datasets &amp; the 11-page BYD All-Solid-State Battery Evidence Report.</p>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-3 sm:flex-row">
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter your email..." required className="flex-1 rounded-lg border border-white/15 bg-slate-800/45 px-4 py-3 text-white backdrop-blur-md transition-all placeholder-slate-500 focus:border-volt focus:outline-none focus:ring-1 focus:ring-volt" />
            <button type="submit" className="flex items-center justify-center whitespace-nowrap rounded-lg bg-volt px-6 py-3 font-bold text-white shadow-lg shadow-volt/20 transition-all hover:bg-volt-hover hover:shadow-volt/40">Subscribe Free</button>
          </form>
          <p className="mt-3 text-xs text-slate-500">Chinese-source documents, engineering breakdowns, and cost-teardown signals. Unsubscribe anytime.</p>
        </div>

        <div data-scroll-motion-skip className="mx-auto grid max-w-5xl grid-cols-2 gap-4 border-t border-slate-800/50 pt-8 md:grid-cols-4">
          <Stat value="1.43M+" label="YouTube Views" />
          <Stat value="6,530+" label="YouTube Subscribers" />
          <Stat value="42.3%" label="AU / UK / EU / US / CA" />
          <Stat value="Weekly" label="English Brief" />
        </div>
      </div>
    </section>
    <SubmissionNotice isOpen={noticeOpen} onClose={() => setNoticeOpen(false)} title="Subscription page opened" message="Please complete your subscription on the secure page that has just opened. VoltChina will receive your email only after you confirm there." />
  </>;
};

const Stat: React.FC<{ value: string; label: string }> = ({ value, label }) => <div className="text-center"><div className="text-2xl font-bold text-white">{value}</div><div className="text-xs uppercase tracking-wider text-slate-500">{label}</div></div>;

export default Hero;