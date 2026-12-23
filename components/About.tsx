import React from 'react';

const About: React.FC = () => (
  <section id="about" className="scroll-mt-24 border-t border-slate-900 bg-slate-950 py-16 md:scroll-mt-28 md:py-20">
    <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-[auto_1fr] md:items-start lg:px-8">
      <img src="/VC.png" alt="VoltChina" loading="lazy" width="88" height="88" className="h-20 w-20 rounded-xl object-cover shadow-2xl md:h-24 md:w-24" />
      <div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-volt">About VoltChina</p>
        <h2 className="text-3xl font-bold text-white md:text-4xl">Decoding the Engineering Behind China&rsquo;s EVs and Physical AI</h2>
        <p className="mt-4 max-w-4xl leading-relaxed text-slate-300">
          Founded by <strong className="font-semibold text-white">Leon</strong>, VoltChina is an independent English-language engineering investigative media outlet covering China&rsquo;s electric vehicles, batteries, megawatt charging, smart driving, and physical AI.
        </p>
        <p className="mt-4 max-w-4xl leading-relaxed text-slate-400">
          Whenever a Chinese company announces an unbelievable new technology, global viewers come to VoltChina to see how it actually works, how much is real, and what compromises it took. Working directly from Chinese-language primary sources&mdash;MIIT regulatory filings, patent records, BOM specs, financial disclosures, and physics models&mdash;we strictly separate confirmed facts, company claims, and open verification gaps.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold">
          <a href="https://www.youtube.com/@VOLTCHINA" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2 text-slate-200 transition-colors hover:border-volt hover:text-white">
            <i className="fa-brands fa-youtube text-volt" /> YouTube (@VOLTCHINA)
          </a>
          <a href="https://voltchina.substack.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2 text-slate-200 transition-colors hover:border-volt hover:text-white">
            <i className="fa-solid fa-envelope-open-text text-volt" /> Weekly Brief (Substack)
          </a>
          <a href="https://x.com/VoltChinaEV" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2 text-slate-200 transition-colors hover:border-volt hover:text-white">
            <i className="fa-brands fa-x-twitter text-volt" /> X (@VoltChinaEV)
          </a>
          <a href="mailto:business@voltchina.net" className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2 text-slate-200 transition-colors hover:border-volt hover:text-white">
            <i className="fa-solid fa-envelope text-volt" /> business@voltchina.net
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default About;
