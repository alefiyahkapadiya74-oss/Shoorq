'use client';

import { useEffect, useRef } from 'react';
import { CheckCircle2, Globe, Zap, Heart, Building2, ShieldCheck } from 'lucide-react';

const advantages = [
  {
    icon: Globe,
    title: 'All UAE Jurisdictions',
    description:
      'Expert legal structuring across all major UAE Free Zones, DED Mainland, and Offshore formations — one advisor for every corporate option.',
    color: '#7FAE9A',
  },
  {
    icon: Zap,
    title: 'Speed & Precision',
    description:
      'Direct government portal integrations and pre-established Free Zone relationships enable faster corporate approvals and license issuance.',
    color: '#2F5D62',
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
    color: '#7FAE9A',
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

export default function AboutSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const reasonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      },
      { threshold: 0.1 }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    if (reasonsRef.current) observer.observe(reasonsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      className="section"
      style={{ background: 'linear-gradient(180deg, var(--color-charcoal) 0%, #1a2830 100%)' }}
    >
      <div className="container-luxury">
        {/* Main about grid */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
          {/* Left: Brand narrative */}
          <div ref={titleRef} className="reveal">
            <div className="section-eyebrow">About SHROOQ</div>
            <h2 className="text-h1 text-ivory mb-6">
              Dubai&apos;s Trusted
              <br />
              <span className="gradient-text-sage">Corporate Advisory</span>
            </h2>
            <div className="space-y-5 text-body-xl" style={{ color: 'rgba(250, 250, 247, 0.65)' }}>
              <p>
                SHROOQ Business Management LLC is a UAE-licensed corporate services firm headquartered 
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
            <div
              className="mt-6 p-4 rounded-2xl border border-sage/20 flex items-center gap-3"
              style={{ background: 'rgba(127, 174, 154, 0.06)' }}
            >
              <Building2 size={20} className="text-sage flex-shrink-0" />
              <div>
                <div className="text-xs font-bold text-sage tracking-wider uppercase">Registered Office</div>
                <div className="text-sm text-ivory font-semibold">
                  SHROOQ Business Management LLC — P.O. Box: 235358, Dubai - U.A.E
                </div>
              </div>
            </div>
          </div>

          {/* Right: Visual Dubai corporate composition */}
          <div className="relative">
            {/* Main Dubai office image */}
            <div
              className="rounded-3xl overflow-hidden"
              style={{ aspectRatio: '4/3' }}
            >
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80&auto=format&fit=crop"
                alt="Professional office environment — SHROOQ Dubai"
                className="w-full h-full object-cover"
                style={{ transform: 'scale(1.03)' }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(47,93,98,0.25) 0%, transparent 70%)',
                }}
              />
            </div>

            {/* Floating composition: Jurisdiction coverage badge */}
            <div
              className="absolute -bottom-6 -left-6 glass-dark rounded-2xl p-4 max-w-[200px]"
              style={{
                boxShadow: '0 20px 40px rgba(0,0,0,0.35)',
                border: '1px solid rgba(127, 174, 154, 0.2)',
                animation: 'float 7s ease-in-out infinite',
              }}
            >
              <p className="text-xs font-bold text-sage tracking-wider uppercase mb-2">Jurisdiction Reach</p>
              <div className="flex flex-col gap-1">
                {jurisdictions.slice(0, 3).map((j) => (
                  <div key={j.name} className="flex items-center gap-2">
                    <div
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: j.color }}
                    />
                    <span className="text-[11px] text-ivory/80">{j.name}</span>
                  </div>
                ))}
                <div className="text-[10px] text-sage/60 mt-1 font-medium">+ more jurisdictions</div>
              </div>
            </div>

            {/* Floating composition: Services badge */}
            <div
              className="absolute -top-4 -right-4 glass-dark rounded-2xl p-4"
              style={{
                boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                border: '1px solid rgba(201, 107, 124, 0.2)',
                animation: 'float 8s ease-in-out 1.5s infinite',
              }}
            >
              <ShieldCheck size={22} className="text-sage mb-1" />
              <p className="text-xs font-bold text-ivory">DED Registered</p>
              <p className="text-[10px] text-muted">Licensed UAE Consultants</p>
            </div>
          </div>
        </div>

        {/* UAE Jurisdiction Coverage Visual Row */}
        <div
          className="mb-24 py-12 px-8 rounded-3xl"
          style={{
            background: 'rgba(47, 93, 98, 0.08)',
            border: '1px solid rgba(127, 174, 154, 0.12)',
          }}
        >
          <div className="text-center mb-8">
            <div className="section-eyebrow justify-center">Jurisdiction Expertise</div>
            <h3 className="text-h3 text-ivory">
              UAE Zones We <span className="gradient-text-sage">Operate In</span>
            </h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {jurisdictions.map((j) => (
              <div
                key={j.name}
                className="text-center p-4 rounded-2xl hover:-translate-y-1 transition-all duration-300"
                style={{
                  background: `${j.color}08`,
                  border: `1px solid ${j.color}20`,
                }}
              >
                <div
                  className="w-3 h-3 rounded-full mx-auto mb-2"
                  style={{ background: j.color, boxShadow: `0 0 8px ${j.color}50` }}
                />
                <div className="text-xs font-bold text-ivory">{j.name}</div>
                <div className="text-[10px] text-muted mt-0.5">{j.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* The SHROOQ Advantage — Benefits Grid (visually appealing, no fake stats) */}
        <div>
          <div className="text-center mb-16">
            <div className="section-eyebrow justify-center">The SHROOQ Advantage</div>
            <h2 className="text-h2 text-ivory">
              Why Clients Trust <span className="gradient-text-sage">SHROOQ</span>
            </h2>
            <p className="text-body-lg mt-3" style={{ color: 'rgba(250, 250, 247, 0.55)', maxWidth: '50ch', margin: '0.75rem auto 0' }}>
              We combine deep UAE regulatory knowledge with a premium white-glove advisory approach 
              to deliver dependable, efficient corporate setup and ongoing business support.
            </p>
          </div>

          <div
            ref={reasonsRef}
            className="stagger-children grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {advantages.map((adv) => {
              const Icon = adv.icon;
              return (
                <div key={adv.title} className="card-luxury p-6 group relative overflow-hidden">
                  {/* Subtle gradient top line on hover */}
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: `linear-gradient(90deg, transparent, ${adv.color}, transparent)` }}
                  />
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${adv.color}15`,
                      border: `1px solid ${adv.color}30`,
                    }}
                  >
                    <Icon size={22} style={{ color: adv.color }} />
                  </div>
                  <h3 className="text-base font-bold text-ivory mb-3">{adv.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(250, 250, 247, 0.55)' }}>
                    {adv.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
