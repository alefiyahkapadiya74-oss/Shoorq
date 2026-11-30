'use client';

import { motion } from 'framer-motion';
import { Building2, Globe2, ShieldCheck, Landmark, Award, FileText, ArrowUpRight } from 'lucide-react';

const servicePillars = [
  {
    num: '01',
    icon: Building2,
    title: 'Business Setup & Licensing',
    description:
      'Complete company formation across all UAE Free Zones, Dubai Mainland (DED), and Offshore jurisdictions. Trade name reservation, MOA drafting, and government approvals managed end-to-end.',
    tags: ['Free Zone', 'Mainland', 'Offshore'],
    accent: '#2F5D62',
  },
  {
    num: '02',
    icon: Globe2,
    title: 'Corporate Structuring',
    description:
      'Strategic holding company structures, joint venture frameworks, and group restructuring advice aligned with UAE corporate law and international tax treaty benefits.',
    tags: ['Holding Companies', 'JV Agreements', 'Restructuring'],
    accent: '#5A8A74',
  },
  {
    num: '03',
    icon: Award,
    title: 'UAE Golden Visa',
    description:
      '10-Year UAE Residency Visa processing for investors, high-earning professionals, entrepreneurs, PhD holders, and specialized talent — including family sponsorship.',
    tags: ['10-Year Visa', 'Family Sponsorship', 'Investor Residency'],
    accent: '#C96B7C',
  },
  {
    num: '04',
    icon: Landmark,
    title: 'Banking Concierge',
    description:
      'Corporate bank account facilitation with leading UAE tier-1 banks including Emirates NBD, Mashreq, FAB, RAKBANK, and Wio — with pre-audit compliance review.',
    tags: ['Corporate Accounts', 'Tier-1 Banks', 'Compliance Review'],
    accent: '#2F5D62',
  },
  {
    num: '05',
    icon: ShieldCheck,
    title: 'PRO & Regulatory Services',
    description:
      'Government liaison services, visa processing, Emirates ID, medical fitness, attestations, and ongoing trade license renewals across all UAE authorities.',
    tags: ['Visa Processing', 'Emirates ID', 'License Renewal'],
    accent: '#5A8A74',
  },
  {
    num: '06',
    icon: FileText,
    title: 'Tax & Compliance Advisory',
    description:
      'UAE Corporate Tax registration, VAT compliance, Qualifying Free Zone Person (QFZP) eligibility assessments, and economic substance regulation (ESR) filings.',
    tags: ['Corporate Tax', 'VAT Advisory', 'ESR Filings'],
    accent: '#C96B7C',
  },
];

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="section"
      style={{ background: 'var(--color-ivory)' }}
    >
      <div className="container-luxury">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: easeEditorial }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16 pb-8 border-b border-teal/15"
        >
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1.5px] bg-teal" />
              <span className="text-[11px] font-bold tracking-[0.24em] uppercase text-teal">
                Corporate Services Portfolio
              </span>
            </div>
            <h2 className="text-h2 text-charcoal">
              Premium UAE Corporate{' '}
              <span className="gradient-text-teal">Services by SHROOQ</span>
            </h2>
          </div>
          <p className="text-body-lg text-charcoal/70 max-w-md">
            End-to-end corporate advisory spanning business setup, investor visas,
            regulatory compliance, and banking facilitation across the UAE.
          </p>
        </motion.div>

        {/* Numbered Editorial Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicePillars.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.07, ease: easeEditorial }}
                className="group bg-white p-8 rounded-3xl border border-teal/12 hover:border-teal/35 transition-colors duration-300 hover:shadow-[0_24px_50px_rgba(34,40,49,0.08)] flex flex-col justify-between relative overflow-hidden"
              >
                <div>
                  {/* Top Row: Index + Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono font-bold tracking-widest text-teal/70">
                      {service.num}
                    </span>
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background: `${service.accent}12`,
                        border: `1px solid ${service.accent}28`,
                      }}
                    >
                      <Icon size={20} style={{ color: service.accent }} />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-charcoal mb-3 group-hover:text-teal transition-colors flex items-center justify-between gap-2">
                    <span>{service.title}</span>
                    <ArrowUpRight
                      size={17}
                      className="opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 text-teal flex-shrink-0"
                    />
                  </h3>

                  <p className="text-sm text-charcoal/70 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-teal/10">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-semibold px-3 py-1 rounded-full bg-ivory text-charcoal/75 border border-teal/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Dubai Architectural Band */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: easeEditorial }}
          className="mt-16 rounded-3xl overflow-hidden relative"
          style={{ height: 210 }}
        >
          <img
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1400&q=80&auto=format&fit=crop"
            alt="Dubai cityscape — SHROOQ Business Management"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, rgba(47,93,98,0.86) 0%, rgba(34,40,49,0.78) 100%)',
            }}
          >
            <div className="text-center px-6">
              <p className="text-[0.7rem] font-bold tracking-[0.4em] uppercase mb-2 text-sage-light">
                Registered & Operating in
              </p>
              <p className="text-2xl md:text-4xl font-black tracking-widest text-ivory">
                DUBAI, U.A.E
              </p>
              <p className="text-xs text-ivory/70 mt-1 font-mono">P.O. Box: 235358</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
