import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import SubmissionNotice from '../../components/SubmissionNotice';
import { trackEvent } from '../lib/analytics';
import {
  DRIVER_PROFILES,
  DriverProfileId,
  evaluateDecision,
  MARKETS,
  MarketId,
  MODEL_TRACKS,
  ModelTrackId,
  RiskLevel,
  VerdictTone,
} from '../data/evCheckerData';

const MARKET_ORDER: MarketId[] = ['UK', 'AU', 'EU', 'US', 'CA'];

const verdictStyles: Record<VerdictTone, { border: string; bg: string; badge: string; icon: string }> = {
  buy: {
    border: 'border-emerald-500/40',
    bg: 'bg-emerald-950/25',
    badge: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40',
    icon: 'fa-circle-check text-emerald-400',
  },
  caution: {
    border: 'border-amber-500/40',
    bg: 'bg-amber-950/25',
    badge: 'bg-amber-500/20 text-amber-300 border border-amber-500/40',
    icon: 'fa-triangle-exclamation text-amber-400',
  },
  wait: {
    border: 'border-sky-500/40',
    bg: 'bg-sky-950/25',
    badge: 'bg-sky-500/20 text-sky-300 border border-sky-500/40',
    icon: 'fa-clock text-sky-400',
  },
  locked: {
    border: 'border-volt/60',
    bg: 'bg-red-950/30',
    badge: 'bg-volt/20 text-red-300 border border-volt/50',
    icon: 'fa-ban text-red-400',
  },
};

const riskBadgeStyles: Record<RiskLevel, string> = {
  low: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30',
  watch: 'bg-amber-500/15 text-amber-300 border border-amber-500/30',
  blocker: 'bg-red-500/20 text-red-300 border border-red-500/40',
};

const Checker: React.FC = () => {
  const [marketId, setMarketId] = useState<MarketId>('UK');
  const [profileId, setProfileId] = useState<DriverProfileId>('home_commuter');
  const [modelId, setModelId] = useState<ModelTrackId>('byd_dmi');
  const [annualDistance, setAnnualDistance] = useState<number>(MARKETS.UK.defaultAnnualDistance);
  const [email, setEmail] = useState('');
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    trackEvent('checker_coupon_copy', { code, market: marketId });
    window.setTimeout(() => {
      setCopiedCode((prev) => (prev === code ? null : prev));
    }, 2200);
  };

  const market = MARKETS[marketId];

  const handleMarketChange = (next: MarketId) => {
    setMarketId(next);
    setAnnualDistance(MARKETS[next].defaultAnnualDistance);
    trackEvent('checker_market_select', { market: next });
  };

  const result = useMemo(
    () => evaluateDecision(marketId, profileId, modelId, annualDistance),
    [marketId, profileId, modelId, annualDistance],
  );

  const maxTotal = useMemo(
    () => Math.max(...result.costs.map((c) => c.totalFiveYr), 1),
    [result.costs],
  );

  const tone = verdictStyles[result.verdictTone];
  const sliderPct = Math.min(
    100,
    Math.max(
      0,
      ((annualDistance - market.minDistance) /
        Math.max(market.maxDistance - market.minDistance, 1)) *
        100,
    ),
  );

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    trackEvent('checker_substack_subscribe', { market: marketId, model: modelId });
    window.open(
      `https://voltchina.substack.com/subscribe?email=${encodeURIComponent(email)}&simple=true`,
      '_blank',
    );
    setNoticeOpen(true);
  };

  const fmtMoney = (val: number) => {
    const abs = Math.abs(Math.round(val)).toLocaleString();
    return val < 0 ? `−${market.currency}${abs}` : `${market.currency}${abs}`;
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200">
      <Navbar forceDark />

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pt-32">
        {/* Compact High-Impact Header */}
        <section data-scroll-motion-skip className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-volt/40 bg-volt/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-red-300">
            <span className="h-2 w-2 rounded-full bg-volt" />
            Free 2027 Buyer Reality Engine · Primary-Source Verified
          </div>
          <h1 className="mx-auto mb-4 max-w-4xl text-3xl font-black tracking-tight text-white sm:text-5xl">
            Should You Actually Buy a Chinese EV or BYD Hybrid in 2027?
          </h1>
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Skip the press-release hype. Select your country and driving profile below to check{' '}
            <span className="text-slate-200">real local pricing, 5-year true running costs, servicing traps, charging limits, tariffs, and dealer risks</span>{' '}
            in 30 seconds.
          </p>
        </section>

        {/* Interactive 4-Step Control Panel */}
        <section data-scroll-motion-skip className="mb-8 rounded-2xl border border-slate-800 bg-slate-900/75 p-5 shadow-2xl shadow-black/40 sm:p-7">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 1. Market */}
            <div className="lg:col-span-5">
              <label className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-volt text-[11px] font-bold text-white">1</span>
                Your Market (Tariffs, Tax &amp; Pricing)
              </label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                {MARKET_ORDER.map((id) => {
                  const item = MARKETS[id];
                  const active = marketId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleMarketChange(id)}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all ${
                        active
                          ? 'border-volt bg-volt text-white shadow-lg shadow-volt/25'
                          : 'border-slate-700/80 bg-slate-950/60 text-slate-300 hover:border-slate-500 hover:text-white'
                      }`}
                    >
                      <span className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${active ? 'bg-black/25 text-white' : 'bg-slate-800 text-slate-300'}`}>
                        {item.id}
                      </span>
                      <span>{item.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Model */}
            <div className="lg:col-span-7">
              <label className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-volt text-[11px] font-bold text-white">2</span>
                Vehicle Category You&apos;re Considering
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {MODEL_TRACKS.map((tr) => {
                  const active = modelId === tr.id;
                  return (
                    <button
                      key={tr.id}
                      type="button"
                      onClick={() => {
                        setModelId(tr.id);
                        trackEvent('checker_model_select', { model: tr.id });
                      }}
                      className={`rounded-xl border p-3 text-left transition-all ${
                        active
                          ? 'border-volt bg-volt/15 text-white ring-1 ring-volt/60'
                          : 'border-slate-700/80 bg-slate-950/60 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-white">{tr.label}</span>
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-300">
                          {tr.badge}
                        </span>
                      </div>
                      <div className="mt-0.5 text-xs text-slate-400">{tr.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Real Driving Need */}
            <div className="lg:col-span-8">
              <label className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-volt text-[11px] font-bold text-white">3</span>
                Your Real Driving &amp; Charging Setup
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
                {DRIVER_PROFILES.map((pr) => {
                  const active = profileId === pr.id;
                  return (
                    <button
                      key={pr.id}
                      type="button"
                      onClick={() => {
                        setProfileId(pr.id);
                        trackEvent('checker_profile_select', { profile: pr.id });
                      }}
                      className={`rounded-xl border p-3 text-left transition-all ${
                        active
                          ? 'border-volt bg-volt/15 text-white ring-1 ring-volt/60'
                          : 'border-slate-700/80 bg-slate-950/60 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <div className="mb-1 flex items-center gap-2 text-sm font-bold text-white">
                        <i className={`fa-solid ${pr.icon} text-xs text-volt`} />
                        <span>{pr.label}</span>
                      </div>
                      <div className="text-xs text-slate-400">{pr.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Annual Mileage Slider */}
            <div className="lg:col-span-4">
              <label className="mb-2.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
                <span className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-volt text-[11px] font-bold text-white">4</span>
                  Annual Driving Distance
                </span>
                <span className="inline-flex items-baseline gap-1 text-sm font-extrabold text-white">
                  <span translate="no" className="notranslate tabular-nums text-base text-red-400">
                    {annualDistance.toLocaleString()}
                  </span>
                  <span translate="no" className="notranslate text-xs text-slate-300">
                    {market.distanceUnit}/yr
                  </span>
                </span>
              </label>
              <div className="rounded-xl border border-slate-700/80 bg-slate-950/60 px-4 pb-3.5 pt-8">
                <div className="relative">
                  <div
                    translate="no"
                    className="notranslate pointer-events-none absolute -top-7 -translate-x-1/2 whitespace-nowrap rounded-md border border-volt/60 bg-volt px-2 py-0.5 text-[11px] font-extrabold tabular-nums text-white shadow-md shadow-volt/30"
                    style={{ left: `clamp(48px, ${sliderPct}%, calc(100% - 48px))` }}
                  >
                    {annualDistance.toLocaleString()} {market.distanceUnit}
                  </div>
                  <input
                    type="range"
                    min={market.minDistance}
                    max={market.maxDistance}
                    step={market.stepDistance}
                    value={annualDistance}
                    onChange={(e) => setAnnualDistance(Number(e.target.value))}
                    aria-label="Annual Driving Distance"
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700 accent-volt focus:outline-none"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500">
                  <span translate="no" className="notranslate tabular-nums">
                    {market.minDistance.toLocaleString()} {market.distanceUnit}
                  </span>
                  <span className="text-slate-400">
                    5-Yr:{' '}
                    <strong translate="no" className="notranslate tabular-nums text-slate-200">
                      {(annualDistance * 5).toLocaleString()} {market.distanceUnit}
                    </strong>
                  </span>
                  <span translate="no" className="notranslate tabular-nums">
                    {market.maxDistance.toLocaleString()} {market.distanceUnit}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CARD 1: VERDICT + PRICE & GENERATION REALITY */}
        <section
          key={`verdict-${marketId}-${profileId}-${modelId}`}
          data-scroll-motion-skip
          className={`mb-8 rounded-2xl border p-6 shadow-xl ${tone.border} ${tone.bg}`}
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-4xl">
              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${tone.badge}`}>
                  <i className={`fa-solid ${tone.icon}`} />
                  {result.verdictBadge}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-300">{market.id}</span>
                  <span>{market.label} · Verified Dec 2026 Data</span>
                </span>
              </div>
              <h2 className="mb-2.5 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                {result.verdictHeadline}
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {result.verdictSummary}
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 md:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-slate-950/60 p-4">
              <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <i className="fa-solid fa-tag mr-1.5 text-volt" />
                Local Pricing &amp; Availability Reality
              </div>
              <div className="text-sm font-bold text-white">{result.localPriceLine}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{result.availabilityLine}</p>
            </div>
            <div className="rounded-xl border border-amber-500/25 bg-slate-950/60 p-4">
              <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                <i className="fa-solid fa-magnifying-glass-chart mr-1.5" />
                Hardware &amp; Spec Fact-Check (What Ads Skip)
              </div>
              <p className="text-xs leading-relaxed text-slate-300">{result.generationWarning}</p>
            </div>
          </div>
        </section>

        {/* CARD 2: 5-YEAR TRUE COST LEDGER + DEALBREAKERS */}
        <section
          key={`tco-${marketId}-${profileId}-${modelId}`}
          data-scroll-motion-skip
          className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-6 lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-extrabold text-white sm:text-xl">
                  5-Year True Cost Breakdown ({market.currency})
                </h3>
                <p className="text-xs text-slate-400">
                  Purchase price + 5-yr energy ({market.currency}{market.homeElecRate}/kWh home · {market.currency}{market.publicDcRate}/kWh DC · {market.currency}{market.petrolPerLitre}/L petrol) + official servicing + tax/FBT impact
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {result.costs.map((c) => {
                const widthPct = Math.max(18, Math.round((c.totalFiveYr / maxTotal) * 100));
                return (
                  <div
                    key={c.label}
                    className={`rounded-xl border p-4 ${
                      c.isHighlighted
                        ? 'border-volt/50 bg-slate-950/85 ring-1 ring-volt/25'
                        : 'border-slate-800 bg-slate-950/50'
                    }`}
                  >
                    <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="text-sm font-bold text-white">{c.label}</span>
                        <span className="ml-2 text-xs text-slate-400">{c.sublabel}</span>
                      </div>
                      <div className="text-lg font-black text-white">
                        <span translate="no" className="notranslate tabular-nums">{fmtMoney(c.totalFiveYr)}</span>
                        <span className="ml-1 text-[11px] font-medium text-slate-400">/ 5 yrs</span>
                      </div>
                    </div>

                    <div className="mb-3 h-3 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          c.isHighlighted ? 'bg-gradient-to-r from-volt to-red-500' : 'bg-slate-500'
                        }`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
                      <div className="rounded-lg bg-slate-900/90 px-2.5 py-1.5">
                        <div className="text-[10px] uppercase text-slate-500">Sticker / OTR</div>
                        <div translate="no" className="notranslate font-bold tabular-nums text-slate-200">{fmtMoney(c.purchasePrice)}</div>
                      </div>
                      <div className="rounded-lg bg-slate-900/90 px-2.5 py-1.5">
                        <div className="text-[10px] uppercase text-slate-500">5-Yr Energy</div>
                        <div translate="no" className="notranslate font-bold tabular-nums text-slate-200">{fmtMoney(c.fiveYrEnergy)}</div>
                      </div>
                      <div className="rounded-lg bg-slate-900/90 px-2.5 py-1.5">
                        <div className="text-[10px] uppercase text-slate-500">5-Yr Servicing</div>
                        <div translate="no" className="notranslate font-bold tabular-nums text-slate-200">{fmtMoney(c.fiveYrServicing)}</div>
                      </div>
                      <div className="rounded-lg bg-slate-900/90 px-2.5 py-1.5">
                        <div className="text-[10px] uppercase text-slate-500">5-Yr Tax / FBT</div>
                        <div
                          translate="no"
                          className={`notranslate font-bold tabular-nums ${
                            c.fiveYrTaxDelta < 0
                              ? 'text-emerald-400'
                              : c.fiveYrTaxDelta > 0
                                ? 'text-amber-300'
                                : 'text-slate-400'
                          }`}
                        >
                          {c.fiveYrTaxDelta === 0 ? 'Neutral' : fmtMoney(c.fiveYrTaxDelta)}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div key={`takeaway-${annualDistance}`} className="mt-4 rounded-xl border border-slate-700/80 bg-slate-950/70 p-3.5 text-xs leading-relaxed text-slate-300">
              <strong className="text-white">Bottom Line: </strong>
              {result.costTakeaway}
            </div>
          </div>

          {/* Dealbreakers Stopping Buyers Right Now */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-6 lg:col-span-4">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-400">
                <i className="fa-solid fa-triangle-exclamation" />
                What Stops Real Buyers Today
              </div>
              <h3 className="mb-4 text-lg font-extrabold text-white">
                Top Pre-Purchase Dealbreakers
              </h3>
              <ul className="space-y-3">
                {result.dealbreakers.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-xs leading-relaxed text-slate-300"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-volt/20 text-[10px] font-bold text-red-300">
                      {idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-slate-800 pt-4">
              <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Watch Our Deep-Dive Teardowns
              </div>
              <a
                href="https://www.youtube.com/@VOLTCHINA"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-volt px-4 py-2.5 text-sm font-bold text-white transition-all hover:bg-volt-hover"
              >
                <i className="fa-brands fa-youtube" />
                Watch Full Engineering Proof
              </a>
            </div>
          </div>
        </section>

        {/* CARD 3: 4 REAL OWNERSHIP BARRIER RADAR CARDS */}
        <section key={`barriers-${marketId}-${profileId}-${modelId}`} data-scroll-motion-skip className="mb-10">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h3 className="flex flex-wrap items-center gap-2 text-xl font-extrabold text-white sm:text-2xl">
                <span>Real-World Ownership Barrier Radar</span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-0.5 text-sm font-bold text-slate-200">
                  <span className="font-mono text-xs text-volt">{market.id}</span>
                  <span>{market.label}</span>
                </span>
              </h3>
              <p className="text-xs text-slate-400 sm:text-sm">
                Covering the exact four ownership realities Western drivers ask about most: charging infrastructure, warranty/parts/servicing, tariffs/tax, and dealer maturity.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {result.barriers.map((b) => (
              <div
                key={b.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition-colors hover:border-slate-700"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-volt">
                      <i className={`fa-solid ${b.icon}`} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {b.title}
                    </span>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${riskBadgeStyles[b.level]}`}>
                    {b.levelLabel}
                  </span>
                </div>
                <h4 className="mb-2 text-base font-bold text-white">{b.headline}</h4>
                <p className="text-xs leading-relaxed text-slate-400 sm:text-sm">{b.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CARD 4: LEAD CAPTURE + CONTEXT-AWARE OWNER RESOURCES + SPONSOR HOOK */}
        <section data-scroll-motion-skip className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Substack Lead Capture */}
          <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 lg:col-span-7">
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-volt">
              <i className="fa-solid fa-envelope-open-text" />
              Free Weekly Engineering Brief
            </div>
            <h3 className="mb-2 text-xl font-extrabold text-white">
              Track Live UK / AU / EU Prices, Tariff Changes &amp; Real Road Tests
            </h3>
            <p className="mb-5 text-sm text-slate-400">
              Every week we publish source-backed Chinese EV &amp; Physical AI breakdowns with zero PR hype — plus our free 11-page BYD All-Solid-State Battery Evidence Report.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email for free weekly updates..."
                className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-volt focus:outline-none"
              />
              <button
                type="submit"
                className="whitespace-nowrap rounded-xl bg-volt px-6 py-3 text-sm font-bold text-white shadow-lg shadow-volt/20 transition-all hover:bg-volt-hover"
              >
                Subscribe Free
              </button>
            </form>
          </div>

          {/* Context-Aware Affiliate & Brand Sponsor Card */}
          <div
            key={`aff-${marketId}-${modelId}`}
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-volt/50 bg-gradient-to-br from-red-950/40 via-slate-900/95 to-slate-950 p-6 shadow-2xl shadow-volt/15 lg:col-span-5"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-volt via-amber-400 to-volt" />
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                  <i className="fa-solid fa-tag text-amber-300" />
                  Exclusive Owner Perks · 5% Off
                </span>
                <span className="text-[11px] font-medium text-slate-400">Affiliate Partners</span>
              </div>

              <div className="space-y-3.5">
                {result.showTopByd && (
                  <div className="rounded-xl border border-volt/45 bg-slate-950/90 p-4 shadow-lg shadow-black/40">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-volt/20 text-xs text-red-300">
                          <i className="fa-solid fa-wrench" />
                        </span>
                        <span className="text-base font-extrabold text-white">
                          <span translate="no" className="notranslate">TOP BYD</span> Fitted Accessories
                        </span>
                      </div>
                      <span className="rounded-md border border-amber-400/40 bg-amber-400/15 px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-amber-300">
                        5% OFF
                      </span>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      Custom-fit floor mats, sunshades, cargo liners &amp; essentials for{' '}
                      <span translate="no" className="notranslate font-semibold text-white">
                        Atto 3, Seal, Sealion 6, Atto 2 &amp; Shark 6
                      </span>{' '}
                      (AU / UK / EU shipping).
                    </p>

                    <div className="mt-3.5 flex flex-col gap-2 sm:flex-row sm:items-center">
                      <button
                        type="button"
                        onClick={() => handleCopyCode('LEON85')}
                        className={`flex items-center justify-between gap-2 rounded-lg border border-dashed px-3 py-2 text-xs font-bold transition-all sm:w-auto ${
                          copiedCode === 'LEON85'
                            ? 'border-emerald-400/70 bg-emerald-500/20 text-emerald-300'
                            : 'border-amber-400/60 bg-slate-900 text-amber-200 hover:border-amber-300 hover:bg-slate-800'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="text-[10px] uppercase tracking-wider text-slate-400">Code</span>
                          <span translate="no" className="notranslate font-mono text-sm font-black tracking-wider text-white">
                            LEON85
                          </span>
                        </span>
                        <span translate="no" className="notranslate inline-flex items-center gap-1 text-[11px]">
                          <i className={`fa-solid ${copiedCode === 'LEON85' ? 'fa-check' : 'fa-copy'}`} />
                          {copiedCode === 'LEON85' ? 'Copied' : 'Copy'}
                        </span>
                      </button>

                      <a
                        href="https://www.topbyd.com/?ref=voltchina"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('checker_affiliate_click', { partner: 'topbyd', market: marketId })}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-volt px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-white shadow-lg shadow-volt/30 transition-all hover:bg-volt-hover hover:shadow-volt/50"
                      >
                        <span>Shop TOP BYD (Save 5%)</span>
                        <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" />
                      </a>
                    </div>
                  </div>
                )}

                {result.showTesery && (
                  <div
                    className={`rounded-xl border p-4 ${
                      result.showTopByd
                        ? 'border-slate-700/90 bg-slate-950/75'
                        : 'border-volt/45 bg-slate-950/90 shadow-lg shadow-black/40'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-extrabold text-white">
                        <span translate="no" className="notranslate">Tesery</span> EV &amp; Tesla Accessories
                      </span>
                      <span className="rounded-md border border-slate-600 bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                        5% OFF
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      Cross-shopping Model 3 / Model Y? Save 5% on Tesla cabin, floor mat &amp; charging upgrades.
                    </p>
                    <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                      <button
                        type="button"
                        onClick={() => handleCopyCode('VOLTCHINA')}
                        className={`flex items-center justify-between gap-2 rounded-lg border border-dashed px-3 py-1.5 text-xs font-bold transition-all ${
                          copiedCode === 'VOLTCHINA'
                            ? 'border-emerald-400/70 bg-emerald-500/20 text-emerald-300'
                            : 'border-slate-600 bg-slate-900 text-slate-200 hover:border-slate-400'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="text-[10px] uppercase tracking-wider text-slate-400">Code</span>
                          <span translate="no" className="notranslate font-mono text-xs font-black tracking-wider text-white">
                            VOLTCHINA
                          </span>
                        </span>
                        <span translate="no" className="notranslate inline-flex items-center gap-1 text-[11px]">
                          <i className={`fa-solid ${copiedCode === 'VOLTCHINA' ? 'fa-check' : 'fa-copy'}`} />
                          {copiedCode === 'VOLTCHINA' ? 'Copied' : 'Copy'}
                        </span>
                      </button>

                      <a
                        href="https://www.tesery.com/voltchina"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('checker_affiliate_click', { partner: 'tesery', market: marketId })}
                        className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs font-extrabold uppercase tracking-wide transition-all ${
                          result.showTopByd
                            ? 'border border-slate-600 bg-slate-800 text-white hover:border-volt hover:bg-volt'
                            : 'bg-volt text-white shadow-lg shadow-volt/30 hover:bg-volt-hover'
                        }`}
                      >
                        <span>Shop Tesery (5% Off)</span>
                        <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
                Affiliate disclosure: qualifying purchases via these links or codes may earn VoltChina a small commission at zero extra cost to you. Editorial verdicts stay 100% independent.
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-xs">
              <span className="text-slate-300">EV charger, OBD or energy brand?</span>
              <Link
                to="/media"
                className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 font-bold text-white transition-colors hover:bg-volt"
              >
                Sponsor VoltChina &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* Sources & Transparency Bar */}
        <section data-scroll-motion-skip className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-4 text-xs text-slate-500">
          <div className="mb-1.5 font-bold uppercase tracking-wider text-slate-400">
            Primary Sources &amp; Methodology (Updated Dec 2026)
          </div>
          <div className="flex flex-wrap gap-2">
            {result.sources.map((s) => (
              <span key={s} className="rounded-md border border-slate-800 bg-slate-950 px-2 py-0.5 text-[11px] text-slate-400">
                {s}
              </span>
            ))}
          </div>
          <p className="mt-2 leading-relaxed">
            Models are illustrative 5-year estimates anchored to verified December 2026 spot pricing, published dealer servicing schedules, independent road tests, and enacted tariff/tax laws. Always confirm live local dealer quotes, insurance premiums, and tax advice before buying.
          </p>
        </section>
      </main>

      <Footer />
      <SubmissionNotice
        isOpen={noticeOpen}
        onClose={() => setNoticeOpen(false)}
        title="Subscription page opened"
        message="Complete your free subscription on the Substack tab that just opened to receive weekly UK/AU/EU EV & Physical AI briefings."
      />
    </div>
  );
};

export default Checker;
