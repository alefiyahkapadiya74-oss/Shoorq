'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Check, X, Shield, Globe, Building, ArrowUpRight, HelpCircle } from 'lucide-react';

interface ComparisonFeature {
  category: string;
  name: string;
  freeZone: string;
  freeZoneStatus: 'positive' | 'neutral' | 'negative';
  mainland: string;
  mainlandStatus: 'positive' | 'neutral' | 'negative';
  offshore: string;
  offshoreStatus: 'positive' | 'neutral' | 'negative';
  tooltip?: string;
}

const COMPARISON_FEATURES: ComparisonFeature[] = [
  {
    category: 'Ownership & Legal',
    name: '100% Foreign Ownership',
    freeZone: '100% Guaranteed',
    freeZoneStatus: 'positive',
    mainland: '100% Allowed for 1,000+ Activities',
    mainlandStatus: 'positive',
    offshore: '100% Guaranteed',
    offshoreStatus: 'positive',
    tooltip: 'Recent UAE legal updates permit 100% expat ownership on mainland for most commercial sectors.',
  },
  {
    category: 'Trading Scope',
    name: 'UAE Local Market Trading',
    freeZone: 'Requires Local Agent / Distributor',
    freeZoneStatus: 'neutral',
    mainland: 'Direct & Unlimited Direct Sales in UAE',
    mainlandStatus: 'positive',
    offshore: 'Prohibited within UAE Local Market',
    offshoreStatus: 'negative',
    tooltip: 'Mainland companies can trade directly with any UAE consumer or government entity.',
  },
  {
    category: 'Taxation & VAT',
    name: 'Corporate Tax (9%)',
    freeZone: '0% Exemption for Qualifying Income',
    freeZoneStatus: 'positive',
    mainland: 'Standard 9% above AED 375k profits',
    mainlandStatus: 'neutral',
    offshore: '0% Tax Exempt',
    offshoreStatus: 'positive',
    tooltip: 'Free Zone entities meeting Qualifying Free Zone Person (QFZP) criteria enjoy 0% corporate tax.',
  },
  {
    category: 'Real Estate & Office',
    name: 'Office Location',
    freeZone: 'Restricted within Zone Boundaries',
    freeZoneStatus: 'neutral',
    mainland: 'Anywhere in Dubai / UAE Mainland',
    mainlandStatus: 'positive',
    offshore: 'No Physical Office Allowed',
    offshoreStatus: 'negative',
  },
  {
    category: 'Visas & Employment',
    name: 'Residency Visa Allocation',
    freeZone: 'Based on Office Space (1-50+)',
    freeZoneStatus: 'neutral',
    mainland: 'Unlimited (Based on Office Size)',
    mainlandStatus: 'positive',
    offshore: 'No Visas Issued',
    offshoreStatus: 'negative',
  },
  {
    category: 'Government Tenders',
    name: 'Gov & Public Bidding',
    freeZone: 'Restricted',
    freeZoneStatus: 'negative',
    mainland: 'Eligible for all UAE Gov Tenders',
    mainlandStatus: 'positive',
    offshore: 'Not Eligible',
    offshoreStatus: 'negative',
  },
  {
    category: 'Banking',
    name: 'UAE Bank Account Opening',
    freeZone: 'Standard Approval Process',
    freeZoneStatus: 'positive',
    mainland: 'Fast-Track Corporate Banking',
    mainlandStatus: 'positive',
    offshore: 'High Compliance Inspection',
    offshoreStatus: 'neutral',
  },
];

export default function ComparisonTool({ onSelectJurisdiction }: { onSelectJurisdiction?: (type: string) => void }) {
  const [activeTab, setActiveTab] = useState<'all' | 'freeZone' | 'mainland'>('all');

  const renderBadge = (status: 'positive' | 'neutral' | 'negative', text: string) => {
    if (status === 'positive') {
      return (
        <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
          <div className="w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
            <Check size={10} className="text-emerald-700" />
          </div>
          <span>{text}</span>
        </div>
      );
    }
    if (status === 'neutral') {
      return (
        <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700">
          <div className="w-4 h-4 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0">
            !
          </div>
          <span>{text}</span>
        </div>
      );
    }
    return (
      <div className="flex items-center gap-1.5 text-xs font-semibold text-rose">
        <div className="w-4 h-4 rounded-full bg-rose/20 flex items-center justify-center">
          <X size={10} className="text-rose" />
        </div>
        <span>{text}</span>
      </div>
    );
  };

  return (
    <section id="comparison" className="py-24 relative overflow-hidden bg-ivory text-charcoal">
      <div className="container-luxury relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="section-eyebrow justify-center">
            <Layers size={14} className="text-teal" />
            <span>Jurisdiction Decision Framework</span>
          </div>
          <h2 className="text-h2 text-charcoal">
            Free Zone vs. Mainland <br />
            <span className="gradient-text-teal">Comparison Matrix</span>
          </h2>
          <p className="text-body-lg text-charcoal/70">
            Compare ownership rights, tax benefits, office flexibility, and trading capabilities 
            to choose the ideal UAE corporate structure.
          </p>
        </div>

        {/* Comparison Table / Cards */}
        <div className="glass-light rounded-3xl border border-teal/15 p-6 md:p-8 shadow-xl overflow-x-auto">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 pb-6 border-b border-teal/15 min-w-[700px]">
            <div className="col-span-3 text-xs font-bold uppercase tracking-wider text-teal">
              Key Criteria
            </div>

            {/* Free Zone Column Header */}
            <div className="col-span-3 p-4 rounded-2xl bg-teal/5 border border-teal/15 space-y-2">
              <div className="flex items-center gap-2">
                <Globe size={18} className="text-teal" />
                <h3 className="font-bold text-sm text-charcoal">Free Zone Entity</h3>
              </div>
              <p className="text-[11px] text-charcoal/60">Ideal for international trade, tech, and zero-tax optimization.</p>
            </div>

            {/* Mainland Column Header */}
            <div className="col-span-3 p-4 rounded-2xl bg-sage/15 border border-sage/30 space-y-2">
              <div className="flex items-center gap-2">
                <Building size={18} className="text-teal" />
                <h3 className="font-bold text-sm text-charcoal">Dubai Mainland (DED)</h3>
              </div>
              <p className="text-[11px] text-charcoal/60">Ideal for UAE local market, government contracts & retail.</p>
            </div>

            {/* Offshore Column Header */}
            <div className="col-span-3 p-4 rounded-2xl bg-charcoal/5 border border-charcoal/10 space-y-2">
              <div className="flex items-center gap-2">
                <Shield size={18} className="text-charcoal/70" />
                <h3 className="font-bold text-sm text-charcoal">Offshore Structure</h3>
              </div>
              <p className="text-[11px] text-charcoal/60">Ideal for asset holding, property, and international IP.</p>
            </div>
          </div>

          {/* Table Body Rows */}
          <div className="divide-y divide-teal/10 min-w-[700px]">
            {COMPARISON_FEATURES.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-12 gap-4 py-4 items-center hover:bg-teal/5 transition-colors px-2 rounded-xl"
              >
                {/* Feature Name */}
                <div className="col-span-3 space-y-0.5">
                  <div className="text-xs font-semibold text-charcoal flex items-center gap-1.5">
                    {item.name}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-teal/70">{item.category}</div>
                </div>

                {/* Free Zone Status */}
                <div className="col-span-3 px-2">
                  {renderBadge(item.freeZoneStatus, item.freeZone)}
                </div>

                {/* Mainland Status */}
                <div className="col-span-3 px-2">
                  {renderBadge(item.mainlandStatus, item.mainland)}
                </div>

                {/* Offshore Status */}
                <div className="col-span-3 px-2">
                  {renderBadge(item.offshoreStatus, item.offshore)}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Action Row */}
          <div className="mt-8 pt-6 border-t border-teal/15 grid md:grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-2xl bg-teal/5">
              <h4 className="font-bold text-sm text-charcoal mb-1">Choosing Free Zone?</h4>
              <p className="text-xs text-charcoal/70 mb-3">Best for DMCC, DIFC, IFZA, Meydan</p>
              <button
                onClick={() => onSelectJurisdiction ? onSelectJurisdiction('Free Zone') : document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn btn-outline text-xs py-2 w-full justify-center"
              >
                Setup Free Zone Company
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-sage/20 border border-sage/40">
              <h4 className="font-bold text-sm text-charcoal mb-1">Choosing Mainland?</h4>
              <p className="text-xs text-charcoal/70 mb-3">Trade directly across all 7 Emirates</p>
              <button
                onClick={() => onSelectJurisdiction ? onSelectJurisdiction('Mainland') : document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn btn-primary text-xs py-2 w-full justify-center"
              >
                Setup Mainland Company
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-charcoal/5">
              <h4 className="font-bold text-sm text-charcoal mb-1">Need Asset Holding?</h4>
              <p className="text-xs text-charcoal/70 mb-3">RAK ICC or JAFZA Offshore</p>
              <button
                onClick={() => onSelectJurisdiction ? onSelectJurisdiction('Offshore') : document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn btn-ghost text-xs py-2 w-full justify-center text-charcoal"
              >
                Setup Offshore Company
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
