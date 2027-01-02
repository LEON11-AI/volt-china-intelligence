import React, { useRef, useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import PageHero from '../../components/PageHero';
import SubmissionNotice from '../../components/SubmissionNotice';

const formName = 'media-partnership';
const encode = (data: FormData) =>
  new URLSearchParams(Array.from(data.entries()).map(([key, value]) => [key, String(value)])).toString();

const audienceStats = [
  { value: '1.43M+', label: 'Total YouTube Views' },
  { value: '6,530+', label: 'YouTube Subscribers' },
  { value: '42.3%', label: 'AU / UK / EU / US / CA' },
  { value: '3–7 Days', label: 'China-Local Production' },
];

const topMarkets = [
  { market: 'Australia', share: '11.00%', note: '#1 market · RHD EV, solar & off-grid buyers' },
  { market: 'United Kingdom', share: '7.00%', note: '#2 market · UK + EU/EEA/CH combined = 22.41%' },
  { market: 'United States', share: '5.55%', note: '#4 market · EV, portable power & tech buyers' },
  { market: 'Canada', share: '3.30%', note: '#5 market · North American EV & cold-climate adopters' },
  { market: 'Germany & Rest of EU/EEA', share: '15.41%', note: 'DE 2.71% + NL, SE, NO, CH, FR, IE & broader EU' },
];

const mediaServices = [
  {
    icon: 'fa-youtube',
    badge: 'Fast Q1 Test',
    price: '$380',
    priceNote: 'USD flat · ≈ ¥2,550 RMB',
    featured: false,
    formatValue: 'Starter Integration + Commercial Ad Clip ($380)',
    title: 'YouTube Integration + Ad Clip License',
    text: 'A 60–90s dedicated English engineering integration inside an upcoming VOLTCHINA flagship video, plus full commercial ad rights to reuse the standalone clip.',
    bullets: [
      '60–90s native-grade English integration (30-day 2,000-view guarantee)',
      'Clean standalone clip with commercial rights for Shopify, Amazon A+ & Meta ads',
      'Permanent link + promo code across our Top 5 evergreen BYD videos',
      'China domestic 2-day sample delivery — zero overseas freight',
    ],
  },
  {
    icon: 'fa-clapperboard',
    badge: 'Most Popular · Best ROI',
    price: '$680',
    priceNote: 'USD flat · ≈ ¥4,550 RMB',
    featured: true,
    formatValue: 'Standalone 2–3 Min Commercial Engineering Video ($680)',
    title: 'Standalone Commercial Engineering Video',
    text: 'A turnkey 2–3 minute broadcast-grade English technical explainer engineered for DTC product pages, Amazon A+, paid social ads, and overseas distributor decks.',
    bullets: [
      '2–3 min custom English engineering explainer + 2 broadcast 1080p data charts',
      'Perpetual commercial usage rights (Shopify, Amazon, Meta, YouTube, trade shows)',
      'FREE bonus: 60–90s VOLTCHINA YouTube integration + Top 5 evergreen BYD links',
      'Async written script sign-off via Email or WeChat (3–5 business day turnaround)',
    ],
  },
  {
    icon: 'fa-rocket',
    badge: 'Crowdfunding & Launch',
    price: '$1,200',
    priceNote: 'USD flat · ≈ ¥8,000 RMB',
    featured: false,
    formatValue: 'Kickstarter / Global Hardware Launch Deep-Dive ($1,200)',
    title: 'Launch & Kickstarter Deep-Dive Package',
    text: 'Built for Kickstarter, Indiegogo, CES, and global hardware launches that need credible, data-backed Western engineering proof to convert skeptical buyers.',
    bullets: [
      '3–5 min dedicated English engineering teardown / benchmark explainer video',
      'Dedicated VOLTCHINA YouTube feature + Substack Weekly Brief top placement',
      '3 custom 1080p comparison charts + 2 vertical 9:16 social ad cutdowns',
      'Full commercial usage rights + China-local rapid production (5–7 days)',
    ],
  },
];

const fitCategories = [
  'Portable power stations, home energy storage & EV charging hardware',
  'Automotive tech, dashcams, diagnostics & EV accessories',
  'Investing, equity research, data & financial platforms',
  'Engineering, AI, developer & productivity SaaS tools',
  'Robotics, hardware & industrial tech brands expanding globally',
];

const Media: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const feedbackRef = useRef<HTMLDivElement>(null);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const required = ['work_email', 'contact_name', 'company_brand', 'campaign_details'];

    if (required.some((name) => !String(data.get(name) ?? '').trim()) || !form.checkValidity()) {
      setError('Please complete all required fields marked * before submitting.');
      requestAnimationFrame(() => feedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
      return;
    }

    setIsSubmitting(true);
    setError('');
    setSuccessMessage('');
    try {
      if (import.meta.env.DEV) {
        await new Promise((resolve) => setTimeout(resolve, 300));
      } else {
        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encode(data),
        });
        if (!response.ok) throw new Error('Submission failed');
      }
      form.reset();
      setSuccessMessage('Inquiry received. VoltChina will reply with current availability, audience stats, and rate card within 1–2 business days.');
      setNoticeOpen(true);
    } catch {
      setError('Could not submit the form. Please email business@voltchina.net directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200">
      <Navbar forceDark />
      <main>
        <PageHero
          eyebrow="COMMERCIAL VIDEO STUDIO & MEDIA KIT"
          title="Broadcast-Grade English Engineering Videos & Global EV Audience"
          description="VoltChina partners with EV accessories, portable power, charging, OBD diagnostics, 3D printing, and robotics hardware brands — delivering turnkey native-grade English engineering product videos with full commercial ad rights alongside our 1.43M-view YouTube channel. Produced locally in China with zero overseas freight."
          matchHomeHero
        >
          <a
            href="#studio-packages"
            className="rounded-lg bg-volt px-6 py-3.5 text-center font-bold text-white shadow-lg shadow-volt/20 transition-all hover:bg-volt-hover hover:shadow-volt/40"
          >
            View Studio Packages ($380–$1,200)
          </a>
          <a
            href="#sponsor-inquiry"
            className="rounded-lg border border-white/20 bg-slate-950/35 px-6 py-3.5 text-center font-bold text-white shadow-lg shadow-black/20 backdrop-blur-xl transition-all hover:border-volt hover:bg-slate-900"
          >
            Book a Slot / Request Sample
          </a>
        </PageHero>

        <section className="border-y border-slate-800 bg-slate-900/70 py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-4 text-center md:grid-cols-4 md:gap-6">
              {audienceStats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-slate-800 bg-slate-950/70 p-5">
                  <div className="text-2xl font-black tracking-tight text-white sm:text-3xl">{stat.value}</div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
              <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-volt">Verified 12-Month Audience Geography (YouTube Studio · 413,616 Views)</p>
                <span className="text-xs text-slate-400">Top 5 Western: 29.55% &middot; UK + EU/EEA: 22.41% &middot; UK + EU + US + CA: 31.26%</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {topMarkets.map((item) => (
                  <div key={item.market} className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-bold text-white">{item.market}</span>
                      <span className="text-sm font-black text-volt">{item.share}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.note}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-col justify-between gap-2 border-t border-slate-800/80 pt-4 text-xs text-slate-400 sm:flex-row sm:items-center">
                <span><strong className="text-slate-200">China-Based Creator Advantage:</strong> Domestic China sample delivery or remote engineering integration &mdash; zero cross-border freight or customs delays for UK/EU/US/AU campaigns.</span>
                <span className="shrink-0 font-semibold text-slate-300">AU + UK + EU/EEA + US + CA = 42.26%</span>
              </div>
            </div>
          </div>
        </section>

        <section id="studio-packages" className="scroll-mt-24 border-b border-slate-800 bg-slate-950 py-20 md:scroll-mt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-3xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-volt">Studio Packages &amp; Transparent Rates</p>
              <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">Commercial English video assets + channel reach.</h2>
              <p className="text-slate-400">
                Hiring overseas English hardware creators for a single licensed technical ad clip typically costs $1,000–$3,000 plus weeks of international shipping. Every VoltChina package delivers ready-to-run commercial English creative produced locally in China, with transparent editorial disclosure.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {mediaServices.map((service) => (
                <div
                  key={service.title}
                  className={`flex flex-col rounded-2xl border p-8 ${
                    service.featured
                      ? 'border-volt bg-slate-900/90 shadow-xl shadow-volt/10 ring-1 ring-volt/40'
                      : 'border-slate-800 bg-slate-900/70'
                  }`}
                >
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-volt/10">
                      <i className={`${service.icon === 'fa-youtube' ? 'fa-brands' : 'fa-solid'} ${service.icon} text-volt`} />
                    </div>
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                        service.featured
                          ? 'border-volt/50 bg-volt/15 text-red-200'
                          : 'border-slate-700 bg-slate-950 text-slate-300'
                      }`}
                    >
                      {service.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{service.title}</h3>
                  <div className="mt-3 flex items-baseline gap-2.5">
                    <span className="text-3xl font-black tracking-tight text-white">{service.price}</span>
                    <span className="text-xs font-medium text-slate-400">{service.priceNote}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{service.text}</p>
                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-slate-800 pt-5 text-sm text-slate-300">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <i className="fa-solid fa-check mt-1 text-xs text-volt" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#sponsor-inquiry"
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-bold transition-all ${
                      service.featured
                        ? 'bg-volt text-white shadow-lg shadow-volt/20 hover:bg-volt-hover'
                        : 'border border-slate-700 bg-slate-950 text-white hover:border-volt hover:text-volt-light'
                    }`}
                  >
                    Book {service.price} Package <i className="fa-solid fa-arrow-right text-xs" />
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 md:p-7">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div className="max-w-4xl">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-volt">China Outbound Brand Fast-Track &middot; 中国出海硬件品牌专属通道</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    面向深圳 / 杭州 / 东莞及国内新能源、BYD 配件、充电桩、户外储能、OBD、3D 打印与机器人出海团队：支持<strong className="text-white">国内顺丰寄样（免国际运费与清关）</strong>、<strong className="text-white">全中文微信/邮件高效对接脚本</strong>、灵活支持美元或人民币结算，<strong className="text-white">3–7 个工作日极速交付</strong>欧美本土级英文工程商业成片与商用投流授权。
                  </p>
                </div>
                <a
                  href="#sponsor-inquiry"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-volt/50 bg-volt/10 px-5 py-3 text-sm font-bold text-white transition-all hover:bg-volt"
                >
                  提交合作需求 / 留微信号 <i className="fa-solid fa-arrow-right text-xs" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800 bg-slate-900 py-16">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-volt">Audience Fit</p>
              <h2 className="text-3xl font-bold text-white">Best-performing partner categories</h2>
              <p className="mt-4 leading-relaxed text-slate-400">
                VoltChina viewers are globally English-speaking, engineering-curious tech consumers with purchasing decision power &mdash; EV drivers, home-energy buyers, and hardware enthusiasts who value primary-source specs over marketing fluff.
              </p>
            </div>
            <div className="grid gap-3">
              {fitCategories.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-sm text-slate-200">
                  <i className="fa-solid fa-bolt mt-1 text-volt" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="sponsor-inquiry" className="scroll-mt-24 bg-slate-950 py-20 md:scroll-mt-28">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-volt">Book a Placement</p>
              <h2 className="mb-5 text-3xl font-bold text-white md:text-4xl">Request Rate Card &amp; Media Kit</h2>
              <p className="text-lg leading-relaxed text-slate-300">
                Share your product, target launch window, and preferred format. We reply directly by email within 1–2 business days with current analytics and open slots.
              </p>
              <div className="mt-8 space-y-4 text-sm text-slate-400">
                <p className="flex gap-3">
                  <i className="fa-solid fa-envelope mt-1 text-volt" />
                  <span>
                    Prefer direct email? Reach us at{' '}
                    <a href="mailto:business@voltchina.net?subject=VoltChina%20Sponsorship%20Inquiry" className="font-semibold text-white underline decoration-slate-600 underline-offset-4 hover:text-volt">
                      business@voltchina.net
                    </a>
                  </span>
                </p>
                <p className="flex gap-3">
                  <i className="fa-solid fa-shield-halved mt-1 text-volt" />
                  <span>All commercial partnerships are clearly disclosed and kept strictly separate from editorial and commissioned research conclusions.</span>
                </p>
              </div>
            </div>

            <form
              name={formName}
              method="POST"
              action="/"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              noValidate
              onSubmit={submit}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/50 md:p-8"
            >
              <input type="hidden" name="form-name" value={formName} />
              <p className="hidden">
                <label>Do not fill this out if you are human: <input name="bot-field" /></label>
              </p>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="mp_email" className="mb-2 block text-sm font-medium text-slate-200">Work email <span className="text-volt">*</span></label>
                  <input id="mp_email" name="work_email" type="email" required placeholder="you@brand.com" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none transition-colors placeholder:text-slate-500 focus:border-volt focus:ring-1 focus:ring-volt" />
                </div>
                <div>
                  <label htmlFor="mp_name" className="mb-2 block text-sm font-medium text-slate-200">Your name <span className="text-volt">*</span></label>
                  <input id="mp_name" name="contact_name" type="text" required placeholder="Name" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none transition-colors placeholder:text-slate-500 focus:border-volt focus:ring-1 focus:ring-volt" />
                </div>
                <div>
                  <label htmlFor="mp_company" className="mb-2 block text-sm font-medium text-slate-200">Company / brand <span className="text-volt">*</span></label>
                  <input id="mp_company" name="company_brand" type="text" required placeholder="Brand name & website" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none transition-colors placeholder:text-slate-500 focus:border-volt focus:ring-1 focus:ring-volt" />
                </div>
                <div>
                  <label htmlFor="mp_format" className="mb-2 block text-sm font-medium text-slate-200">Preferred package</label>
                  <select id="mp_format" name="preferred_format" defaultValue="Standalone 2–3 Min Commercial Engineering Video ($680)" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none transition-colors focus:border-volt focus:ring-1 focus:ring-volt">
                    <option value="Starter Integration + Commercial Ad Clip ($380)">Starter Integration + Commercial Ad Clip ($380)</option>
                    <option value="Standalone 2–3 Min Commercial Engineering Video ($680)">Standalone 2–3 Min Commercial Engineering Video ($680)</option>
                    <option value="Kickstarter / Global Hardware Launch Deep-Dive ($1,200)">Kickstarter / Global Hardware Launch Deep-Dive ($1,200)</option>
                    <option value="YouTube Mid-Roll Integration">YouTube Mid-Roll Integration ($280+)</option>
                    <option value="Affiliate / Long-Term Partnership">Affiliate / Long-Term Partnership</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="mp_wechat" className="mb-2 block text-sm font-medium text-slate-200">WeChat ID / Async Messaging (Optional &middot; 中国团队可留微信号快速对接)</label>
                  <input id="mp_wechat" name="wechat_or_contact" type="text" placeholder="Optional: WeChat ID or WhatsApp for faster async script & sample coordination" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none transition-colors placeholder:text-slate-500 focus:border-volt focus:ring-1 focus:ring-volt" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="mp_details" className="mb-2 block text-sm font-medium text-slate-200">Product, target timing &amp; deliverables <span className="text-volt">*</span></label>
                  <textarea id="mp_details" name="campaign_details" rows={4} required placeholder="Share your product link (Shopify / Amazon / Kickstarter), target publish date, and whether you need commercial ad-usage rights." className="w-full resize-y rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none transition-colors placeholder:text-slate-500 focus:border-volt focus:ring-1 focus:ring-volt" />
                </div>
              </div>
              <div ref={feedbackRef} className="mt-5" aria-live="polite">
                {error && <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200" role="alert">{error}</p>}
                {successMessage && <p className="rounded-lg border border-emerald-400/30 bg-emerald-400/10 p-3 text-sm text-emerald-100" role="status">{successMessage}</p>}
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-volt px-5 py-3.5 font-bold text-white shadow-lg shadow-volt/20 transition-all hover:bg-volt-hover hover:shadow-volt/40 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? 'Sending Inquiry…' : <>Request Media Kit &amp; Rates <i className="fa-solid fa-arrow-right text-xs" /></>}
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
      <SubmissionNotice
        isOpen={noticeOpen}
        onClose={() => setNoticeOpen(false)}
        title="Sponsorship inquiry received"
        message="Thank you for reaching out. VoltChina will review your campaign details and reply by email with current analytics, availability, and rates within 1–2 business days."
      />
    </div>
  );
};

export default Media;
