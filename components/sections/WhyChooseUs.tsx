'use client';

import { ShieldCheck, Award, Clock, Users2, Landmark, Zap } from 'lucide-react';

const pillars = [
  {
    icon: Clock,
    title: '24-48 Hour Fast Track',
    desc: 'Direct integration with Dubai DED & Free Zone portals for rapid initial approval and license issuance.',
    badge: 'Speed Guarantee',
  },
  {
    icon: ShieldCheck,
    title: 'Guaranteed Banking Approval',
    desc: 'Senior executive relationships with Emirates NBD, Mashreq, FAB & Wio for hassle-free corporate account setup.',
    badge: 'Tier-1 Banking',
  },
  {
    icon: Award,
    title: '15+ Years Dubai Mastery',
    desc: 'Over 500+ successful corporate establishments across Dubai Mainland, DMCC, DIFC, and ADGM.',
    badge: 'Proven Track Record',
  },
  {
    icon: Users2,
    title: 'Dedicated VIP Concierge',
    desc: 'A single point-of-contact advisor assigned to your business for visa processing, medicals, and MOA notarization.',
    badge: '1-on-1 Advisory',
  },
  {
    icon: Landmark,
    title: 'Full Tax & Legal Compliance',
    desc: 'In-house chartered accountants and UAE corporate tax experts ensuring 0% tax structuring where applicable.',
    badge: 'Tax Optimized',
  },
  {
    icon: Zap,
    title: 'Zero Hidden Government Fees',
    desc: '100% transparent pricing models with itemized government invoices and no unexpected charges.',
    badge: '100% Transparent',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 relative overflow-hidden bg-ivory text-charcoal">
      <div className="container-luxury relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="section-eyebrow justify-center">
            <Award size={14} className="text-teal" />
            <span>The SHROOQ Distinction</span>
          </div>
          <h2 className="text-h2 text-charcoal">
            Why Dubai&apos;s Elite Choose <br />
            <span className="gradient-text-teal">SHROOQ Business Management</span>
          </h2>
          <p className="text-body-lg text-charcoal/70">
            We bridge international ambition with Dubai corporate execution. Premium service, 
            transparent guarantees, and unmatched speed.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="glass-light p-8 rounded-3xl border border-teal/15 hover:border-teal/40 transition-all duration-300 hover:-translate-y-1.5 shadow-lg group relative overflow-hidden flex flex-col justify-between"
              >
                {/* Accent top gradient line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal via-sage to-rose opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-teal/10 border border-teal/20 flex items-center justify-center text-teal group-hover:scale-110 transition-transform">
                      <Icon size={24} />
                    </div>
                    <span className="text-[11px] font-semibold text-rose bg-rose/10 px-3 py-1 rounded-full border border-rose/20">
                      {p.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-charcoal mb-3 group-hover:text-teal transition-colors">
                    {p.title}
                  </h3>

                  <p className="text-xs text-charcoal/70 leading-relaxed mb-6">
                    {p.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-teal/10 flex items-center justify-between text-xs text-teal font-semibold">
                  <span>SHROOQ Standard</span>
                  <span className="text-sage">✓ Verified</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
