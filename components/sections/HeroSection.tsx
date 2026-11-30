'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Globe2,
  ShieldCheck,
  Compass,
} from 'lucide-react';

interface HeroSectionProps {
  onOpenBooking?: () => void;
}

const visualTabs = [
  {
    id: 'skyline',
    index: '01',
    title: 'Dubai Skyline & DIFC',
    subtitle: 'World-Class Financial Capital',
    image:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1400&q=85&auto=format&fit=crop',
    detail: '100% Foreign Ownership & 0% Qualifying Tax',
  },
  {
    id: 'office',
    index: '02',
    title: 'Executive Offices',
    subtitle: 'Downtown Dubai Facilities',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=85&auto=format&fit=crop',
    detail: 'Turnkey Headquarters & Registered Addresses',
  },
  {
    id: 'meeting',
    index: '03',
    title: 'Strategic Advisory',
    subtitle: 'Institutional Consulting',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1400&q=85&auto=format&fit=crop',
    detail: 'Bespoke Corporate Structuring & Compliance',
  },
  {
    id: 'architecture',
    index: '04',
    title: 'Global Enterprise',
    subtitle: 'Commercial Towers',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=85&auto=format&fit=crop',
    detail: 'DMCC, DIFC, DET Mainland & Offshore Licences',
  },
];

const marqueeJurisdictions = [
  'DMCC FREE ZONE',
  'DIFC FINANCIAL CENTRE',
  'DUBAI MAINLAND (DET)',
  'ADGM ABU DHABI',
  'MEYDAN FREE ZONE',
  'JAFZA',
  'RAK ICC OFFSHORE',
  'IFZA DUBAI',
];

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 800], ['0%', '14%']);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % visualTabs.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const scrollToServices = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToComparison = () => {
    document.querySelector('#comparison')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBooking = () => {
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
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-28 pb-0"
      style={{
        background: 'linear-gradient(165deg, #FAFAF7 0%, #F3F5F2 55%, #ECF1ED 100%)',
      }}
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(47, 93, 98, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(47, 93, 98, 0.035) 1px, transparent 1px)',
          backgroundSize: '96px 96px',
        }}
      />

      {/* Core Editorial Grid */}
      <div className="container-luxury relative z-10 flex-grow flex flex-col justify-center py-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Editorial Typography & CTAs (6 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-7">
            {/* Editorial Kicker */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: easeEditorial }}
              className="flex items-center gap-3"
            >
              <span className="w-8 h-[1.5px] bg-teal" />
              <span className="text-[11px] font-bold tracking-[0.24em] uppercase text-teal">
                Dubai Corporate Advisory · UAE
              </span>
            </motion.div>

            {/* Masked Line-by-Line Headline Reveal */}
            <h1 className="text-hero text-charcoal" style={{ lineHeight: 1.04 }}>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.8, delay: 0.1, ease: easeEditorial }}
                >
                  Corporate Excellence
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block gradient-text-teal"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.8, delay: 0.22, ease: easeEditorial }}
                >
                  In Dubai, UAE
                </motion.span>
              </span>
            </h1>

            {/* Editorial Lead */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.35, ease: easeEditorial }}
              className="text-body-xl text-charcoal/75"
              style={{ maxWidth: '46ch' }}
            >
              SHROOQ structures company formations, UAE Golden Visas, corporate
              banking, and regulatory compliance for global founders and
              institutional investors.
            </motion.p>

            {/* Arabic Editorial Line */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.45, ease: easeEditorial }}
              className="text-arabic text-base font-semibold text-teal/85"
              style={{ fontFamily: 'var(--font-cairo, serif)' }}
            >
              شروق — شريكك في النجاح التجاري في دبي
            </motion.p>

            {/* Action Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.55, ease: easeEditorial }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                onClick={handleBooking}
                className="btn btn-primary btn-xl magnetic-btn group"
              >
                <Calendar size={17} />
                <span>Book Advisory Call</span>
                <ArrowRight
                  size={17}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                onClick={scrollToComparison}
                className="btn btn-outline btn-xl flex items-center gap-2 group"
              >
                <span>Compare Jurisdictions</span>
                <ArrowUpRight
                  size={17}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </motion.button>
            </motion.div>

            {/* Minimal Authority Metrics Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7, ease: easeEditorial }}
              className="grid grid-cols-3 gap-6 pt-6 mt-2 border-t border-teal/15 max-w-lg"
            >
              <div>
                <div className="text-2xl font-extrabold text-charcoal tracking-tight">24–48h</div>
                <div className="text-[11px] font-medium text-charcoal/60 mt-0.5">Express Licensing</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-teal tracking-tight">100%</div>
                <div className="text-[11px] font-medium text-charcoal/60 mt-0.5">Foreign Ownership</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-charcoal tracking-tight">Tier-1</div>
                <div className="text-[11px] font-medium text-charcoal/60 mt-0.5">UAE Banking Access</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Architectural Visual Showcase (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: easeEditorial }}
            className="lg:col-span-6 flex flex-col items-center lg:items-end w-full"
          >
            <div className="w-full max-w-[560px] bg-white/90 rounded-3xl p-4 md:p-5 border border-teal/15 shadow-[0_24px_60px_rgba(34,40,49,0.08)] space-y-4">
              {/* Top Minimal Header */}
              <div className="flex items-center justify-between px-2 pb-2 border-b border-teal/10">
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-mono font-bold text-teal">
                    {currentVisual.index}
                  </span>
                  <span className="w-px h-3.5 bg-teal/25" />
                  <span className="text-xs font-bold text-charcoal tracking-wide uppercase">
                    {currentVisual.title}
                  </span>
                </div>
                <button
                  onClick={scrollToServices}
                  className="text-[11px] font-semibold text-teal hover:underline flex items-center gap-1"
                >
                  Explore <ArrowUpRight size={12} />
                </button>
              </div>

              {/* Parallax Image Frame with AnimatePresence Crossfade */}
              <div className="relative h-[320px] sm:h-[370px] rounded-2xl overflow-hidden bg-ivory-dark">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentVisual.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: easeEditorial }}
                    style={{ y: imageY }}
                    className="absolute inset-0 -top-6 -bottom-6"
                  >
                    <img
                      src={currentVisual.image}
                      alt={currentVisual.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(34,40,49,0.04) 0%, rgba(34,40,49,0.18) 55%, rgba(24,42,46,0.72) 100%)',
                  }}
                />

                {/* Editorial Caption Overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-xl p-4 border border-teal/15 flex items-center justify-between gap-3 shadow-lg">
                  <div>
                    <h4 className="text-sm font-bold text-charcoal">
                      {currentVisual.subtitle}
                    </h4>
                    <p className="text-xs text-charcoal/70 mt-0.5">
                      {currentVisual.detail}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-teal bg-teal/10 px-2.5 py-1 rounded-lg">
                    DUBAI
                  </span>
                </div>
              </div>

              {/* Clean Tab Selector */}
              <div className="grid grid-cols-4 gap-2">
                {visualTabs.map((tab, idx) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(idx)}
                    className={`relative rounded-xl px-2.5 py-2 text-left transition-all duration-300 border ${
                      activeTab === idx
                        ? 'bg-teal/8 border-teal/35'
                        : 'bg-ivory/70 border-teal/10 hover:border-teal/25'
                    }`}
                  >
                    <div className="text-[10px] font-mono font-bold text-teal">
                      {tab.index}
                    </div>
                    <div className="text-[11px] font-bold text-charcoal truncate mt-0.5">
                      {tab.title.split(' ')[0]}
                    </div>
                    {activeTab === idx && (
                      <motion.div
                        key={`progress-${activeTab}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 5.5, ease: 'linear' }}
                        style={{ transformOrigin: 'left' }}
                        className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-teal rounded-full"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Three Capability Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: easeEditorial }}
          className="grid md:grid-cols-3 gap-6 pt-12 mt-12 border-t border-teal/15"
        >
          {[
            {
              icon: Globe2,
              title: 'Free Zone & Mainland',
              desc: 'Structuring across DMCC, DIFC, Dubai Mainland (DET), Meydan, and UAE Offshore.',
            },
            {
              icon: ShieldCheck,
              title: 'Regulatory Alignment',
              desc: 'Direct liaison with Dubai Department of Economy and Tourism and Free Zone authorities.',
            },
            {
              icon: Compass,
              title: 'Banking & Golden Visa',
              desc: 'Tier-1 corporate bank account facilitation and 10-Year UAE Golden Visa nomination.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white/80 p-6 rounded-2xl border border-teal/12 flex items-start gap-4 hover:border-teal/30 hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-teal/10 text-teal flex items-center justify-center flex-shrink-0 group-hover:bg-teal group-hover:text-ivory transition-colors">
                  <Icon size={19} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-charcoal">{item.title}</h4>
                  <p className="text-xs text-muted mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Live Editorial Jurisdiction Marquee */}
      <div className="relative z-10 mt-10 border-y border-teal/15 bg-white/75 backdrop-blur-sm py-3.5 overflow-hidden">
        <div className="animate-marquee items-center">
          {[...marqueeJurisdictions, ...marqueeJurisdictions].map((zone, idx) => (
            <div key={`${zone}-${idx}`} className="flex items-center">
              <span className="text-[11px] font-bold tracking-[0.26em] uppercase text-charcoal/70 px-6 whitespace-nowrap">
                {zone}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-sage" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
