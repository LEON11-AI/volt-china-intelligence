export type MarketId = 'UK' | 'AU' | 'EU' | 'US' | 'CA';
export type DriverProfileId = 'home_commuter' | 'no_home_charger' | 'highway_long' | 'company_tax';
export type ModelTrackId = 'byd_dmi' | 'byd_ev' | 'vw_l5' | 'xpeng_l03';
export type VerdictTone = 'buy' | 'caution' | 'wait' | 'locked';
export type RiskLevel = 'low' | 'watch' | 'blocker';

export interface MarketMeta {
  id: MarketId;
  label: string;
  shortLabel: string;
  flag: string;
  currency: string;
  distanceUnit: 'miles' | 'km';
  defaultAnnualDistance: number;
  minDistance: number;
  maxDistance: number;
  stepDistance: number;
  homeElecRate: number;      // per kWh in local currency
  publicDcRate: number;      // per kWh in local currency
  petrolPerLitre: number;    // per L in local currency
  tariffSummary: string;
  taxRuleSummary: string;
  chargingInfraSummary: string;
  dealerNetworkSummary: string;
  topPolicyRisk: RiskLevel;
  topInfraRisk: RiskLevel;
  topDealerRisk: RiskLevel;
}

export interface BarrierCard {
  id: string;
  icon: string;
  title: string;
  level: RiskLevel;
  levelLabel: string;
  headline: string;
  detail: string;
}

export interface CostOption {
  label: string;
  sublabel: string;
  purchasePrice: number;
  fiveYrEnergy: number;
  fiveYrServicing: number;
  fiveYrTaxDelta: number; // negative = tax savings, positive = extra tax vs best alternative
  totalFiveYr: number;
  isHighlighted?: boolean;
}

export interface CheckerEvaluation {
  verdictTone: VerdictTone;
  verdictBadge: string;
  verdictHeadline: string;
  verdictSummary: string;
  localPriceLine: string;
  availabilityLine: string;
  generationWarning: string;
  costs: CostOption[];
  costTakeaway: string;
  barriers: BarrierCard[];
  dealbreakers: string[];
  showTopByd: boolean;
  showTesery: boolean;
  sources: string[];
}

export const MARKETS: Record<MarketId, MarketMeta> = {
  UK: {
    id: 'UK',
    label: 'United Kingdom',
    shortLabel: 'UK (£)',
    flag: '🇬🇧',
    currency: '£',
    distanceUnit: 'miles',
    defaultAnnualDistance: 10000,
    minDistance: 5000,
    maxDistance: 25000,
    stepDistance: 1000,
    homeElecRate: 0.065,   // Octopus off-peak 6.5p/kWh
    publicDcRate: 0.83,    // UK public DC avg 83p/kWh
    petrolPerLitre: 1.506, // GOV.UK Dec 14, 2026
    tariffSummary: '10% China EV import tariff today; mid-Dec 2026 reports confirm London is weighing an increase toward EU CVD levels (up to 45.3%).',
    taxRuleSummary: '2026/27 BiK is 4% for pure EV vs 7%–16% for PHEVs (rising to 18%–20% in Apr 2028); Apr 2028 eVED adds 3p/mi EV vs 1.5p/mi PHEV.',
    chargingInfraSummary: '0 public BYD 1,500kW Flash Chargers live in Dec 2026 (Manchester Failsworth installed, awaiting public opening; 12 UK sites pushed to Apr 2027).',
    dealerNetworkSummary: 'BYD UK delivered ~38,000 units in H1 2026 (+95% YoY) with rapid dealer expansion; watch Insurance Groups 32–40 on Seal U DM-i and body-panel lead times.',
    topPolicyRisk: 'watch',
    topInfraRisk: 'watch',
    topDealerRisk: 'low',
  },
  AU: {
    id: 'AU',
    label: 'Australia',
    shortLabel: 'Australia (A$)',
    flag: '🇦🇺',
    currency: 'A$',
    distanceUnit: 'km',
    defaultAnnualDistance: 15000,
    minDistance: 8000,
    maxDistance: 35000,
    stepDistance: 1000,
    homeElecRate: 0.14,    // Blended rooftop solar / off-peak A$0.08–0.22
    publicDcRate: 0.68,    // AU public DC avg
    petrolPerLitre: 1.95,
    tariffSummary: '0% China EV tariff — 85% of Australian EVs are China-built and BEVs hit 24.9% share in Aug 2026 (surpassing petrol).',
    taxRuleSummary: 'ATO repealed the PHEV FBT exemption on Apr 1, 2025. Pure BEVs under A$75K keep 100% FBT exemption through Mar 31, 2027 — a A$18K–A$25K 5-yr Novated Lease swing to BEV.',
    chargingInfraSummary: 'IEA GEVO 2026 shows only 11,100 public chargers (41 EVs per charger vs 9.5 in China). BYD 1,500kW Flash Chargers delayed to Q4 2027 (mass rollout 2028).',
    dealerNetworkSummary: 'BYD Australia crossed 10,025 monthly sales (+153% YoY) with broad metro coverage; watch regional service spacing, JLR Federal Court injunction on Ti 7, and spare-parts wait times.',
    topPolicyRisk: 'low',
    topInfraRisk: 'watch',
    topDealerRisk: 'low',
  },
  EU: {
    id: 'EU',
    label: 'Europe (Germany / EU)',
    shortLabel: 'EU / DE (€)',
    flag: '🇪🇺',
    currency: '€',
    distanceUnit: 'km',
    defaultAnnualDistance: 15000,
    minDistance: 8000,
    maxDistance: 35000,
    stepDistance: 1000,
    homeElecRate: 0.32,
    publicDcRate: 0.75,    // Germany ad-hoc DC €0.75/kWh
    petrolPerLitre: 1.75,
    tariffSummary: 'EU 27% BYD BEV tariff (30.7% FAW-VW) + Dec 1, 2026 Reg (EU) 2026/2614 hard 200-day cap of 191,780 Chinese hybrids (-28% cut; zero clearance above cap).',
    taxRuleSummary: 'Germany company car tax is 0.25%/mo for pure BEVs (up to €100K) vs 0.5%/mo for PHEVs — halving taxable benefit for BEV drivers.',
    chargingInfraSummary: 'Only 1 public BYD Flash Charger pilot live in Europe (St. Pölten, Austria). Germany has 0 live public sites due to Eichrecht DC metering & >1MW grid permits.',
    dealerNetworkSummary: 'BYD beat Tesla in EU H1 2026 (174,144 vs 170,351) and Germany 11M 2026 (55,642 vs 54,034); Hungary Szeged plant slipped to 2027, tightening H1 2027 hybrid inventory.',
    topPolicyRisk: 'blocker',
    topInfraRisk: 'watch',
    topDealerRisk: 'watch',
  },
  US: {
    id: 'US',
    label: 'United States',
    shortLabel: 'USA ($)',
    flag: '🇺🇸',
    currency: '$',
    distanceUnit: 'miles',
    defaultAnnualDistance: 12000,
    minDistance: 5000,
    maxDistance: 25000,
    stepDistance: 1000,
    homeElecRate: 0.16,
    publicDcRate: 0.52,
    petrolPerLitre: 0.92,  // ~$3.48/gal
    tariffSummary: '127.5% stacked tariff on China PHEVs (HS 8703.60) & 102.5% on BEVs + BIS Rule 15 CFR Part 791 (MY2027 software / MY2030 hardware ban) + Connected Vehicle Security Act of 2026 (15-yr ban).',
    taxRuleSummary: 'Federal $7,500 EV tax credit repealed; Q1 2026 US VW ID.4 sales plunged -95.6% (338 units), forcing VW to halt Chattanooga ID.4 output in Apr 2026.',
    chargingInfraSummary: 'NACS/Tesla Supercharger network dominates; Chinese GB/T or CCS2 megawatt hardware is not deployed or homologated for US passenger cars.',
    dealerNetworkSummary: 'Zero official dealer, warranty, or parts network for BYD, XPeng, or China-built VW CMP models. BYD shelved its Mexico plant in July 2025.',
    topPolicyRisk: 'blocker',
    topInfraRisk: 'blocker',
    topDealerRisk: 'blocker',
  },
  CA: {
    id: 'CA',
    label: 'Canada',
    shortLabel: 'Canada (C$)',
    flag: '🇨🇦',
    currency: 'C$',
    distanceUnit: 'km',
    defaultAnnualDistance: 18000,
    minDistance: 8000,
    maxDistance: 35000,
    stepDistance: 1000,
    homeElecRate: 0.15,
    publicDcRate: 0.55,
    petrolPerLitre: 1.65,
    tariffSummary: 'Canada cut China EV/PHEV tariff to 6.1% (49,000/yr quota) on Mar 1, 2026 — yet 32,794 slots went unused by Oct 2026, and US CBP barred China-built EVs from crossing into the US (Apr 2026).',
    taxRuleSummary: 'Lower 6.1% import duty opens theoretical pricing upside, but US CBP border-crossing ban severely restricts road trips and harms long-term resale liquidity.',
    chargingInfraSummary: 'Cold-winter sub-zero (-20°C) range loss requires verified heat pumps & battery pre-conditioning; 800V public charging remains sparse outside major corridors.',
    dealerNetworkSummary: 'BYD and VW China still have no official Canadian showroom launch date. Chery’s 2027 Jaecoo ET opened C$100 refundable reservations in Dec 2026 for Spring 2027 delivery.',
    topPolicyRisk: 'blocker',
    topInfraRisk: 'watch',
    topDealerRisk: 'blocker',
  },
};

export const DRIVER_PROFILES: { id: DriverProfileId; label: string; sub: string; icon: string }[] = [
  { id: 'home_commuter', label: 'Home Charger / Solar', sub: 'Daily commute + occasional trips', icon: 'fa-house-signal' },
  { id: 'no_home_charger', label: 'No Home Charging', sub: 'Apartment / public DC reliant', icon: 'fa-building' },
  { id: 'highway_long', label: 'Frequent Highway (400km+)', sub: 'Interstate / Autobahn / towing', icon: 'fa-road' },
  { id: 'company_tax', label: 'Company Car / AU Lease', sub: 'BiK tax or AU Novated Lease', icon: 'fa-file-invoice-dollar' },
];

export const MODEL_TRACKS: { id: ModelTrackId; label: string; sub: string; badge: string }[] = [
  { id: 'byd_dmi', label: 'BYD DM-i Hybrid', sub: 'Seal U / Sealion 6 / Atto 2 / Seal 6', badge: 'DM 4.0 vs 5.0' },
  { id: 'byd_ev', label: 'BYD Pure EV', sub: 'Atto 2 / Atto 3 / Seal / Sealion 7', badge: 'Blade LFP' },
  { id: 'vw_l5', label: 'VW China ID. AURA L5', sub: '$16.4K China EV + 192-Line LiDAR', badge: 'Export Reality' },
  { id: 'xpeng_l03', label: 'XPeng L03 / 800V EV', sub: 'New UK/AU Coupe-SUV (BEV & EREV)', badge: 'Trending 2027' },
];

function calc5YrEnergy(
  annualKm: number,
  evShare: number,
  homeShare: number,
  kwhPer100km: number,
  petrolLPer100km: number,
  m: MarketMeta,
): number {
  const km5 = annualKm * 5;
  const evKm = km5 * evShare;
  const iceKm = km5 * (1 - evShare);
  const blendedKwhPrice = m.homeElecRate * homeShare + m.publicDcRate * (1 - homeShare);
  const elecCost = (evKm / 100) * kwhPer100km * blendedKwhPrice;
  const fuelCost = (iceKm / 100) * petrolLPer100km * m.petrolPerLitre;
  return Math.round(elecCost + fuelCost);
}

export function evaluateDecision(
  marketId: MarketId,
  profileId: DriverProfileId,
  modelId: ModelTrackId,
  annualDistance: number,
): CheckerEvaluation {
  const m = MARKETS[marketId];
  const annualKm = m.distanceUnit === 'miles' ? annualDistance * 1.60934 : annualDistance;

  // Profile driving shares
  const homeShare = profileId === 'no_home_charger' ? 0.05 : profileId === 'highway_long' ? 0.55 : 0.88;
  const phevEvShare = profileId === 'no_home_charger' ? 0.15 : profileId === 'highway_long' ? 0.40 : 0.72;

  // -------------------------------------------------------------------------
  // CASE 1: UNITED STATES — HARD STATUTORY LOCKOUT
  // -------------------------------------------------------------------------
  if (marketId === 'US') {
    const chinaUsdPrice =
      modelId === 'vw_l5' ? 16388 : modelId === 'byd_dmi' ? 13391 : modelId === 'xpeng_l03' ? 18500 : 19500;
    const usEquivPrice = modelId === 'vw_l5' ? 46570 : 44500;
    const energyEv = calc5YrEnergy(annualKm, 1.0, homeShare, 17.5, 0, m);
    const energyHev = calc5YrEnergy(annualKm, 0, 0, 0, 6.2, m);

    return {
      verdictTone: 'locked',
      verdictBadge: 'POLICY LOCKED OUT (USA)',
      verdictHeadline: 'Not legally purchasable in US showrooms — triple tariff & statutory ban wall.',
      verdictSummary:
        'Even if a Chinese EV or BYD hybrid costs $13.4K–$19.4K in Shenzhen, US buyers face 102.5%–127.5% stacked tariffs PLUS BIS MY2027 connected-software bans and the 15-year Connected Vehicle Security Act of 2026 (2027–2042). Even Mexico assembly cannot bypass the software prohibition.',
      localPriceLine: `China Street/Promo: ~$${chinaUsdPrice.toLocaleString()} USD  |  US Landed Reality: Blocked (102.5%–127.5% duty + statutory ban)`,
      availabilityLine: 'Showroom ETA: None. BYD shelved its Mexico factory (July 2025), and VW halted US Chattanooga ID.4 production in April 2026 after Q1 sales fell -95.6%.',
      generationWarning:
        'Don’t wait for a "$15K Chinese EV" to appear at US dealers. Connected software (XPeng CEA, Horizon J6H, RoboSense LiDAR, Fibocom 5G, BYD DiLink) triggers near-100% US prohibition from MY2027 onward.',
      costs: [
        {
          label: 'China Domestic Benchmark (Reference Only)',
          sublabel: modelId === 'vw_l5' ? 'FAW-VW ID. AURA L5 Plus (China promo)' : 'BYD Qin L / Seal 06 DM-i (China street)',
          purchasePrice: chinaUsdPrice,
          fiveYrEnergy: calc5YrEnergy(annualKm, phevEvShare, homeShare, 15.5, 5.4, m),
          fiveYrServicing: 1500,
          fiveYrTaxDelta: 0,
          totalFiveYr: chinaUsdPrice + calc5YrEnergy(annualKm, phevEvShare, homeShare, 15.5, 5.4, m) + 1500,
        },
        {
          label: 'US Domestic Pure EV Benchmark',
          sublabel: 'Tesla Model Y / Domestic 400V EV (Zero tariff lockout)',
          purchasePrice: usEquivPrice,
          fiveYrEnergy: energyEv,
          fiveYrServicing: 1400,
          fiveYrTaxDelta: 0,
          totalFiveYr: usEquivPrice + energyEv + 1400,
          isHighlighted: true,
        },
        {
          label: 'US Traditional Hybrid Benchmark',
          sublabel: 'Toyota RAV4 Hybrid (Zero charging dependency)',
          purchasePrice: 36500,
          fiveYrEnergy: energyHev,
          fiveYrServicing: 2600,
          fiveYrTaxDelta: 0,
          totalFiveYr: 36500 + energyHev + 2600,
        },
      ],
      costTakeaway:
        'US buyers face a 2.5×–3.3× price gap vs China purely from trade & national-security walls. Compare domestic Tesla/Hyundai/Toyota options rather than waiting on China imports.',
      barriers: [
        {
          id: 'policy',
          icon: 'fa-landmark',
          title: 'Tariffs, Quotas & Legal Access',
          level: 'blocker',
          levelLabel: 'DEALBREAKER',
          headline: '127.5% PHEV / 102.5% EV Tariff + 15-Year Statutory Ban',
          detail: 'BIS Rule 15 CFR Part 791 Subpart D bans China-linked VCS/ADS software from MY2027 & hardware from MY2030, reinforced by the 405–7 Connected Vehicle Security Act of 2026.',
        },
        {
          id: 'dealer',
          icon: 'fa-store-slash',
          title: 'Dealer & After-Sales Network',
          level: 'blocker',
          levelLabel: 'NONE',
          headline: 'Zero Official US Showrooms or Warranty Support',
          detail: 'No BYD, XPeng, or China-platform VW passenger-car dealer network exists in the US. Grey-market imports cannot be legally titled or serviced.',
        },
        {
          id: 'warranty',
          icon: 'fa-screwdriver-wrench',
          title: 'Warranty, Parts & Insurance',
          level: 'blocker',
          levelLabel: 'BLOCKED',
          headline: 'Uninsurable & Zero Domestic Spare Parts Pool',
          detail: 'Even if imported from Canada, US CBP barred China-built EVs from crossing the US border starting April 2026.',
        },
        {
          id: 'infra',
          icon: 'fa-charging-station',
          title: 'Charging Infrastructure Fit',
          level: 'watch',
          levelLabel: 'NACS ONLY',
          headline: 'US Runs NACS; China’s 1,500kW Flash Chargers Are Absent',
          detail: 'Domestic EVs benefit from native NACS Supercharger access; non-homologated Chinese charging hardware has zero US rollout.',
        },
      ],
      dealbreakers: [
        'Statutory MY2027 connected-vehicle software ban blocks Chinese EVs even if assembled in Mexico.',
        '102.5%–127.5% stacked tariffs eliminate any price advantage.',
        'Zero official warranty, parts distribution, or US collision-repair support.',
      ],
      showTopByd: false,
      showTesery: true,
      sources: ['USTR Sec 301 / HS 8703.60', 'BIS 15 CFR Part 791', 'US Congress Connected Vehicle Security Act of 2026', 'VW US Q1 2026 Filings'],
    };
  }

  // -------------------------------------------------------------------------
  // CASE 2: CANADA — 6.1% QUOTA OPEN BUT SHOWROOMS + CBP BORDER BLOCKED
  // -------------------------------------------------------------------------
  if (marketId === 'CA') {
    const energyEv = calc5YrEnergy(annualKm, 1.0, homeShare, 19.5, 0, m);
    const energyHev = calc5YrEnergy(annualKm, 0, 0, 0, 6.4, m);
    return {
      verdictTone: 'wait',
      verdictBadge: 'WAIT — BORDER & DEALER TRAP',
      verdictHeadline: '6.1% tariff quota opened, but BYD has no launch date and US CBP bars border crossings.',
      verdictSummary:
        'Canada cut its China EV/PHEV tariff to 6.1% (49,000/yr quota) on March 1, 2026—yet 32,794 quota slots went unused by October. Neither BYD nor VW China has launched official Canadian showrooms, and April 2026 US CBP rules block China-built EVs from driving into the US.',
      localPriceLine:
        modelId === 'byd_dmi' || modelId === 'byd_ev'
          ? 'BYD Canada: No official showroom price yet (quota unused)  |  Earliest China EV: 2027 Jaecoo ET (C$100 refundable deposit)'
          : 'VW ID. AURA L5 / XPeng L03: Not officially launched in Canada as of Dec 2026',
      availabilityLine: 'Earliest confirmed China EV arrival: Chery’s 2027 Jaecoo ET debuts at Toronto AutoShow Feb 2027 (Spring 2027 rollout; 100kWh CATL 800V, 443km NRCan).',
      generationWarning:
        'Huge hidden resale catch: Because US CBP barred China-built EVs from crossing into the US in April 2026, Canadian buyers who ever drive south—or sell to cross-border buyers—face a major liquidity penalty.',
      costs: [
        {
          label: 'Early China EV Quota Entrant (Est.)',
          sublabel: '2027 Jaecoo ET / Incoming 6.1%-tariff EV (Spring 2027 est.)',
          purchasePrice: 46000,
          fiveYrEnergy: energyEv,
          fiveYrServicing: 2200,
          fiveYrTaxDelta: 0,
          totalFiveYr: 46000 + energyEv + 2200,
        },
        {
          label: 'Established Canada EV Benchmark',
          sublabel: 'Tesla Model Y / Hyundai Ioniq 5 (US-border legal)',
          purchasePrice: 54990,
          fiveYrEnergy: energyEv,
          fiveYrServicing: 1900,
          fiveYrTaxDelta: 0,
          totalFiveYr: 54990 + energyEv + 1900,
          isHighlighted: true,
        },
        {
          label: 'Winter-Proof Non-Plug-In Hybrid',
          sublabel: 'Toyota RAV4 Hybrid AWD (Zero winter charging stress)',
          purchasePrice: 41500,
          fiveYrEnergy: energyHev,
          fiveYrServicing: 3100,
          fiveYrTaxDelta: 0,
          totalFiveYr: 41500 + energyHev + 3100,
        },
      ],
      costTakeaway:
        'Until BYD or XPeng establishes real Canadian dealers and parts warehouses—and you confirm you never need US border access—established hybrids or non-China EVs carry far lower ownership risk.',
      barriers: [
        {
          id: 'policy',
          icon: 'fa-passport',
          title: 'Tariffs & US Border Crossing Ban',
          level: 'blocker',
          levelLabel: 'MAJOR RISK',
          headline: '6.1% Tariff Open — But US CBP Blocks Border Crossings',
          detail: 'Since April 2026, US CBP bars China-built EVs from crossing into the United States, directly impacting travel utility and future Canadian resale values.',
        },
        {
          id: 'dealer',
          icon: 'fa-store',
          title: 'Dealer & After-Sales Network',
          level: 'blocker',
          levelLabel: 'UNLAUNCHED',
          headline: '32,794 Quota Slots Unused; BYD Has No Launch Date',
          detail: 'Only Chery’s Jaecoo ET has opened C$100 reservations (Spring 2027); nationwide winter service & collision-parts depots are still unproven.',
        },
        {
          id: 'warranty',
          icon: 'fa-snowflake',
          title: 'Winter Range, Parts & Warranty',
          level: 'watch',
          levelLabel: 'WATCH -20°C',
          headline: 'Sub-Zero LFP Draw Cuts Highway Range 35%–45%',
          detail: 'Independent -20°C tests on BYD Qin L DM-i showed fuel use jumping +57.6% (5.58L) and EV range dropping to 49.1km; insist on heat pump & cold-soak proof.',
        },
        {
          id: 'infra',
          icon: 'fa-charging-station',
          title: 'Charging Infrastructure Fit',
          level: 'watch',
          levelLabel: 'REGIONAL',
          headline: 'Home Level 2 Essential Outside Major Corridors',
          detail: 'Public 800V DC fast charging lags Chinese coastal densities; home charging is decisive in Canadian winters.',
        },
      ],
      dealbreakers: [
        'US CBP April 2026 border-crossing ban prevents driving China-built EVs into the United States.',
        'BYD still has no confirmed Canadian dealer rollout date despite the 6.1% quota.',
        'Thin first-year spare-parts inventory for brand-new entrants like Jaecoo ET.',
      ],
      showTopByd: false,
      showTesery: true,
      sources: ['DriveChina.ca / ThinkEV.ca (2026)', 'US CBP April 2026 Border Rule', 'NRCan Jaecoo ET Filing (Dec 2026)'],
    };
  }

  // -------------------------------------------------------------------------
  // CASE 3: VW CHINA ID. AURA L5 IN UK / AU / EU — NOT EXPORTED TO WEST!
  // -------------------------------------------------------------------------
  if (modelId === 'vw_l5') {
    const localVwPrice = marketId === 'UK' ? 46575 : marketId === 'AU' ? 65990 : 54505;
    const chinaLocalEquiv = marketId === 'UK' ? 12806 : marketId === 'AU' ? 25210 : 15313;
    const modeledLanded = marketId === 'UK' ? 29923 : marketId === 'AU' ? 36900 : 38966;
    const rivalName =
      marketId === 'UK'
        ? 'UK VW ID.7 Pro Match Plus (£46,575)'
        : marketId === 'AU'
          ? 'AU MY27 VW ID.4 Pro (A$65,990)'
          : 'DE VW ID.7 Pro (€54,505)';
    const energyEv = calc5YrEnergy(annualKm, 1.0, homeShare, 16.8, 0, m);

    return {
      verdictTone: 'locked',
      verdictBadge: 'CHINA-ONLY — NOT EXPORTED WEST',
      verdictHeadline: `VW sells this 192-Line LiDAR EV for ${m.currency}${chinaLocalEquiv.toLocaleString()} in China — but won't ship it to ${m.label}.`,
      verdictSummary:
        marketId === 'EU'
          ? 'Even after EU TARIC 89GJ (30.7% tariff), freight, compliance, dealer margin, and 19% VAT, a modeled Berlin ID. AURA L5 Max lands at €38,966 — still below a German ID.3 Neo (€39,195) and 29% below ID.7 Pro. Yet German plant politics (100K job cuts & Dec 21 IG Metall strike vote) make importing it politically impossible.'
          : marketId === 'AU'
            ? 'VW CFO Arno Antlitz explicitly flagged right-hand-drive engineering barriers against China-to-Australia exports. Meanwhile, VW raised the MY27 ID.4 Pro to A$65,990 (2.21× L5 Max) as VW Australia sales dropped -38% YoY.'
            : 'Even at Britain’s current 10% tariff, a modeled L5 Max lands around £29,923 (£35,391 if UK aligns to EU 30.7%) — undercutting the £46,575 ID.7 by £11K–£16.6K. VW is restricting China CMP exports to the Global South (200K–300K/yr by 2030), excluding UK/EU/AU.',
      localPriceLine: `China Promo: ${m.currency}${chinaLocalEquiv.toLocaleString()} (Max LiDAR +18%)  |  Local VW Equivalent: ${rivalName}`,
      availabilityLine: 'Export Plan: Global South only (Middle East, ASEAN, South America, Africa). Watch Reuters/Handelsblatt Dec 16 report: VW leaders proposed adopting XPeng CEA software for 75% of future European VW models by ~2028–2029.',
      generationWarning:
        'Four quiet China cuts Western headlines miss: (1) All 3 launch trims are FWD 155kW (NOT RWD), (2) locked to a single 58.5kWh LFP pack, (3) 400V charging (22 min 30–80%, ~80kW avg), and (4) zero verified independent sub-zero winter range data as of Dec 2026.',
      costs: [
        {
          label: 'China ID. AURA L5 (If Exported — Modeled OTR)',
          sublabel: `Modeled landed w/ tariffs, freight, VAT & margin (Not on sale)`,
          purchasePrice: modeledLanded,
          fiveYrEnergy: energyEv,
          fiveYrServicing: marketId === 'UK' ? 1150 : marketId === 'AU' ? 1900 : 1400,
          fiveYrTaxDelta: 0,
          totalFiveYr: modeledLanded + energyEv + (marketId === 'UK' ? 1150 : marketId === 'AU' ? 1900 : 1400),
        },
        {
          label: `Current Local VW Showroom (${marketId})`,
          sublabel: rivalName,
          purchasePrice: localVwPrice,
          fiveYrEnergy: energyEv,
          fiveYrServicing: marketId === 'UK' ? 1350 : marketId === 'AU' ? 2300 : 1650,
          fiveYrTaxDelta: 0,
          totalFiveYr: localVwPrice + energyEv + (marketId === 'UK' ? 1350 : marketId === 'AU' ? 2300 : 1650),
        },
        {
          label: `Available Local Chinese EV Rival (${marketId})`,
          sublabel: marketId === 'UK' ? 'BYD Atto 2 EV / XPeng L03 (£32,990–£34,975)' : marketId === 'AU' ? 'XPeng L03 / BYD Sealion 6 (A$41,900–A$42,990)' : 'BYD Seal U DM-i / Atto 2 (€24,490–€39,990)',
          purchasePrice: marketId === 'UK' ? 32990 : marketId === 'AU' ? 41900 : 39990,
          fiveYrEnergy: energyEv,
          fiveYrServicing: marketId === 'UK' ? 1174 : marketId === 'AU' ? 1800 : 1350,
          fiveYrTaxDelta: 0,
          totalFiveYr: (marketId === 'UK' ? 32990 : marketId === 'AU' ? 41900 : 39990) + energyEv + (marketId === 'UK' ? 1174 : marketId === 'AU' ? 1800 : 1350),
          isHighlighted: true,
        },
      ],
      costTakeaway:
        `You cannot buy the ID. AURA L5 in ${m.label}. If you want China-engineered EV cost efficiency today, compare BYD or XPeng models already homologated locally — or wait to see if VW brings XPeng’s CEA brain to Europe’s next-gen ID. Golf/Passat.`,
      barriers: [
        {
          id: 'policy',
          icon: 'fa-ban',
          title: 'Export Exclusion & Union Politics',
          level: 'blocker',
          levelLabel: 'NOT SOLD',
          headline: 'Excluded from UK, EU, AU, US & Canada',
          detail: 'VW’s 30.7% EU TARIC 89GJ tariff, RHD barriers in AU/UK, and German Works Council / IG Metall opposition (4 plants at risk) lock the L5 out of Western showrooms.',
        },
        {
          id: 'hardware',
          icon: 'fa-microchip',
          title: 'Hidden Hardware Compromises',
          level: 'watch',
          levelLabel: '4 CUTS',
          headline: 'FWD Only, Single 58.5kWh Pack, 400V 22-Min Charge',
          detail: 'To hit ¥109.9K, VW dropped RWD, 800V SiC, and larger battery packs; Plus/Pro trims also cut the 192-line RoboSense LiDAR & CARIZON J6H urban NOA.',
        },
        {
          id: 'warranty',
          icon: 'fa-wrench',
          title: 'Dealer & Software Maturity',
          level: 'watch',
          levelLabel: 'CHINA-ONLY',
          headline: 'Sister ID. AURA T6 Logged Dealer Delivery Complaints',
          detail: 'Sister SUV T6 hit 20K deliveries in <2 months yet ranked #2 in Nov JV SUV complaints over chaotic dealer allocation and pending urban NOA OTAs.',
        },
        {
          id: 'infra',
          icon: 'fa-charging-station',
          title: 'Western Charging Fit',
          level: 'low',
          levelLabel: 'STANDARD 400V',
          headline: 'No Megawatt Requirement — Standard ~100kW Peak',
          detail: 'A 400V 58.5kWh LFP architecture needs no exotic megawatt grid, though 22-min 30–80% trails 800V rivals like XPeng G6.',
        },
      ],
      dealbreakers: [
        `Not sold in ${m.label}; VW restricts China CMP exports to Global South markets.`,
        'European VW alternatives cost 2.2×–3.6× more with zero LiDAR or urban NOA.',
        'Even if VW adopts XPeng CEA for Europe, production models won’t arrive until ~2028–2029.',
      ],
      showTopByd: true,
      showTesery: false,
      sources: ['MIIT Batch 412 / FAW-VW Specs (Dec 17, 2026)', 'VW Q3 2026 Financial Report', 'EUR-Lex (EU) 2024/2754 TARIC 89GJ', 'Reuters / Handelsblatt (Dec 16, 2026)'],
    };
  }

  // -------------------------------------------------------------------------
  // CASE 4: ACTIVE MARKETS (UK / AU / EU) FOR BYD DM-i, BYD EV, XPENG L03
  // -------------------------------------------------------------------------
  // Base verified prices per market
  const dmiPrice = marketId === 'UK' ? 34995 : marketId === 'AU' ? 42990 : 39990;
  const dmiLabel =
    marketId === 'UK'
      ? 'BYD Seal U DM-i (£34,995; Atto 2 £26,995)'
      : marketId === 'AU'
        ? 'BYD Sealion 6 Essential (A$42,990)'
        : 'BYD Seal U DM-i (€39,990; MY27 €44,990)';

  const evPrice =
    modelId === 'xpeng_l03'
      ? marketId === 'UK'
        ? 32990
        : marketId === 'AU'
          ? 41900
          : 36990
      : marketId === 'UK'
        ? 34975
        : marketId === 'AU'
          ? 44990
          : 41990;
  const evLabel =
    modelId === 'xpeng_l03'
      ? marketId === 'UK'
        ? 'XPeng L03 BEV (£32,990 OTR)'
        : marketId === 'AU'
          ? 'XPeng L03 RWD (A$41,900+ORC)'
          : 'XPeng L03 BEV (~€36,990 est.)'
      : marketId === 'UK'
        ? 'BYD Atto 2 EV / Seal (£34,975+)'
        : marketId === 'AU'
          ? 'BYD Pure EV Benchmark (~A$44,990)'
          : 'BYD Pure EV Benchmark (~€41,990)';

  const legacyPrice = marketId === 'UK' ? 43535 : marketId === 'AU' ? 45990 : 49990;
  const legacyLabel =
    marketId === 'UK'
      ? 'VW Tiguan eHybrid / RAV4 PHEV (£43,535+)'
      : marketId === 'AU'
        ? 'Toyota RAV4 GX Hybrid (A$45,990)'
        : 'VW Tiguan eHybrid / RAV4 PHEV (€49,990+)';

  // Verified 5-year servicing (UK City West Country official 6-yr PDF prorated x 5/6; AU official capped; EU est)
  const dmiService5 = marketId === 'UK' ? 2517 : marketId === 'AU' ? 2120 : 2650;
  const evService5 = marketId === 'UK' ? 978 : marketId === 'AU' ? 1250 : 1100;
  const legacyService5 = marketId === 'UK' ? 2100 : marketId === 'AU' ? 1625 : 2250;

  // Real-world verified fuel/energy draw (highway penalty baked in!)
  const dmiDepletedL =
    marketId === 'EU' && profileId === 'highway_long'
      ? 9.2 // ADAC Autobahn 10.2L / Atto 2 7.8L
      : profileId === 'highway_long'
        ? 7.5 // UK Auto Express 8.07L / AU Sealion 6 7.25–7.45L
        : 5.5;
  const dmiEnergy5 = calc5YrEnergy(annualKm, phevEvShare, homeShare, 19.0, dmiDepletedL, m);
  const evEnergy5 = calc5YrEnergy(annualKm, 1.0, homeShare, 18.0, 0, m);
  const legacyEnergy5 =
    marketId === 'AU'
      ? calc5YrEnergy(annualKm, 0, 0, 0, 5.2, m) // RAV4 HEV non-plug-in
      : calc5YrEnergy(annualKm, phevEvShare, homeShare, 19.5, 5.8, m);

  // Verified 5-Year Tax / FBT / BiK deltas for Company Car / Novated Lease
  const dmiTaxDelta =
    profileId !== 'company_tax'
      ? 0
      : marketId === 'AU'
        ? 0
        : marketId === 'UK'
          ? 4200 // BiK 7%–16% (rising to 18–20% Apr 2028) vs 4% BEV
          : 3600; // DE 0.5% PHEV vs 0.25% BEV
  const evTaxDelta =
    profileId !== 'company_tax'
      ? 0
      : marketId === 'AU'
        ? -21000 // Verified ATO FBT exemption saves A$18K–A$25K over 5 yrs!
        : 0;
  const legacyTaxDelta =
    profileId !== 'company_tax' ? 0 : marketId === 'AU' ? 0 : marketId === 'UK' ? 5400 : 4800;

  const dmiTotal = dmiPrice + dmiEnergy5 + dmiService5 + dmiTaxDelta;
  const evTotal = evPrice + evEnergy5 + evService5 + evTaxDelta;
  const legacyTotal = legacyPrice + legacyEnergy5 + legacyService5 + legacyTaxDelta;

  // Determine exact Verdict Logic grounded in primary facts
  let verdictTone: VerdictTone = 'buy';
  let verdictBadge = 'STRONG VALUE — VERIFY TRIM';
  let verdictHeadline = '';
  let verdictSummary = '';

  if (profileId === 'company_tax') {
    if (modelId === 'byd_dmi') {
      verdictTone = 'caution';
      verdictBadge = marketId === 'AU' ? 'SKIP PHEV — CHOOSE PURE EV' : 'TAX PENALTY ON PHEV';
      verdictHeadline =
        marketId === 'AU'
          ? 'Australia killed the PHEV FBT exemption — Novated Lease pure EV saves A$18K–A$25K over 5 years.'
          : marketId === 'UK'
            ? 'UK BiK tax (4% EV vs 7%–16% PHEV, jumping to 18%–20% in 2028) strongly favors pure EV.'
            : 'Germany’s 0.25% BEV company-car tax is half the 0.5% PHEV rate — pure EV wins on tax.';
      verdictSummary =
        'While BYD DM-i looks cheaper on the sticker, company-car and Novated Lease tax rules flip the 5-year ledger sharply in favor of a pure BEV (like BYD Seal/Atto 2 EV or XPeng L03 BEV).';
    } else {
      verdictTone = 'buy';
      verdictBadge = 'TAX-OPTIMAL CHOICE (BEV)';
      verdictHeadline = `Pure EV maximizes ${marketId === 'AU' ? '100% ATO FBT exemption (thru Mar 2027)' : marketId === 'UK' ? '4% UK BiK rate' : '0.25% German company-car tax'}.`;
      verdictSummary =
        'Combining tax incentives with 2.6×–3× lower official EV servicing costs delivers the strongest 5-year total cost of ownership in this bracket.';
    }
  } else if (profileId === 'no_home_charger') {
    if (modelId === 'byd_dmi') {
      verdictTone = 'caution';
      verdictBadge = 'POOR FIT WITHOUT HOME CHARGER';
      verdictHeadline = 'Without home charging, a plug-in hybrid hauls 200kg+ of dead battery while costing 2.6×–3× more to service.';
      verdictSummary =
        marketId === 'UK' || marketId === 'EU'
          ? `Relying on ${m.currency}${m.publicDcRate}/kWh public DC erases EV savings, and 2026 Atto 2 DM-i has ZERO DC fast charging (Seal U caps at 18kW). Compare a traditional non-plug-in hybrid (Toyota RAV4 HEV) or wait for MY27 55kW DC.`
          : 'Without home solar or overnight AC charging, an uncharged PHEV burns 7.2–7.5L/100km on highways while paying higher hybrid servicing. A Toyota RAV4 HEV often beats it for apartment dwellers.';
    } else {
      verdictTone = 'caution';
      verdictBadge = 'CHECK PUBLIC DC COST FIRST';
      verdictHeadline =
        marketId === 'AU'
          ? 'Australia has 41 EVs per public charger — verify fast-charger access near your apartment.'
          : `At ${m.currency}${m.publicDcRate}/kWh public rapid charging, highway EV energy costs MORE per 100km than petrol.`;
      verdictSummary =
        'If you cannot charge at home or work, public rapid-charging tariffs invert the usual EV running-cost advantage. Look for subscription charging plans or workplace AC before committing.';
    }
  } else if (profileId === 'highway_long') {
    if (modelId === 'byd_dmi') {
      verdictTone = 'caution';
      verdictBadge = marketId === 'EU' ? 'WAIT FOR MY27 / CHECK AUTOBAHN DRAW' : 'BUY WITH CAVEATS (HIGHWAY)';
      verdictHeadline =
        marketId === 'EU'
          ? 'Avoids €0.75/kWh DC cost inversion — but ADAC measured 10.2L/100km on Autobahn & EU Dec 1 quota tightens supply.'
          : marketId === 'UK'
            ? 'Beats 83p/kWh motorway DC on fuel & undercuts RAV4/Tiguan by £8.5K+ — watch 6-yr £3,020–£3,485 servicing.'
            : 'Solves Australia’s 41-cars/charger interstate gap and beats RAV4 Day-0 — avoid heavy towing on Shark 6 (17–23L/100km).';
      verdictSummary =
        'For cash buyers with a home charger who take frequent 400km+ highway runs, BYD DM-i offers Day-0 upfront savings over Toyota/VW hybrids. Target MY27 Seal U (55kW DC + 4-link rear) or true DM 5.0 Seal 6 / Dolphin G.';
    } else {
      verdictTone = 'buy';
      verdictBadge = modelId === 'xpeng_l03' ? 'STRONG CONTENDER — CHECK BOOT' : 'SOLID — WATCH 1500kW HYPE';
      verdictHeadline =
        modelId === 'xpeng_l03'
          ? `XPeng L03 (${m.currency}${evPrice.toLocaleString()}) undercuts Model Y with sleek 0.228Cd aero — test boot & suspension first.`
          : 'Great 5-yr servicing savings, but do NOT buy existing BYDs expecting 5-minute 1,500kW Flash Charging.';
      verdictSummary =
        'All existing UK/AU/EU BYD EVs (Atto 3 88kW, Seal 150kW, Sealion 7 230kW) cannot use 1,500kW Flash Charging, and public Flash stations are not live yet in UK/DE/AU. Judge the car strictly on its current CCS2 curve.';
    }
  } else {
    // home_commuter
    if (modelId === 'byd_dmi') {
      verdictTone = 'buy';
      verdictBadge = 'STRONG DAY-0 VALUE (CHECK GEN)';
      verdictHeadline = `Undercuts legacy PHEVs by ${marketId === 'UK' ? '£8.5K–£11.9K' : marketId === 'AU' ? 'A$3K+ Day-0' : '€10K–€17.4K'} — just budget for 2.6×–3× higher servicing.`;
      verdictSummary =
        'Home overnight charging (or AU rooftop solar) lets you drive 70%–80% electric daily while keeping petrol backup. Factor in annual dual ICE+HV servicing and confirm whether your model is DM 4.0 vs true DM 5.0.';
    } else {
      verdictTone = 'buy';
      verdictBadge = 'BEST 5-YR TOTAL COST (HOME CHARGE)';
      verdictHeadline = `Home charging + ${marketId === 'UK' ? '£196/yr' : 'minimal'} EV servicing makes a pure EV the cheapest 5-year runner.`;
      verdictSummary =
        'Charging at home eliminates public DC cost inversion and cuts maintenance dramatically vs hybrids. Verify insurance quotes and local dealer proximity before placing a deposit.';
    }
  }

  const generationWarning =
    modelId === 'byd_dmi'
      ? 'CRITICAL GEN CHECK: 2024–2026 overseas Seal U DM-i, AU Sealion 6, and early-2026 Atto 2 DM-i run older DM 4.0 hardware (43.04% thermal efficiency, 15.5:1) — NOT China’s viral 46.06% DM 5.0! True DM 5.0 launched in Europe via Dolphin G (June 2026) & Seal 6 DM-i. Also check DC charging: Atto 2 DM-i has ZERO DC fast charging, and 2024–26 Seal U caps at 18kW (MY27 upgrades to 55kW).'
      : modelId === 'byd_ev'
        ? 'FLASH CHARGING REALITY CHECK: 0 existing delivered BYD EVs in UK/AU/EU support 1,500kW 5-minute Flash Charging (Atto 3 maxes at 88kW, Seal 150kW, Sealion 7 230kW). Full-speed access starts only on Denza Z9GT (A$126K / £105K) or upcoming 2027 1000V models — and public Flash stations are 0 in UK/DE/AU as of Dec 2026.'
        : 'XPENG L03 REALITY CHECK: Aggressive UK (£32,990) & AU (A$41,900) pricing with BEV + PowerX EREV options, 0.228Cd drag, and generous rear legroom — but first drives flag modest coupe-SUV boot capacity, touch-only cabin controls, slight steering dead-zone, and local regulatory limits on high-level ADAS.';

  const barriers: BarrierCard[] = [
    {
      id: 'infra',
      icon: 'fa-charging-station',
      title: 'Charging Infrastructure Fit',
      level: profileId === 'no_home_charger' ? 'blocker' : m.topInfraRisk,
      levelLabel: profileId === 'no_home_charger' ? 'HIGH FRICTION' : 'WATCH',
      headline:
        marketId === 'UK'
          ? '0 Live BYD Flash Stations; 83p Public DC Costs More Than Petrol'
          : marketId === 'AU'
            ? '41 EVs per Public Charger; BYD Flash Delayed to Q4 2027'
            : '0 Live German Flash Sites; €0.75 Ad-Hoc DC Inversion',
      detail: m.chargingInfraSummary,
    },
    {
      id: 'warranty',
      icon: 'fa-shield-halved',
      title: 'Warranty, Servicing, Insurance & Parts',
      level: modelId === 'byd_dmi' ? 'watch' : 'low',
      levelLabel: modelId === 'byd_dmi' ? '2.6×–3× SERVICE' : 'CHECK INS.',
      headline:
        modelId === 'byd_dmi'
          ? marketId === 'UK'
            ? 'UK Seal U 6-Yr Servicing £3,020–£3,485 (vs £1,174 EV) & Ins. Group 32–40'
            : 'Annual Dual ICE+HV Servicing & Soft-Suspension / Parts Watchouts'
          : 'Low Scheduled EV Maintenance — Verify Local Insurance & Body-Panel Wait Times',
      detail:
        modelId === 'byd_dmi'
          ? 'Official BYD UK dealer schedules (Feb 2026) confirm 12m/10k mi hybrid servicing costs 2.57×–2.97× BYD EVs (24m/20k mi). ADAC also flagged Seal U AWD on the 90km/h evasive test (MY27 upgrades to 4-link rear). Frequent short cold engine starts can accelerate oil dilution.'
          : 'Pure EVs avoid dual oil/filter/spark-plug cycles, cutting 5-year dealer servicing sharply. Still verify collision-repair lead times, insurance group quotes, and confirm whether China’s silent OTA power-limit complaints are covered by local consumer law.',
    },
    {
      id: 'policy',
      icon: 'fa-scale-balanced',
      title: 'Policy, Tariffs & Tax Rules',
      level: m.topPolicyRisk,
      levelLabel: m.topPolicyRisk === 'blocker' ? 'QUOTA / TARIFF' : m.topPolicyRisk === 'watch' ? 'WATCH 2027' : 'FAVORABLE (0%)',
      headline:
        marketId === 'EU'
          ? 'Dec 1 Hard Cap: 191,780 Chinese Hybrids (200 Days, -28% Cut)'
          : marketId === 'UK'
            ? '10% Tariff Today — UK Weighing EU-Aligned Hike + 2028 BiK Jump'
            : '0% Import Tariff — But PHEV FBT Exemption Repealed',
      detail: `${m.tariffSummary} ${m.taxRuleSummary}`,
    },
    {
      id: 'dealer',
      icon: 'fa-building-shield',
      title: 'Dealer & After-Sales Network',
      level: m.topDealerRisk,
      levelLabel: m.topDealerRisk === 'low' ? 'EXPANDING FAST' : 'MATURING',
      headline:
        marketId === 'AU'
          ? '10,025/Mo BYD Scale in AU (Watch Regional Service & JLR Ti 7 Suit)'
          : marketId === 'UK'
            ? '~38K H1 2026 BYD UK Volume; Fast-Growing Metro Network'
            : 'BYD Beat Tesla in EU H1 2026; Hungary Plant Slipped to 2027',
      detail: m.dealerNetworkSummary,
    },
  ];

  const dealbreakers: string[] = [
    ...(modelId === 'byd_dmi'
      ? [
          'Assuming overseas 2024–26 Seal U / Sealion 6 / Atto 2 has China’s 46.06% DM 5.0 engine (they run DM 4.0 at 43.04%).',
          marketId === 'UK'
            ? 'Ignoring official 6-yr servicing (£3,020–£3,485 vs £1,174 EV) and high UK Insurance Groups 32–40.'
            : marketId === 'AU'
              ? 'Signing an Australian Novated Lease on a PHEV after ATO killed the PHEV FBT exemption (costs A$18K–A$25K vs BEV).'
              : 'Expecting 1.0L WLTP fuel economy at 130km/h Autobahn speeds (ADAC measured 10.2L/100km depleted).',
        ]
      : []),
    ...(modelId === 'byd_ev'
      ? [
          'Buying an existing 400V/800V BYD thinking it unlocks 5-minute 1,500kW Flash Charging (0 existing UK/AU/EU cars support it).',
          'Relying solely on public DC chargers without checking local per-kWh tariffs (83p UK / €0.75 DE).',
        ]
      : []),
    ...(modelId === 'xpeng_l03'
      ? [
          'Assuming coupe-SUV cargo matches boxy family SUVs (boot space is smaller than Model Y / Skoda Elroq).',
          'Expecting full China-level urban XNGP/VLA autonomy in UK/AU on Day 1 before local regulatory approval.',
        ]
      : []),
    'Skipping an independent insurance quote and local dealer spare-parts check before paying a deposit.',
  ];

  const costs: CostOption[] = [
    {
      label: dmiLabel,
      sublabel: `Energy (${Math.round(phevEvShare * 100)}% EV) + 5-yr servicing${dmiTaxDelta ? ' + tax delta' : ''}`,
      purchasePrice: dmiPrice,
      fiveYrEnergy: dmiEnergy5,
      fiveYrServicing: dmiService5,
      fiveYrTaxDelta: dmiTaxDelta,
      totalFiveYr: dmiTotal,
      isHighlighted: modelId === 'byd_dmi',
    },
    {
      label: evLabel,
      sublabel: `100% EV energy + low EV servicing${evTaxDelta < 0 ? ' − ATO FBT savings' : ''}`,
      purchasePrice: evPrice,
      fiveYrEnergy: evEnergy5,
      fiveYrServicing: evService5,
      fiveYrTaxDelta: evTaxDelta,
      totalFiveYr: evTotal,
      isHighlighted: modelId === 'byd_ev' || modelId === 'xpeng_l03',
    },
    {
      label: legacyLabel,
      sublabel: 'Established dealer network + higher upfront sticker',
      purchasePrice: legacyPrice,
      fiveYrEnergy: legacyEnergy5,
      fiveYrServicing: legacyService5,
      fiveYrTaxDelta: legacyTaxDelta,
      totalFiveYr: legacyTotal,
    },
  ];

  const sorted = [...costs].sort((a, b) => a.totalFiveYr - b.totalFiveYr);
  const winner = sorted[0];
  const diff = sorted[1].totalFiveYr - winner.totalFiveYr;

  return {
    verdictTone,
    verdictBadge,
    verdictHeadline,
    verdictSummary,
    localPriceLine:
      modelId === 'byd_dmi'
        ? `${dmiLabel}  vs.  ${legacyLabel}`
        : `${evLabel}  vs.  ${legacyLabel}`,
    availabilityLine:
      marketId === 'EU' && modelId === 'byd_dmi'
        ? 'On sale now — watch tighter H1 2027 dealer discounts under EU Reg (EU) 2026/2614 (191,780-car 200-day cap). MY27 Seal U adds 55kW DC & 4-link rear.'
        : modelId === 'xpeng_l03'
          ? 'First UK/AU orders & test drives rolling out into Q1 2027 (BEV + PowerX EREV options).'
          : 'Widely available at local dealers today; check MY27 spec sheets before signing on older showroom stock.',
    generationWarning,
    costs,
    costTakeaway: `Under your exact ${m.label} profile (${annualDistance.toLocaleString()} ${m.distanceUnit}/yr), ${winner.label.split(' (')[0]} models lowest over 5 years — about ${m.currency}${diff.toLocaleString()} ahead of ${sorted[1].label.split(' (')[0]} once energy, official servicing, and tax rules are included.`,
    barriers,
    dealbreakers,
    showTopByd: modelId === 'byd_dmi' || modelId === 'byd_ev',
    showTesery: modelId === 'byd_ev' || modelId === 'xpeng_l03',
    sources: [
      'BYD UK Dealer Service Schedule PDF (Feb 2026)',
      'ADAC AT6552 & EVKX 2026 Tests',
      'EU Reg (EU) 2026/2614 (Dec 1, 2026)',
      'ATO FBT Rules & IEA GEVO 2026',
      'GOV.UK Fuel & Ofgem / Octopus (Dec 2026)',
    ],
  };
}
