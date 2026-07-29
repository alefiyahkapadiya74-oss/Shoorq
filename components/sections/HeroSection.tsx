'use client';

import { useEffect, useState } from 'react';
import {
  Building2,
  ArrowRight,
  Globe2,
  ShieldCheck,
  Compass,
  Sparkles,
  TrendingUp,
  Award,
  Calendar,
} from 'lucide-react';

interface HeroSectionProps {
  onOpenBooking?: () => void;
}

const visualTabs = [
  {
    id: 'skyline',
    title: 'Dubai Skyline & DIFC',
    subtitle: 'World-Class Financial Capital',
    image:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=85&auto=format&fit=crop',
    badge: 'Premier Business Hub',
    detail: '100% Foreign Ownership & Tax Efficiency',
  },
  {
    id: 'office',
    title: 'Executive Offices',
    subtitle: 'Downtown Dubai Facilities',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=85&auto=format&fit=crop',
    badge: 'Luxury Infrastructure',
    detail: 'Turnkey Headquarters & Registered Offices',
  },
  {
    id: 'meeting',
    title: 'Strategic Advisory',
    subtitle: 'Institutional Consulting',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&q=85&auto=format&fit=crop',
    badge: 'Expert Leadership',
    detail: 'Bespoke Corporate Structuring & Compliance',
  },
  {
    id: 'architecture',
    title: 'Global Enterprise',
    subtitle: 'Commercial Towers',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=85&auto=format&fit=crop',
    badge: 'Free Zone & Mainland',
    detail: 'DMCC, DIFC, DET & Offshore Licences',
  },
];

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    setMounted(true);
    const handleMouse = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      });
    };
    window.addEventListener('mousemove', handleMouse, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  // Auto-rotate visual showcase tabs every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % visualTabs.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const scrollToServices = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    if (onOpenBooking) {
      onOpenBooking();
    } else {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentVisual = visualTabs[activeTab];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-28 pb-16"
      style={{
        background:
          'linear-gradient(160deg, #1a3035 0%, #222831 40%, #1E3D40 70%, #2F5D62 100%)',
      }}
    >
      {/* Background Dubai architectural image with parallax subtle movement */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1800&q=85&auto=format&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.06,
          transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -10}px)`,
          transition: 'transform 0.5s ease',
        }}
      />

      {/* Layered dark luxury gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(160deg, rgba(26,48,53,0.96) 0%, rgba(34,40,49,0.94) 40%, rgba(30,61,64,0.92) 70%, rgba(47,93,98,0.9) 100%)',
        }}
      />

      {/* Ambient glowing Orbs */}
      {mounted && (
        <>
          <div
            className="orb orb-sage absolute pointer-events-none animate-pulse-glow"
            style={{
              width: 550,
              height: 550,
              top: '-10%',
              right: '-8%',
              transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 15}px)`,
              transition: 'transform 0.8s ease',
            }}
          />
          <div
            className="orb orb-rose absolute pointer-events-none animate-pulse-glow"
            style={{
              width: 380,
              height: 380,
              bottom: '5%',
              left: '-6%',
              opacity: 0.08,
              animationDelay: '2s',
              transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -10}px)`,
              transition: 'transform 0.8s ease',
            }}
          />
        </>
      )}

      {/* Fine grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(127, 174, 154, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(127, 174, 154, 0.03) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Hero Core Content */}
      <div className="container-luxury relative z-10 flex-grow flex flex-col justify-center py-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headlines & Brand Narrative (6 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Eyebrow badge */}
            <div
              className="section-eyebrow"
              style={{
                animation: mounted ? 'slideUp 0.7s ease-out 0.2s both' : 'none',
              }}
            >
              <Building2 size={14} className="text-sage" />
              <span>Dubai Corporate Management Consultancy</span>
            </div>

            {/* Main Headline */}
            <div
              style={{
                animation: mounted ? 'slideUp 0.8s ease-out 0.35s both' : 'none',
              }}
            >
              <h1 className="text-hero" style={{ lineHeight: '1.08' }}>
                <span style={{ color: 'var(--color-ivory)' }}>
                  Corporate Excellence
                </span>
                <br />
                <span className="gradient-text-sage">In Dubai, UAE</span>
              </h1>
            </div>

            {/* Authentic Brand Narrative */}
            <p
              className="text-body-xl"
              style={{
                color: 'rgba(250, 250, 247, 0.72)',
                maxWidth: '46ch',
                animation: mounted ? 'slideUp 0.8s ease-out 0.5s both' : 'none',
              }}
            >
              SHROOQ Business Management LLC provides comprehensive company setup,
              corporate structuring, UAE Golden Visas, banking advisory, and
              regulatory compliance for global entrepreneurs and institutional investors.
            </p>

            {/* Arabic Tagline */}
            <p
              className="text-arabic text-lg"
              style={{
                color: 'rgba(127, 174, 154, 0.85)',
                fontFamily: 'var(--font-cairo, serif)',
                animation: mounted ? 'slideUp 0.8s ease-out 0.6s both' : 'none',
              }}
            >
              شروق لإدارة الأعمال ش.ذ.م.م — شريكك في النجاح التجاري في دبي
            </p>

            {/* Action Buttons (Clean CTAs without contact cards) */}
            <div
              className="flex flex-wrap items-center gap-4 pt-2"
              style={{
                animation: mounted ? 'slideUp 0.8s ease-out 0.7s both' : 'none',
              }}
            >
              <button
                onClick={scrollToServices}
                className="btn btn-primary btn-xl magnetic-btn group"
              >
                <span>Explore Corporate Services</span>
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>

              <button
                onClick={scrollToContact}
                className="btn btn-secondary btn-xl flex items-center gap-2"
                style={{
                  background: 'rgba(127, 174, 154, 0.08)',
                  borderColor: 'rgba(127, 174, 154, 0.3)',
                  color: 'var(--color-ivory)',
                }}
              >
                <Calendar size={18} className="text-sage" />
                <span>Schedule Consultation</span>
              </button>
            </div>
          </div>

          {/* Right Column: Premium Dubai Visual Showcase (6 cols) */}
          <div
            className="lg:col-span-6 flex flex-col items-center lg:items-end w-full"
            style={{
              animation: mounted ? 'scaleIn 0.9s ease-out 0.4s both' : 'none',
            }}
          >
            {/* Visual Frame Container */}
            <div className="w-full max-w-[560px] glass-dark rounded-3xl p-4 md:p-5 border border-sage/25 shadow-2xl relative overflow-hidden space-y-4">
              {/* Top Accent Header */}
              <div className="flex items-center justify-between px-2 pt-1 pb-2 border-b border-sage/15">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-sage animate-pulse" />
                  <span className="text-xs font-semibold text-ivory tracking-wide uppercase">
                    {currentVisual.title}
                  </span>
                </div>
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-sage bg-sage/10 px-3 py-1 rounded-full border border-sage/20">
                  <Sparkles size={12} /> {currentVisual.badge}
                </span>
              </div>

              {/* Main Visual Display Window with Smooth Transitions */}
              <div className="relative h-[310px] sm:h-[350px] rounded-2xl overflow-hidden group">
                <div
                  key={currentVisual.id}
                  className="absolute inset-0 bg-cover bg-center transition-all duration-700 transform group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${currentVisual.image}')`,
                  }}
                />

                {/* Luxury Sage Green & Dark Gradient Overlays */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(34,40,49,0.2) 0%, rgba(34,40,49,0.5) 60%, rgba(26,48,53,0.92) 100%)',
                  }}
                />
                <div
                  className="absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 20%, rgba(127,174,154,0.4) 0%, transparent 60%)',
                  }}
                />

                {/* Overlay Badge 1: Top Right Glass Badge */}
                <div className="absolute top-4 right-4 glass-dark rounded-xl px-3.5 py-2 border border-sage/30 text-xs font-medium text-ivory flex items-center gap-2 shadow-lg backdrop-blur-md">
                  <TrendingUp size={14} className="text-sage" />
                  <span>100% Tax Efficient Setup</span>
                </div>

                {/* Overlay Card 2: Bottom Glass Info Banner */}
                <div className="absolute bottom-4 left-4 right-4 glass-dark rounded-xl p-4 border border-sage/25 backdrop-blur-lg flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-ivory">
                      {currentVisual.subtitle}
                    </h4>
                    <p className="text-xs text-muted mt-0.5">
                      {currentVisual.detail}
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-sage/20 text-sage flex items-center justify-center flex-shrink-0">
                    <Award size={16} />
                  </div>
                </div>
              </div>

              {/* Navigation Thumbnails / Switcher Bar */}
              <div className="grid grid-cols-4 gap-2 pt-1">
                {visualTabs.map((tab, idx) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(idx)}
                    className={`relative rounded-xl p-2 text-left transition-all duration-300 border flex flex-col justify-between ${
                      activeTab === idx
                        ? 'bg-sage/20 border-sage/60 shadow-md'
                        : 'bg-charcoal-light/40 border-sage/10 hover:border-sage/30 hover:bg-charcoal-light/70'
                    }`}
                  >
                    <div className="text-[10px] font-bold text-ivory truncate">
                      {tab.title.split(' ')[0]}
                    </div>
                    <div className="text-[9px] text-muted truncate mt-0.5">
                      {tab.badge.split(' ')[0]}
                    </div>
                    {activeTab === idx && (
                      <div className="absolute bottom-0 left-2 right-2 h-0.5 bg-sage rounded-full" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Content Strip Below Hero (Highlighting Dubai Corporate Capabilities) */}
      <div className="container-luxury relative z-10 pt-10 border-t border-sage/15 mt-8">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1: Dubai Business Jurisdiction */}
          <div className="glass-dark p-6 rounded-3xl border border-sage/15 flex items-start gap-4 hover:border-sage/30 transition-all group">
            <div className="w-10 h-10 rounded-2xl bg-sage/10 text-sage flex items-center justify-center flex-shrink-0 group-hover:bg-sage group-hover:text-charcoal transition-colors">
              <Globe2 size={20} />
            </div>
            <div>
              <h4 className="font-bold text-sm text-ivory">Free Zone & Mainland</h4>
              <p className="text-xs text-muted mt-1 leading-relaxed">
                Expert legal structuring across DMCC, DIFC, Dubai Mainland (DED), Meydan, and UAE Offshore.
              </p>
            </div>
          </div>

          {/* Card 2: Authentic Licensing */}
          <div className="glass-dark p-6 rounded-3xl border border-sage/15 flex items-start gap-4 hover:border-sage/30 transition-all group">
            <div className="w-10 h-10 rounded-2xl bg-sage/10 text-sage flex items-center justify-center flex-shrink-0 group-hover:bg-sage group-hover:text-charcoal transition-colors">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h4 className="font-bold text-sm text-ivory">Government Regulatory Alignment</h4>
              <p className="text-xs text-muted mt-1 leading-relaxed">
                Direct integration with Dubai Department of Economy and Tourism (DET) and Free Zone authorities.
              </p>
            </div>
          </div>

          {/* Card 3: Banking & Visa */}
          <div className="glass-dark p-6 rounded-3xl border border-sage/15 flex items-start gap-4 hover:border-sage/30 transition-all group">
            <div className="w-10 h-10 rounded-2xl bg-sage/10 text-sage flex items-center justify-center flex-shrink-0 group-hover:bg-sage group-hover:text-charcoal transition-colors">
              <Compass size={20} />
            </div>
            <div>
              <h4 className="font-bold text-sm text-ivory">Banking & Residency Advisory</h4>
              <p className="text-xs text-muted mt-1 leading-relaxed">
                Corporate bank account assistance and 10-Year UAE Golden Visa nomination processing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
