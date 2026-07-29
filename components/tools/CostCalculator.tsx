'use client';

import { useState } from 'react';
import { Building2, Calculator, CheckCircle2, DollarSign, HelpCircle, ArrowRight, ShieldCheck, Sparkles, SlidersHorizontal } from 'lucide-react';

interface JurisdictionOption {
  id: string;
  name: string;
  badge: string;
  basePriceAED: number;
  visaCostAED: number;
  officeCostAED: number;
  popularFor: string;
  features: string[];
}

const JURISDICTIONS: JurisdictionOption[] = [
  {
    id: 'dmcc',
    name: 'DMCC Free Zone',
    badge: '#1 Free Zone Worldwide',
    basePriceAED: 14500,
    visaCostAED: 4200,
    officeCostAED: 8500,
    popularFor: 'Commodities, Tech, Crypto & Global Trade',
    features: ['100% Capital Repatriation', 'Zero Personal Income Tax', 'Prime JLT Location'],
  },
  {
    id: 'ded',
    name: 'Dubai Mainland (DED)',
    badge: 'Local UAE Market Access',
    basePriceAED: 18500,
    visaCostAED: 4800,
    officeCostAED: 12000,
    popularFor: 'Retail, Local Services, Gov Contracting',
    features: ['Trade Anywhere in UAE', 'No Visa Limit', 'Government Tenders Allowed'],
  },
  {
    id: 'difc',
    name: 'DIFC Financial Center',
    badge: 'Premier Financial Hub',
    basePriceAED: 32000,
    visaCostAED: 5500,
    officeCostAED: 22000,
    popularFor: 'Fintech, Investment Funds, Family Offices',
    features: ['Independent Common Law Courts', 'Dollar-Denominated', 'Global Prestige'],
  },
  {
    id: 'meydan',
    name: 'Meydan Free Zone',
    badge: 'Fastest 24-hr Approval',
    basePriceAED: 12500,
    visaCostAED: 3800,
    officeCostAED: 6000,
    popularFor: 'Startups, E-Commerce, Digital Nomads',
    features: ['Flexi-Desk Included', 'No Physical Office Required', '100% Foreign Ownership'],
  },
];

const ACTIVITY_TYPES = [
  { id: 'commercial', name: 'Commercial Trading & Import/Export', multiplier: 1.15, icon: '📦' },
  { id: 'consulting', name: 'Professional Advisory & Consultancy', multiplier: 1.0, icon: '💼' },
  { id: 'tech', name: 'Software, AI & E-Commerce Platform', multiplier: 1.05, icon: '⚡' },
  { id: 'finance', name: 'Financial Services & Investment', multiplier: 1.35, icon: '🏛️' },
];

const OFFICE_TYPES = [
  { id: 'flexi', name: 'Virtual / Flexi-Desk', priceAED: 0, desc: 'Included in base setup' },
  { id: 'coworking', name: 'Dedicated Co-Working Desk', priceAED: 7500, desc: 'Shared luxury business lounge' },
  { id: 'private', name: 'Private Executive Office', priceAED: 24000, desc: 'Downtown / Business Bay address' },
];

export default function CostCalculator({ onOpenBooking }: { onOpenBooking?: (details?: string) => void }) {
  const [selectedJurisdiction, setSelectedJurisdiction] = useState<string>('dmcc');
  const [selectedActivity, setSelectedActivity] = useState<string>('consulting');
  const [visaCount, setVisaCount] = useState<number>(2);
  const [selectedOffice, setSelectedOffice] = useState<string>('flexi');
  const [currency, setCurrency] = useState<'AED' | 'USD'>('AED');

  const jurisdiction = JURISDICTIONS.find((j) => j.id === selectedJurisdiction) || JURISDICTIONS[0];
  const activity = ACTIVITY_TYPES.find((a) => a.id === selectedActivity) || ACTIVITY_TYPES[0];
  const office = OFFICE_TYPES.find((o) => o.id === selectedOffice) || OFFICE_TYPES[0];

  const baseLicenseFee = Math.round(jurisdiction.basePriceAED * activity.multiplier);
  const visaTotal = visaCount * jurisdiction.visaCostAED;
  const officeTotal = office.priceAED;
  const conciergeFee = 3500; // SHROOQ advisory & concierge fee
  const totalCostAED = baseLicenseFee + visaTotal + officeTotal + conciergeFee;

  const exchangeRateUSD = 3.6725;
  const totalCostUSD = Math.round(totalCostAED / exchangeRateUSD);

  const formatPrice = (aedAmount: number) => {
    if (currency === 'USD') {
      return `$${Math.round(aedAmount / exchangeRateUSD).toLocaleString()}`;
    }
    return `AED ${aedAmount.toLocaleString()}`;
  };

  const handleBooking = () => {
    const summary = `Selected ${jurisdiction.name} (${activity.name}), ${visaCount} Visas, ${office.name}. Est. Total: ${formatPrice(totalCostAED)}`;
    if (onOpenBooking) {
      onOpenBooking(summary);
    } else {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="calculator" className="py-24 relative overflow-hidden bg-charcoal text-ivory">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sage/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container-luxury relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="section-eyebrow justify-center">
            <Calculator size={14} className="text-sage" />
            <span>Interactive Cost Estimator</span>
          </div>
          <h2 className="text-h2 text-ivory">
            Dubai Business Setup <br />
            <span className="gradient-text-sage">Cost Calculator</span>
          </h2>
          <p className="text-body-lg text-muted">
            Configure your corporate requirements and get an instant transparent price estimate 
            with no hidden government fees.
          </p>

          {/* Currency Toggle */}
          <div className="inline-flex items-center gap-2 bg-charcoal-light p-1.5 rounded-full border border-sage/20 mt-4">
            <button
              onClick={() => setCurrency('AED')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                currency === 'AED'
                  ? 'bg-sage text-charcoal shadow-md'
                  : 'text-muted hover:text-ivory'
              }`}
            >
              AED (🇦🇪)
            </button>
            <button
              onClick={() => setCurrency('USD')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                currency === 'USD'
                  ? 'bg-sage text-charcoal shadow-md'
                  : 'text-muted hover:text-ivory'
              }`}
            >
              USD (🇺🇸)
            </button>
          </div>
        </div>

        {/* Calculator Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Jurisdiction */}
            <div className="glass-dark p-6 rounded-3xl space-y-4 border border-sage/15">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold tracking-wider uppercase text-sage flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-sage/20 text-sage flex items-center justify-center text-xs">1</span>
                  Select Preferred Jurisdiction
                </label>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {JURISDICTIONS.map((j) => (
                  <button
                    key={j.id}
                    onClick={() => setSelectedJurisdiction(j.id)}
                    className={`text-left p-4 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                      selectedJurisdiction === j.id
                        ? 'border-sage bg-sage/10 shadow-lg'
                        : 'border-sage/10 bg-charcoal-light/40 hover:border-sage/30'
                    }`}
                  >
                    <div className="text-xs font-semibold text-rose mb-1">{j.badge}</div>
                    <div className="font-bold text-ivory text-base mb-1">{j.name}</div>
                    <div className="text-xs text-muted leading-snug">{j.popularFor}</div>

                    {selectedJurisdiction === j.id && (
                      <CheckCircle2 size={16} className="absolute top-3 right-3 text-sage" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Activity */}
            <div className="glass-dark p-6 rounded-3xl space-y-4 border border-sage/15">
              <label className="text-sm font-bold tracking-wider uppercase text-sage flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-sage/20 text-sage flex items-center justify-center text-xs">2</span>
                Business Activity Sector
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                {ACTIVITY_TYPES.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setSelectedActivity(a.id)}
                    className={`flex items-center gap-3 p-3.5 rounded-2xl border transition-all ${
                      selectedActivity === a.id
                        ? 'border-sage bg-sage/10'
                        : 'border-sage/10 bg-charcoal-light/40 hover:border-sage/30'
                    }`}
                  >
                    <span className="text-xl">{a.icon}</span>
                    <span className="text-xs font-semibold text-ivory text-left">{a.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Visas Slider */}
            <div className="glass-dark p-6 rounded-3xl space-y-4 border border-sage/15">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold tracking-wider uppercase text-sage flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-sage/20 text-sage flex items-center justify-center text-xs">3</span>
                  Investor & Residency Visas Needed
                </label>
                <span className="text-lg font-bold text-sage bg-sage/10 px-3 py-1 rounded-full border border-sage/20">
                  {visaCount} {visaCount === 1 ? 'Visa' : 'Visas'}
                </span>
              </div>

              <input
                type="range"
                min={0}
                max={10}
                value={visaCount}
                onChange={(e) => setVisaCount(parseInt(e.target.value))}
                className="w-full accent-sage h-2 bg-charcoal-light rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-xs text-muted">
                <span>0 (Solo License)</span>
                <span>5 Visas</span>
                <span>10+ Visas</span>
              </div>
            </div>

            {/* Step 4: Office Facility */}
            <div className="glass-dark p-6 rounded-3xl space-y-4 border border-sage/15">
              <label className="text-sm font-bold tracking-wider uppercase text-sage flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-sage/20 text-sage flex items-center justify-center text-xs">4</span>
                Office Space Requirement
              </label>
              <div className="grid sm:grid-cols-3 gap-3">
                {OFFICE_TYPES.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setSelectedOffice(o.id)}
                    className={`text-left p-3.5 rounded-2xl border transition-all ${
                      selectedOffice === o.id
                        ? 'border-sage bg-sage/10'
                        : 'border-sage/10 bg-charcoal-light/40 hover:border-sage/30'
                    }`}
                  >
                    <div className="font-bold text-xs text-ivory mb-1">{o.name}</div>
                    <div className="text-[11px] text-muted">{o.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Breakdown Summary Column (5 cols) */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="glass p-8 rounded-3xl border border-sage/25 space-y-6 relative overflow-hidden shadow-2xl">
              {/* Subtle top badge */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-sage">
                  Estimated Summary
                </span>
                <span className="flex items-center gap-1 text-xs text-emerald-400 font-semibold bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  <ShieldCheck size={14} /> Guaranteed Price
                </span>
              </div>

              {/* Price display */}
              <div className="py-4 border-y border-sage/15 space-y-1">
                <div className="text-xs text-muted uppercase tracking-wider">Estimated Setup Investment</div>
                <div className="text-4xl font-extrabold gradient-text-sage">
                  {formatPrice(totalCostAED)}
                </div>
                <div className="text-xs text-muted">
                  {currency === 'AED'
                    ? `Approx. $${totalCostUSD.toLocaleString()} USD`
                    : `Approx. AED ${totalCostAED.toLocaleString()} AED`}
                </div>
              </div>

              {/* Itemized list */}
              <div className="space-y-3 text-xs">
                <div className="flex justify-between text-muted">
                  <span>Base Trade License ({jurisdiction.name}):</span>
                  <span className="text-ivory font-semibold">{formatPrice(baseLicenseFee)}</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Residency Visas ({visaCount}x):</span>
                  <span className="text-ivory font-semibold">{formatPrice(visaTotal)}</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Office Space ({office.name}):</span>
                  <span className="text-ivory font-semibold">
                    {officeTotal === 0 ? 'Included' : formatPrice(officeTotal)}
                  </span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>SHROOQ VIP Concierge & Banking Advisory:</span>
                  <span className="text-ivory font-semibold">{formatPrice(conciergeFee)}</span>
                </div>
              </div>

              {/* Guarantee callout */}
              <div className="p-3.5 rounded-2xl bg-sage/5 border border-sage/15 flex items-start gap-3">
                <Sparkles size={16} className="text-sage flex-shrink-0 mt-0.5" />
                <p className="text-[11px] text-muted leading-relaxed">
                  Includes corporate bank account guarantee, government fee receipts, and 1-on-1 advisor assignment.
                </p>
              </div>

              {/* Action Button */}
              <button
                onClick={handleBooking}
                className="w-full btn btn-primary btn-xl justify-center magnetic-btn group"
              >
                <span>Lock In This Quote</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-[10px] text-center text-muted">
                *Final cost depends on government trade activity classification and immigration approvals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
