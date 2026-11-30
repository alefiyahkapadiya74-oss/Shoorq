'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Globe, Zap, Heart, Building2, ShieldCheck } from 'lucide-react';

const advantages = [
  {
    icon: Globe,
    title: 'All UAE Jurisdictions',
    description:
      'Expert legal structuring across all major UAE Free Zones, DED Mainland, and Offshore formations — one advisor for every corporate option.',
    color: '#2F5D62',
  },
  {
    icon: Zap,
    title: 'Speed & Precision',
    description:
      'Direct government portal integrations and pre-established Free Zone relationships enable faster corporate approvals and license issuance.',
    color: '#5A8A74',
  },
  {
    icon: Heart,
    title: 'White-Glove Service',
    description:
      'A dedicated senior advisor manages your entire corporate journey — from documentation and licensing to banking and visa processing.',
    color: '#C96B7C',
  },
  {
    icon: CheckCircle2,
    title: 'Transparent Process',
    description:
      'Clear documentation at every stage with itemized government fee receipts and no hidden charges — what we quote is what you pay.',
    color: '#2F5D62',
  },
];

const jurisdictions = [
  { name: 'DMCC', label: 'Commodities & Crypto', color: '#7FAE9A' },
  { name: 'DIFC', label: 'Financial Services', color: '#2F5D62' },
  { name: 'DED Mainland', label: 'Local UAE Market', color: '#C96B7C' },
  { name: 'Meydan FZ', label: 'Startups & E-Commerce', color: '#7FAE9A' },
  { name: 'RAK ICC', label: 'Offshore Holding', color: '#2F5D62' },
  { name: 'ADGM', label: 'Abu Dhabi Financial', color: '#C96B7C' },
];

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export default function AboutSection() {
  return (
    <section
      id="about"
      className="section"
      style={{ background: 'linear-gradient(180deg, var(--color-ivory) 0%, #F3F5F2 100%)' }}
    >
      <div className="container-luxury">
        {/* Main about grid */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center mb-24">
          {/* Left: Brand narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: easeEditorial }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1.5px] bg-teal" />
              <span className="text-[11px] font-bold tracking-[0.24em] uppercase text-teal">
                About SHROOQ
              </span>
            </div>

            <h2 className="text-h1 text-charcoal mb-6">
              Dubai&apos;s Trusted
              <br />
              <span className="gradient-text-teal">Corporate Advisory</span>
            </h2>

            <div className="space-y-5 text-body-xl text-charcoal/75">
              <p>
                SHROOQ is a UAE-licensed corporate services firm headquartered
                in Dubai, specialising in business setup, company formation, regulatory compliance,
                and investor residency solutions.
              </p>
              <p>
                Our team of certified business setup consultants, legal advisors, and PRO specialists
                provides comprehensive coverage across all major UAE Free Zones, Dubai Mainland (DED),
                and Offshore jurisdictions.
              </p>
              <p>
                From initial consultation and trade license issuance to corporate bank account
                facilitation and UAE Golden Visa processing — SHROOQ guides every step of your
                UAE business journey with precision and professionalism.
              </p>
            </div>

            {/* P.O. Box Info */}
            <div className="mt-7 p-4 rounded-2xl border border-teal/15 bg-white flex items-center gap-3.5 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-teal/10 text-teal flex items-center justify-center flex-shrink-0">
                <Building2 size={18} />
              </div>
              <div>
                <div className="text-[11px] font-bold text-teal tracking-wider uppercase">
                  Registered Office
                </div>
                <div className="text-sm text-charcoal font-semibold">
                  SHROOQ — P.O. Box: 235358, Dubai - U.A.E
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Visual Dubai corporate composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, delay: 0.1, ease: easeEditorial }}
            className="relative"
          >
            <div
              className="rounded-3xl overflow-hidden relative shadow-[0_24px_60px_rgba(34,40,49,0.1)]"
              style={{ aspectRatio: '4/3' }}
            >
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=85&auto=format&fit=crop"
                alt="Professional office environment — SHROOQ Dubai"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(47,93,98,0.18) 0%, transparent 70%)',
                }}
              />
            </div>

            {/* Editorial Floating Card: Jurisdiction coverage */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.25, ease: easeEditorial }}
              className="hidden sm:block absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 max-w-[210px] border border-teal/15 shadow-xl"
            >
              <p className="text-[10px] font-bold text-teal tracking-widest uppercase mb-2">
                Jurisdiction Reach
              </p>
              <div className="flex flex-col gap-1.5">
                {jurisdictions.slice(0, 3).map((j) => (
                  <div key={j.name} className="flex items-center gap-2">
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: j.color }}
                    />
                    <span className="text-xs text-charcoal/85 font-semibold">{j.name}</span>
                  </div>
                ))}
                <div className="text-[10px] text-teal/80 mt-0.5 font-medium">
                  + ADGM, Meydan &amp; RAK ICC
                </div>
              </div>
            </motion.div>

            {/* Editorial Floating Card: DED Registered */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.35, ease: easeEditorial }}
              className="hidden sm:block absolute -top-5 -right-5 bg-white/95 backdrop-blur-md rounded-2xl p-4 border border-teal/15 shadow-xl"
            >
              <ShieldCheck size={20} className="text-teal mb-1.5" />
              <p className="text-xs font-bold text-charcoal">DED Registered</p>
              <p className="text-[10px] text-muted">Licensed UAE Consultants</p>
            </motion.div>
          </motion.div>
        </div>

        {/* UAE Jurisdiction Coverage Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: easeEditorial }}
          className="mb-24 py-12 px-8 rounded-3xl bg-white/85 border border-teal/12 shadow-sm"
        >
          <div className="text-center mb-8">
            <span className="text-[11px] font-bold tracking-[0.24em] uppercase text-teal block mb-2">
              Jurisdiction Expertise
            </span>
            <h3 className="text-h3 text-charcoal">
              UAE Zones We <span className="gradient-text-teal">Operate In</span>
            </h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {jurisdictions.map((j) => (
              <div
                key={j.name}
                className="text-center p-4 rounded-2xl hover:-translate-y-1 transition-all duration-300 bg-ivory/70 border border-teal/12 hover:border-teal/30"
              >
                <div
                  className="w-2.5 h-2.5 rounded-full mx-auto mb-2.5"
                  style={{ background: j.color }}
                />
                <div className="text-xs font-bold text-charcoal">{j.name}</div>
                <div className="text-[10px] text-muted mt-0.5">{j.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* The SHROOQ Advantage */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: easeEditorial }}
            className="text-center mb-14"
          >
            <span className="text-[11px] font-bold tracking-[0.24em] uppercase text-teal block mb-3">
              The SHROOQ Advantage
            </span>
            <h2 className="text-h2 text-charcoal">
              Why Clients Trust <span className="gradient-text-teal">SHROOQ</span>
            </h2>
            <p className="text-body-lg text-charcoal/70 mt-3 max-w-xl mx-auto">
              We combine deep UAE regulatory knowledge with a white-glove advisory approach
              to deliver dependable, efficient corporate setup and ongoing business support.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((adv, idx) => {
              const Icon = adv.icon;
              return (
                <motion.div
                  key={adv.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: easeEditorial }}
                  className="card-luxury p-6 group relative overflow-hidden"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: `${adv.color}14`,
                      border: `1px solid ${adv.color}28`,
                    }}
                  >
                    <Icon size={20} style={{ color: adv.color }} />
                  </div>
                  <h3 className="text-base font-bold text-charcoal mb-2.5">{adv.title}</h3>
                  <p className="text-sm leading-relaxed text-charcoal/70">
                    {adv.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
