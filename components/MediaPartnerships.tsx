import React from 'react';
import { Link } from 'react-router-dom';

const MediaPartnerships: React.FC = () => <section id="media-partnerships" className="scroll-mt-24 border-t border-slate-800 bg-slate-950 py-14 md:scroll-mt-28 md:py-16">
  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 md:flex md:items-center md:justify-between md:gap-10 md:p-8">
      <div className="max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-volt">SPONSORSHIPS &amp; MEDIA</p>
        <h2 className="text-2xl font-bold text-white md:text-3xl">Partner With VoltChina&rsquo;s Global EV &amp; Tech Audience</h2>
        <p className="mt-3 leading-relaxed text-slate-400">We offer selective YouTube integrations, dedicated technical explainers, and Weekly Brief placements for relevant energy, automotive, investing, and hard-tech brands.</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-500">All sponsored content is clearly disclosed and kept strictly separate from editorial and commissioned research conclusions.</p>
      </div>
      <div className="mt-6 shrink-0 md:mt-0">
        <Link to="/media" className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-volt px-5 py-3 text-sm font-bold text-white shadow-lg shadow-volt/20 transition-all hover:bg-volt-hover hover:shadow-volt/40 md:w-auto">View Media Kit &amp; Formats <i className="fa-solid fa-arrow-right text-xs" /></Link>
        <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-500">1.4M+ YouTube views &middot; Direct inquiries: business@voltchina.net</p>
      </div>
    </div>
  </div>
</section>;

export default MediaPartnerships;
