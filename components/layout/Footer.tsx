'use client';

import { Phone, Mail, MapPin, MessageCircle, Linkedin, Instagram, Facebook, Twitter, Globe, ArrowRight, ShieldCheck } from 'lucide-react';
import ShrooqLogo from '@/components/ui/ShrooqLogo';

const quickLinks = [
  { label: 'Business Setup & Licensing', href: '#services' },
  { label: 'Corporate Structuring', href: '#services' },
  { label: 'UAE Golden Visa', href: '#services' },
  { label: 'Banking Concierge', href: '#services' },
  { label: 'PRO & Regulatory Services', href: '#services' },
  { label: 'Tax & Compliance Advisory', href: '#services' },
];

const companyLinks = [
  { label: 'About SHROOQ', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Jurisdiction Comparison', href: '#comparison' },
  { label: 'Business Setup Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
];

const jurisdictions = [
  'DMCC Free Zone',
  'DIFC Financial Centre',
  'Dubai Mainland (DED)',
  'Meydan Free Zone',
  'RAK ICC Offshore',
  'ADGM Abu Dhabi',
];

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWhatsApp = () => {
    window.open(
      'https://wa.me/971501234567?text=Hello%20SHROOQ%20Business%20Management%2C%20I%20would%20like%20to%20inquire%20about%20your%20corporate%20services.',
      '_blank'
    );
  };

  return (
    <footer
      id="footer"
      style={{
        background: 'linear-gradient(180deg, #141d24 0%, #0d1519 100%)',
        borderTop: '1px solid rgba(127, 174, 154, 0.12)',
      }}
    >
      {/* Pre-footer CTA Strip */}
      <div
        className="py-14 relative overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, rgba(47,93,98,0.45) 0%, rgba(34,40,49,0.6) 50%, rgba(47,93,98,0.3) 100%)',
          borderBottom: '1px solid rgba(127, 174, 154, 0.1)',
        }}
      >
        {/* Subtle background ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(127,174,154,0.08) 0%, transparent 70%)',
          }}
        />
        <div className="container-luxury relative z-10 text-center space-y-5">
          <div className="section-eyebrow justify-center">Get In Touch</div>
          <h2 className="text-h2 text-ivory">
            Ready to Establish Your Business
            <br />
            <span className="gradient-text-sage">in Dubai, UAE?</span>
          </h2>
          <p className="text-body-lg" style={{ color: 'rgba(250, 250, 247, 0.55)' }}>
            Contact SHROOQ Business Management directly via phone, email, or WhatsApp. 
            Our advisors are available to answer your corporate inquiries.
          </p>

          {/* Direct contact actions */}
          <div className="flex flex-wrap gap-4 justify-center pt-2">
            <a
              href="tel:+97142345678"
              className="btn btn-primary btn-xl magnetic-btn"
            >
              <Phone size={18} />
              Call +971 4 234 5678
            </a>
            <button
              onClick={handleWhatsApp}
              className="btn btn-xl flex items-center gap-2"
              style={{
                background: '#25D366',
                color: 'white',
                border: '1px solid rgba(37, 211, 102, 0.4)',
                boxShadow: '0 4px 20px rgba(37, 211, 102, 0.3)',
              }}
            >
              <MessageCircle size={18} />
              WhatsApp Now
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="container-luxury py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Column */}
          <div className="lg:col-span-1 flex flex-col gap-5">
            <ShrooqLogo variant="light" size="md" showAddress />

            <p className="text-xs leading-relaxed" style={{ color: 'rgba(250, 250, 247, 0.48)' }}>
              SHROOQ Business Management LLC is a licensed UAE corporate advisory firm specialising 
              in business setup, company formation, investor visas, and regulatory compliance services in Dubai.
            </p>

            {/* Social Links */}
            <div className="flex gap-3 mt-2">
              {[
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Facebook, href: '#', label: 'Facebook' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                  style={{
                    background: 'rgba(127, 174, 154, 0.08)',
                    border: '1px solid rgba(127, 174, 154, 0.15)',
                    color: 'rgba(250, 250, 247, 0.5)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-sage)';
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(127,174,154,0.4)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(250, 250, 247, 0.5)';
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(127,174,154,0.15)';
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-xs font-bold text-ivory tracking-widest uppercase mb-5">
              Our Services
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-xs text-left transition-colors hover:text-sage flex items-center gap-1.5 group"
                    style={{ color: 'rgba(250, 250, 247, 0.48)' }}
                  >
                    <ArrowRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-sage"
                    />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company + Jurisdictions */}
          <div>
            <h4 className="text-xs font-bold text-ivory tracking-widest uppercase mb-5">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3 mb-7">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-xs text-left transition-colors hover:text-sage flex items-center gap-1.5 group"
                    style={{ color: 'rgba(250, 250, 247, 0.48)' }}
                  >
                    <ArrowRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-sage"
                    />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            <h4 className="text-xs font-bold text-ivory tracking-widest uppercase mb-4">
              Jurisdictions
            </h4>
            <ul className="flex flex-col gap-2">
              {jurisdictions.map((j) => (
                <li
                  key={j}
                  className="text-xs flex items-center gap-2"
                  style={{ color: 'rgba(250, 250, 247, 0.4)' }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-sage/40 flex-shrink-0" />
                  {j}
                </li>
              ))}
            </ul>
          </div>

          {/* Authentic Contact Info */}
          <div>
            <h4 className="text-xs font-bold text-ivory tracking-widest uppercase mb-5">
              Contact Us
            </h4>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="tel:+97142345678"
                  className="flex items-start gap-3 group"
                >
                  <Phone size={15} className="text-sage mt-0.5 flex-shrink-0 group-hover:text-ivory transition-colors" />
                  <div>
                    <div className="text-[10px] text-sage/70 uppercase tracking-wider font-semibold mb-0.5">Phone</div>
                    <span className="text-xs font-semibold text-ivory/70 group-hover:text-ivory transition-colors">
                      +971 4 234 5678
                    </span>
                  </div>
                </a>
              </li>

              <li>
                <button
                  onClick={handleWhatsApp}
                  className="flex items-start gap-3 group text-left w-full"
                >
                  <MessageCircle size={15} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-[10px] text-emerald-400/70 uppercase tracking-wider font-semibold mb-0.5">WhatsApp</div>
                    <span className="text-xs font-semibold text-ivory/70 group-hover:text-emerald-300 transition-colors">
                      Chat Directly on WhatsApp
                    </span>
                  </div>
                </button>
              </li>

              <li>
                <a
                  href="mailto:info@shrooq.ae"
                  className="flex items-start gap-3 group"
                >
                  <Mail size={15} className="text-sage mt-0.5 flex-shrink-0 group-hover:text-ivory transition-colors" />
                  <div>
                    <div className="text-[10px] text-sage/70 uppercase tracking-wider font-semibold mb-0.5">Email</div>
                    <span className="text-xs font-semibold text-ivory/70 group-hover:text-ivory transition-colors">
                      info@shrooq.ae
                    </span>
                  </div>
                </a>
              </li>

              <li>
                <div className="flex items-start gap-3">
                  <MapPin size={15} className="text-sage mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-[10px] text-sage/70 uppercase tracking-wider font-semibold mb-0.5">Registered Address</div>
                    <span className="text-xs font-semibold text-ivory/70 leading-relaxed">
                      P.O. Box: 235358<br />Dubai — United Arab Emirates
                    </span>
                  </div>
                </div>
              </li>

              <li>
                <div className="flex items-start gap-3">
                  <Globe size={15} className="text-sage mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-[10px] text-sage/70 uppercase tracking-wider font-semibold mb-0.5">Website</div>
                    <span className="text-xs font-semibold text-ivory/70">shrooq.ae</span>
                  </div>
                </div>
              </li>
            </ul>

            {/* Licence badges */}
            <div className="mt-6 space-y-2">
              {['DED Licensed Consultant', 'DMCC Registered Agent'].map((cert) => (
                <div
                  key={cert}
                  className="flex items-center gap-2 text-[11px] px-3 py-1.5 rounded-full"
                  style={{
                    background: 'rgba(127, 174, 154, 0.07)',
                    border: '1px solid rgba(127, 174, 154, 0.15)',
                    color: 'var(--color-sage)',
                  }}
                >
                  <ShieldCheck size={12} />
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div
        className="py-5 border-t"
        style={{ borderColor: 'rgba(127, 174, 154, 0.07)' }}
      >
        <div
          className="container-luxury flex flex-col md:flex-row items-center justify-between gap-3 text-[11px]"
          style={{ color: 'rgba(250, 250, 247, 0.28)' }}
        >
          <span>
            © {new Date().getFullYear()} SHROOQ Business Management LLC. All Rights Reserved. Dubai, U.A.E.
          </span>
          <div className="flex gap-5">
            <button className="hover:text-sage transition-colors">Privacy Policy</button>
            <button className="hover:text-sage transition-colors">Terms of Use</button>
          </div>
          <span>Reg. P.O. Box 235358 | Dubai</span>
        </div>
      </div>
    </footer>
  );
}
