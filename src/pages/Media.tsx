import React, { useRef, useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import PageHero from '../../components/PageHero';
import SubmissionNotice from '../../components/SubmissionNotice';

const formName = 'media-partnership';
const encode = (data: FormData) =>
  new URLSearchParams(Array.from(data.entries()).map(([key, value]) => [key, String(value)])).toString();

const audienceStats = [
  { value: '1.42M+', label: 'Total YouTube Views' },
  { value: '6,530+', label: 'YouTube Subscribers' },
  { value: '42.3%', label: 'AU / UK / EU / US / CA' },
  { value: '0 Overseas', label: 'Sample Shipping Needed' },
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
    badge: 'Most Flexible',
    title: 'YouTube Mid-Roll Integration',
    text: 'A 60–90 second dedicated integration inside an upcoming China EV, battery, or hard-tech video, paired with a pinned comment and top-of-description tracked link.',
    bullets: [
      'Custom technical angle matched to the video topic',
      'Pinned comment + top-of-description UTM link',
      'Audience fit review prior to scripting',
    ],
  },
  {
    icon: 'fa-clapperboard',
    badge: 'High-Intent Deep Dive',
    title: 'Dedicated Product Explainer',
    text: 'A full, clearly disclosed technical explainer or walkthrough showcasing your hardware, EV/energy product, software platform, or engineering capability.',
    bullets: [
      'Script review for technical accuracy before production',
      'Visual callouts, spec comparisons & clear CTA',
      'Optional short-form vertical cut for YouTube Shorts',
    ],
  },
  {
    icon: 'fa-envelope-open-text',
    badge: 'Cross-Channel Bundle',
    title: 'YouTube + Weekly Brief Package',
    text: 'Combine YouTube reach with a featured placement in the VoltChina Weekly Brief on Substack to reach high-intent readers tracking EVs, energy, and robotics.',
    bullets: [
      'Top-of-newsletter sponsor block with tracked CTA',
      'Paired with YouTube integration for multi-touch recall',
      'Ideal for B2B tools, investing platforms, and hardware launches',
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
          eyebrow="SPONSORSHIPS & MEDIA KIT"
          title="Reach Global Tech Consumers Decoding China's EV & Physical AI Wave"
          description="VoltChina partners with portable power, home energy, EV charging, automotive tech, and investing brands through clearly disclosed YouTube integrations, technical explainers, and Weekly Brief placements — produced in China with zero overseas shipping required."
          matchHomeHero
        >
          <a
            href="#sponsor-inquiry"
            className="rounded-lg bg-volt px-6 py-3.5 text-center font-bold text-white shadow-lg shadow-volt/20 transition-all hover:bg-volt-hover hover:shadow-volt/40"
          >
            Request Rate Card &amp; Availability
          </a>
          <a
            href="https://www.youtube.com/@VOLTCHINA"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-white/20 bg-slate-950/35 px-6 py-3.5 text-center font-bold text-white shadow-lg shadow-black/20 backdrop-blur-xl transition-all hover:border-volt hover:bg-slate-900"
          >
            <i className="fa-brands fa-youtube mr-2 text-volt" />
            Explore YouTube Channel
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

        <section className="border-b border-slate-800 bg-slate-950 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-3xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-volt">Sponsorship Formats</p>
              <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">Clear formats. Transparent disclosure.</h2>
              <p className="text-slate-400">
                Every sponsorship is vetted for genuine relevance to our EV, battery, energy, and robotics audience. Full current analytics (geography, age brackets, recent views) are shared on request.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {mediaServices.map((service) => (
                <div key={service.title} className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/70 p-8">
                  <div className="mb-6 flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-volt/10">
                      <i className={`${service.icon === 'fa-youtube' ? 'fa-brands' : 'fa-solid'} ${service.icon} text-volt`} />
                    </div>
                    <span className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1 text-xs font-semibold text-slate-300">
                      {service.badge}
                    </span>
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-white">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{service.text}</p>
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
                    className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-volt hover:text-volt-light"
                  >
                    Inquire about this format <i className="fa-solid fa-arrow-right text-xs" />
                  </a>
                </div>
              ))}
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
                  <label htmlFor="mp_format" className="mb-2 block text-sm font-medium text-slate-200">Preferred format</label>
                  <select id="mp_format" name="preferred_format" defaultValue="YouTube Mid-Roll Integration" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none transition-colors focus:border-volt focus:ring-1 focus:ring-volt">
                    <option value="YouTube Mid-Roll Integration">YouTube Mid-Roll Integration</option>
                    <option value="Dedicated Product Explainer">Dedicated Product Explainer</option>
                    <option value="YouTube + Weekly Brief Bundle">YouTube + Weekly Brief Bundle</option>
                    <option value="Affiliate / Long-Term Partnership">Affiliate / Long-Term Partnership</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="mp_details" className="mb-2 block text-sm font-medium text-slate-200">Product, target timing &amp; budget range <span className="text-volt">*</span></label>
                  <textarea id="mp_details" name="campaign_details" rows={4} required placeholder="Briefly describe the product/campaign, target publish window, and approximate budget range." className="w-full resize-y rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none transition-colors placeholder:text-slate-500 focus:border-volt focus:ring-1 focus:ring-volt" />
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
