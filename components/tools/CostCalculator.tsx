'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calculator,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Briefcase,
  Package,
  Cpu,
  Landmark,
} from 'lucide-react';

interface JurisdictionOption {
  id: string;
  name: string;
  badge: string;
  basePriceAED: number;
  visaCostAED: number;
  popularFor: string;
}

const JURISDICTIONS: JurisdictionOption[] = [
  {
    id: 'dmcc',
    name: 'DMCC Free Zone',
    badge: '#1 Free Zone Worldwide',
    basePriceAED: 14500,
    visaCostAED: 4200,
    popularFor: 'Commodities, Tech, Crypto & Global Trade',
  },
  {
    id: 'ded',
    name: 'Dubai Mainland (DED)',
    badge: 'Local UAE Market Access',
    basePriceAED: 18500,
    visaCostAED: 4800,
    popularFor: 'Retail, Local Services & Gov Contracting',
  },
  {
    id: 'difc',
    name: 'DIFC Financial Center',
    badge: 'Premier Financial Hub',
    basePriceAED: 32000,
    visaCostAED: 5500,
    popularFor: 'Fintech, Investment Funds & Family Offices',
  },
  {
    id: 'meydan',
    name: 'Meydan Free Zone',
    badge: 'Fastest 24-hr Approval',
    basePriceAED: 12500,
    visaCostAED: 3800,
    popularFor: 'Startups, E-Commerce & Digital Advisory',
  },
];

const ACTIVITY_TYPES = [
  { id: 'commercial', name: 'Commercial Trading & Import/Export', multiplier: 1.15, icon: Package },
  { id: 'consulting', name: 'Professional Advisory & Consultancy', multiplier: 1.0, icon: Briefcase },
  { id: 'tech', name: 'Software, AI & E-Commerce Platform', multiplier: 1.05, icon: Cpu },
  { id: 'finance', name: 'Financial Services & Investment', multiplier: 1.35, icon: Landmark },
];

const OFFICE_TYPES = [
  { id: 'flexi', name: 'Virtual / Flexi-Desk', priceAED: 0, desc: 'Included in base setup' },
  { id: 'coworking', name: 'Dedicated Co-Working Desk', priceAED: 7500, desc: 'Shared business lounge' },
  { id: 'private', name: 'Private Executive Office', priceAED: 24000, desc: 'Downtown / Business Bay' },
];

const easeEditorial = [0.22, 1, 0.36, 1] as const;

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
  const conciergeFee = 3500;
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
    <section
      id="calculator"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, var(--color-ivory) 0%, #F3F5F2 100%)' }}
    >
      <div className="container-luxury relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: easeEditorial }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <span className="text-[11px] font-bold tracking-[0.24em] uppercase text-teal inline-flex items-center gap-2">
            <Calculator size={14} className="text-teal" />
            Interactive Cost Estimator
          </span>
          <h2 className="text-h2 text-charcoal">
            Dubai Business Setup{' '}
            <span className="gradient-text-teal">Cost Calculator</span>
          </h2>
          <p className="text-body-lg text-charcoal/70">
            Configure your corporate requirements and get an instant transparent price estimate
            with itemized government and advisory fees.
          </p>

          {/* Currency Toggle */}
          <div className="inline-flex items-center gap-1.5 bg-white p-1.5 rounded-full border border-teal/15 shadow-sm mt-2">
            <button
              onClick={() => setCurrency('AED')}
              className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all ${
                currency === 'AED'
                  ? 'bg-teal text-ivory shadow-sm'
                  : 'text-charcoal/65 hover:text-charcoal'
              }`}
            >
              AED
            </button>
            <button
              onClick={() => setCurrency('USD')}
              className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all ${
                currency === 'USD'
                  ? 'bg-teal text-ivory shadow-sm'
                  : 'text-charcoal/65 hover:text-charcoal'
              }`}
            >
              USD
            </button>
          </div>
        </motion.div>

        {/* Calculator Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Jurisdiction */}
            <div className="bg-white p-6 rounded-3xl space-y-4 border border-teal/12 shadow-sm">
              <label className="text-xs font-bold tracking-wider uppercase text-teal flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-teal/10 text-teal flex items-center justify-center text-xs font-mono">
                  1
                </span>
                Select Preferred Jurisdiction
              </label>

              <div className="grid sm:grid-cols-2 gap-3">
                {JURISDICTIONS.map((j) => {
                  const selected = selectedJurisdiction === j.id;
                  return (
                    <button
                      key={j.id}
                      onClick={() => setSelectedJurisdiction(j.id)}
                      className={`text-left p-4 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                        selected
                          ? 'border-teal bg-teal/5 shadow-sm'
                          : 'border-teal/12 bg-ivory/60 hover:border-teal/30'
                      }`}
                    >
                      <div className="text-[11px] font-bold text-rose mb-1">{j.badge}</div>
                      <div className="font-bold text-charcoal text-base mb-1">{j.name}</div>
                      <div className="text-xs text-charcoal/65 leading-snug">{j.popularFor}</div>

                      {selected && (
                        <CheckCircle2 size={16} className="absolute top-3.5 right-3.5 text-teal" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Activity */}
            <div className="bg-white p-6 rounded-3xl space-y-4 border border-teal/12 shadow-sm">
              <label className="text-xs font-bold tracking-wider uppercase text-teal flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-teal/10 text-teal flex items-center justify-center text-xs font-mono">
                  2
                </span>
                Business Activity Sector
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                {ACTIVITY_TYPES.map((a) => {
                  const Icon = a.icon;
                  const selected = selectedActivity === a.id;
                  return (
                    <button
                      key={a.id}
                      onClick={() => setSelectedActivity(a.id)}
                      className={`flex items-center gap-3 p-3.5 rounded-2xl border transition-all ${
                        selected
                          ? 'border-teal bg-teal/5'
                          : 'border-teal/12 bg-ivory/60 hover:border-teal/30'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          selected ? 'bg-teal text-ivory' : 'bg-teal/10 text-teal'
                        }`}
                      >
                        <Icon size={17} />
                      </div>
                      <span className="text-xs font-semibold text-charcoal text-left">{a.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Visas Slider */}
            <div className="bg-white p-6 rounded-3xl space-y-4 border border-teal/12 shadow-sm">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold tracking-wider uppercase text-teal flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-teal/10 text-teal flex items-center justify-center text-xs font-mono">
                    3
                  </span>
                  Investor &amp; Residency Visas Needed
                </label>
                <span className="text-sm font-bold text-teal bg-teal/10 px-3.5 py-1 rounded-full border border-teal/20">
                  {visaCount} {visaCount === 1 ? 'Visa' : 'Visas'}
                </span>
              </div>

              <input
                type="range"
                min={0}
                max={10}
                value={visaCount}
                onChange={(e) => setVisaCount(parseInt(e.target.value))}
                className="w-full accent-teal h-2 bg-ivory-dark rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-xs text-muted">
                <span>0 (Solo License)</span>
                <span>5 Visas</span>
                <span>10+ Visas</span>
              </div>
            </div>

            {/* Step 4: Office Facility */}
            <div className="bg-white p-6 rounded-3xl space-y-4 border border-teal/12 shadow-sm">
              <label className="text-xs font-bold tracking-wider uppercase text-teal flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-teal/10 text-teal flex items-center justify-center text-xs font-mono">
                  4
                </span>
                Office Space Requirement
              </label>
              <div className="grid sm:grid-cols-3 gap-3">
                {OFFICE_TYPES.map((o) => {
                  const selected = selectedOffice === o.id;
                  return (
                    <button
                      key={o.id}
                      onClick={() => setSelectedOffice(o.id)}
                      className={`text-left p-3.5 rounded-2xl border transition-all ${
                        selected
                          ? 'border-teal bg-teal/5'
                          : 'border-teal/12 bg-ivory/60 hover:border-teal/30'
                      }`}
                    >
                      <div className="font-bold text-xs text-charcoal mb-1">{o.name}</div>
                      <div className="text-[11px] text-muted">{o.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Breakdown Summary Column (5 cols) */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="bg-white p-8 rounded-3xl border border-teal/20 space-y-6 relative overflow-hidden shadow-[0_24px_60px_rgba(34,40,49,0.08)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-teal">
                  Estimated Summary
                </span>
                <span className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                  <ShieldCheck size={14} /> Transparent Quote
                </span>
              </div>

              <div className="py-5 border-y border-teal/12 space-y-1">
                <div className="text-xs text-muted uppercase tracking-wider font-semibold">
                  Estimated Setup Investment
                </div>
                <div className="text-4xl font-extrabold gradient-text-teal">
                  {formatPrice(totalCostAED)}
                </div>
                <div className="text-xs text-muted">
                  {currency === 'AED'
                    ? `Approx. $${totalCostUSD.toLocaleString()} USD`
                    : `Approx. AED ${totalCostAED.toLocaleString()} AED`}
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between text-charcoal/70">
                  <span>Base Trade License ({jurisdiction.name})</span>
                  <span className="text-charcoal font-bold">{formatPrice(baseLicenseFee)}</span>
                </div>
                <div className="flex justify-between text-charcoal/70">
                  <span>Residency Visas ({visaCount}x)</span>
                  <span className="text-charcoal font-bold">{formatPrice(visaTotal)}</span>
                </div>
                <div className="flex justify-between text-charcoal/70">
                  <span>Office Space ({office.name})</span>
                  <span className="text-charcoal font-bold">
                    {officeTotal === 0 ? 'Included' : formatPrice(officeTotal)}
                  </span>
                </div>
                <div className="flex justify-between text-charcoal/70">
                  <span>SHROOQ Advisory &amp; Banking Facilitation</span>
                  <span className="text-charcoal font-bold">{formatPrice(conciergeFee)}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-sage/12 border border-sage/30 flex items-start gap-3">
                <ShieldCheck size={16} className="text-teal flex-shrink-0 mt-0.5" />
                <p className="text-[11px] text-charcoal/75 leading-relaxed">
                  Includes itemized government fee receipts, compliance pre-audit, and dedicated senior advisor assignment.
                </p>
              </div>

              <button
                onClick={handleBooking}
                className="w-full btn btn-primary btn-xl justify-center magnetic-btn group"
              >
                <span>Lock In This Estimate</span>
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
