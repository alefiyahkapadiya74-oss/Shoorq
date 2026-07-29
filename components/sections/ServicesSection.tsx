'use client';

import { Building2, Globe2, ShieldCheck, Landmark, Award, FileText } from 'lucide-react';

const servicePillars = [
  {
    icon: Building2,
    title: 'Business Setup & Licensing',
    description: 'Complete company formation across all UAE Free Zones, Dubai Mainland (DED), and Offshore jurisdictions. Trade name reservation, MOA drafting, and government approvals managed end-to-end.',
    tags: ['Free Zone', 'Mainland', 'Offshore'],
    color: '#7FAE9A',
  },
  {
    icon: Globe2,
    title: 'Corporate Structuring',
    description: 'Strategic holding company structures, joint venture frameworks, and group restructuring advice aligned with UAE corporate law and international tax treaty benefits.',
    tags: ['Holding Companies', 'JV Agreements', 'Group Restructuring'],
    color: '#2F5D62',
  },
  {
    icon: Award,
    title: 'UAE Golden Visa',
    description: '10-Year UAE Residency Visa processing for investors, high-earning professionals, entrepreneurs, PhD holders, and specialized talent — including family sponsorship.',
    tags: ['10-Year Visa', 'Family Sponsorship', 'Investor Residency'],
    color: '#C96B7C',
  },
  {
    icon: Landmark,
    title: 'Banking Concierge',
    description: 'Corporate bank account facilitation with leading UAE tier-1 banks including Emirates NBD, Mashreq, FAB, RAKBANK, and Wio — with pre-audit compliance review.',
    tags: ['Corporate Accounts', 'Tier-1 Banks', 'Compliance Review'],
    color: '#7FAE9A',
  },
  {
    icon: ShieldCheck,
    title: 'PRO & Regulatory Services',
    description: 'Government liaison services, visa processing, Emirates ID, medical fitness, attestations, and ongoing trade license renewals across all UAE authorities.',
    tags: ['Visa Processing', 'Emirates ID', 'License Renewal'],
    color: '#2F5D62',
  },
  {
    icon: FileText,
    title: 'Tax & Compliance Advisory',
    description: 'UAE Corporate Tax registration, VAT compliance, Qualifying Free Zone Person (QFZP) eligibility assessments, and economic substance regulation (ESR) filings.',
    tags: ['Corporate Tax', 'VAT Advisory', 'ESR Filings'],
    color: '#C96B7C',
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="section"
      style={{ background: 'var(--color-ivory)' }}
    >
      <div className="container-luxury">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="section-eyebrow justify-center">
            <Building2 size={14} className="text-teal" />
            <span>Corporate Services Portfolio</span>
          </div>
          <h2 className="text-h2 text-charcoal">
            Premium UAE Corporate <br />
            <span className="gradient-text-teal">Services by SHROOQ</span>
          </h2>
          <p className="text-body-lg text-charcoal/70">
            End-to-end corporate advisory spanning business setup, investor visas, 
            regulatory compliance, and banking facilitation across the UAE.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicePillars.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group p-8 rounded-3xl border transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
                style={{
                  background: 'rgba(250, 250, 247, 0.9)',
                  border: '1px solid rgba(47, 93, 98, 0.12)',
                  boxShadow: '0 4px 24px rgba(47, 93, 98, 0.06)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 50px ${service.color}25, 0 4px 24px rgba(47,93,98,0.08)`;
                  (e.currentTarget as HTMLDivElement).style.borderColor = `${service.color}40`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 24px rgba(47, 93, 98, 0.06)';
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(47, 93, 98, 0.12)';
                }}
              >
                {/* Top accent line on hover */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }}
                />

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: `${service.color}15`,
                    border: `1px solid ${service.color}30`,
                  }}
                >
                  <Icon size={26} style={{ color: service.color }} />
                </div>

                <h3 className="text-xl font-bold text-charcoal mb-3 group-hover:text-teal transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm text-charcoal/65 leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Service Tags */}
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-semibold px-3 py-1 rounded-full"
                      style={{
                        background: `${service.color}12`,
                        color: service.color,
                        border: `1px solid ${service.color}25`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Dubai imagery band */}
        <div className="mt-16 rounded-3xl overflow-hidden relative" style={{ height: 200 }}>
          <img
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1400&q=80&auto=format&fit=crop"
            alt="Dubai cityscape — SHROOQ Business Management"
            className="w-full h-full object-cover"
            style={{ opacity: 0.65 }}
          />
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, rgba(47,93,98,0.85) 0%, rgba(34,40,49,0.75) 100%)',
            }}
          >
            <div className="text-center">
              <p
                className="text-[0.7rem] font-bold tracking-[0.4em] uppercase mb-2"
                style={{ color: 'rgba(127,174,154,0.8)' }}
              >
                Registered & Operating in
              </p>
              <p className="text-2xl md:text-4xl font-black tracking-widest text-ivory">DUBAI, U.A.E</p>
              <p className="text-xs text-ivory/50 mt-1">P.O. Box: 235358</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
