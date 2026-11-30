'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, MapPin, ChevronDown, MessageCircle } from 'lucide-react';
import ShrooqLogo from '@/components/ui/ShrooqLogo';

const navLinks = [
  { label: 'Home', href: '#hero' },
  {
    label: 'Services',
    href: '#services',
    dropdown: [
      { label: 'Business Setup', href: '#services' },
      { label: 'Corporate Structuring', href: '#services' },
      { label: 'Golden Visa', href: '#services' },
      { label: 'Banking Concierge', href: '#services' },
      { label: 'PRO Services', href: '#services' },
    ],
  },
  { label: 'About SHROOQ', href: '#about' },
  { label: 'Jurisdiction Comparison', href: '#comparison' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileOpen(false);
    setActiveDropdown(null);
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/97142711952?text=Hello%20SHROOQ', '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-[1000] transition-all duration-500"
        style={{
          background: isScrolled
            ? 'rgba(250, 250, 247, 0.94)'
            : 'linear-gradient(180deg, rgba(250,250,247,0.92) 0%, rgba(250,250,247,0.65) 100%)',
          backdropFilter: isScrolled ? 'blur(20px)' : 'blur(10px)',
          borderBottom: isScrolled
            ? '1px solid rgba(47, 93, 98, 0.14)'
            : '1px solid rgba(47, 93, 98, 0.06)',
          boxShadow: isScrolled ? '0 8px 30px rgba(34, 40, 49, 0.06)' : 'none',
          padding: isScrolled ? '0.75rem 0' : '1.25rem 0',
        }}
      >
        <div className="container-luxury flex items-center justify-between">
          {/* Official SHROOQ Brand Logo */}
          <button
            onClick={() => scrollTo('#hero')}
            className="flex items-center gap-3 group text-left"
          >
            <ShrooqLogo variant="dark" size="md" />
          </button>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.dropdown && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  onClick={() => scrollTo(link.href)}
                  className="nav-link flex items-center gap-1 py-1 text-sm font-medium transition-colors"
                >
                  {link.label}
                  {link.dropdown && (
                    <ChevronDown
                      size={14}
                      style={{
                        transform: activeDropdown === link.label ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s ease',
                      }}
                    />
                  )}
                </button>

                {/* Dropdown menu */}
                {link.dropdown && activeDropdown === link.label && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-3 py-2 glass-light rounded-2xl min-w-[220px] shadow-xl"
                    style={{
                      border: '1px solid rgba(47, 93, 98, 0.14)',
                      animation: 'fadeIn 0.2s ease-out',
                    }}
                  >
                    {link.dropdown.map((item) => (
                      <button
                        key={item.label}
                        onClick={() => scrollTo(item.href)}
                        className="block w-full text-left px-5 py-2.5 text-xs font-semibold text-charcoal/80 transition-colors hover:text-teal hover:bg-sage/10"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Direct Authentic Contact Actions */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+97142711952"
              className="hidden xl:flex items-center gap-2 text-xs font-semibold tracking-wider text-teal hover:text-teal-dark transition-colors"
            >
              <Phone size={14} className="text-teal" />
              <span>+971 4 271 1952</span>
            </a>

            <button
              onClick={handleWhatsApp}
              className="btn btn-outline text-xs px-4 py-2 hidden md:inline-flex items-center gap-2"
            >
              <MessageCircle size={15} className="text-emerald-600" />
              <span>WhatsApp Us</span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2 rounded-xl transition-colors"
              style={{
                color: 'var(--color-charcoal)',
                background: 'rgba(47, 93, 98, 0.08)',
                border: '1px solid rgba(47, 93, 98, 0.18)',
              }}
              aria-label="Toggle menu"
            >
              {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-[999] lg:hidden"
          style={{
            background: 'rgba(250, 250, 247, 0.98)',
            backdropFilter: 'blur(24px)',
            animation: 'fadeIn 0.3s ease-out',
          }}
        >
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-teal/10">
              <ShrooqLogo variant="dark" size="sm" />
              <button
                onClick={() => setIsMobileOpen(false)}
                className="p-2 rounded-xl"
                style={{ color: 'var(--color-charcoal)', background: 'rgba(47, 93, 98, 0.08)' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Nav links */}
            <div className="flex-1 flex flex-col items-center justify-center gap-6 px-8">
              {navLinks.map((link, i) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className="text-2xl font-bold text-charcoal transition-colors hover:text-teal"
                  style={{
                    animation: `slideUp 0.4s ease-out ${i * 0.08}s both`,
                  }}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Bottom Contact Details */}
            <div className="p-6 border-t border-teal/15 space-y-3 text-xs text-center">
              <div className="flex items-center justify-center gap-2 text-teal font-semibold">
                <MapPin size={14} />
                <span>P.O. Box: 235358 | Dubai - U.A.E</span>
              </div>
              <div className="flex justify-center gap-4 text-charcoal/80 font-semibold">
                <a href="tel:+97142711952" className="flex items-center gap-1.5 hover:text-teal">
                  <Phone size={14} /> +971 4 271 1952
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
