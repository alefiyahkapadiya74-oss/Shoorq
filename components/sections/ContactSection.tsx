'use client';

import { useEffect, useRef, useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Navigation as NavIcon,
  ExternalLink,
  MessageCircle,
  Building2,
} from 'lucide-react';
import ShrooqLogo from '@/components/ui/ShrooqLogo';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Office Registered Address',
    value: 'Level 14, Boulevard Plaza Tower 1\nDowntown Dubai, UAE\nP.O. Box: 235358',
    color: '#7FAE9A',
  },
  {
    icon: Phone,
    label: 'Phone & Direct Line',
    value: '+971 4 271 1952',
    color: '#2F5D62',
    href: 'tel:+97142711952',
  },
  {
    icon: Clock,
    label: 'Official Business Hours',
    value: 'Monday – Friday: 9:00 AM – 6:00 PM\nSaturday: 10:00 AM – 3:00 PM',
    color: '#7FAE9A',
  },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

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
    return () => observer.disconnect();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSubmitting(false);
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    window.open(
      'https://wa.me/97142711952?text=Hello%20SHROOQ%2C%20I%20would%20like%20to%20schedule%20a%20consultation.',
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #F3F5F2 0%, var(--color-ivory) 100%)' }}
    >
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse 70% 60% at 50% 100%, rgba(127,174,154,0.16) 0%, transparent 70%)`,
        }}
      />

      <div className="container-luxury relative z-10">
        {/* Header with Official SHROOQ Logo */}
        <div ref={titleRef} className="reveal text-center mb-16 space-y-4">
          <div className="flex justify-center mb-4">
            <ShrooqLogo variant="dark" size="lg" />
          </div>
          <div className="section-eyebrow justify-center">
            <Building2 size={14} className="text-teal" />
            <span>Connect With Our Dubai Advisory Office</span>
          </div>
          <h2 className="text-h1 text-charcoal">
            Start Your Business
            <br />
            <span className="gradient-text-rose">Journey In Dubai Today</span>
          </h2>
          <p
            className="text-body-xl mx-auto"
            style={{ color: 'rgba(34, 40, 49, 0.7)', maxWidth: '48ch' }}
          >
            Speak directly with a senior SHROOQ corporate advisor. Initial consultations are complimentary and completely confidential.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Column: Contact Cards & Office Map (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Contact details list */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl p-5 reveal group"
                    style={{
                      background: 'rgba(255, 255, 255, 0.9)',
                      border: '1px solid rgba(47, 93, 98, 0.14)',
                      boxShadow: '0 6px 24px rgba(34, 40, 49, 0.05)',
                      backdropFilter: 'blur(20px)',
                    }}
                  >
                    <div className="flex gap-4 items-start">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                        style={{
                          background: `${item.color}18`,
                          border: `1px solid ${item.color}35`,
                        }}
                      >
                        <Icon size={18} style={{ color: item.color }} />
                      </div>
                      <div>
                        <p
                          className="text-[11px] font-bold uppercase tracking-wider mb-1"
                          style={{ color: item.color }}
                        >
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-sm leading-relaxed hover:text-teal transition-colors whitespace-pre-line font-medium text-charcoal"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm leading-relaxed whitespace-pre-line font-medium text-charcoal">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* WhatsApp Direct Concierge CTA */}
            <button
              onClick={handleWhatsApp}
              className="btn btn-primary w-full justify-center btn-lg gap-2.5 font-bold"
              style={{
                background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
                boxShadow: '0 10px 30px rgba(37, 211, 102, 0.25)',
                color: 'white',
              }}
            >
              <MessageCircle size={20} />
              <span>Chat Directly on WhatsApp</span>
            </button>

            {/* Interactive Location Card / Map Showcase */}
            <div
              className="rounded-2xl p-5 space-y-3 relative overflow-hidden"
              style={{
                background: 'rgba(255, 255, 255, 0.9)',
                border: '1px solid rgba(47, 93, 98, 0.16)',
                boxShadow: '0 6px 24px rgba(34, 40, 49, 0.05)',
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-charcoal">
                  <NavIcon size={16} className="text-teal" />
                  <span>Downtown Dubai Headquarters</span>
                </div>
                <a
                  href="https://maps.google.com/?q=Boulevard+Plaza+Tower+1+Downtown+Dubai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-teal hover:underline flex items-center gap-1 font-semibold"
                >
                  View Google Maps <ExternalLink size={12} />
                </a>
              </div>

              {/* Styled Map Graphic Visual */}
              <div className="relative h-[140px] rounded-xl overflow-hidden border border-teal/20 group">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80&auto=format&fit=crop')`,
                    filter: 'contrast(1.05) brightness(0.75)',
                  }}
                />
                <div className="absolute inset-0 bg-teal/30 mix-blend-multiply" />

                {/* Map Pin Overlay */}
                <div className="absolute inset-0 flex items-center justify-center flex-col gap-1.5">
                  <div className="w-10 h-10 rounded-full bg-ivory text-teal flex items-center justify-center shadow-xl border border-teal/20 transition-transform duration-300 group-hover:scale-110">
                    <Building2 size={18} />
                  </div>
                  <span className="text-[11px] font-bold text-charcoal bg-ivory/95 px-3 py-1 rounded-full border border-teal/30 backdrop-blur-md shadow">
                    Boulevard Plaza Tower 1, Downtown Dubai
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Free Consultation Form (7 cols) */}
          <div className="lg:col-span-7">
            <div
              className="rounded-3xl p-8 md:p-10 h-full flex flex-col justify-between"
              style={{
                background: 'rgba(255, 255, 255, 0.94)',
                border: '1px solid rgba(47, 93, 98, 0.14)',
                boxShadow: '0 20px 50px rgba(34, 40, 49, 0.07)',
                backdropFilter: 'blur(24px)',
              }}
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center gap-6 py-16 my-auto">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center"
                    style={{
                      background: 'rgba(127, 174, 154, 0.18)',
                      border: '2px solid rgba(47, 93, 98, 0.35)',
                    }}
                  >
                    <CheckCircle2 size={40} style={{ color: 'var(--color-teal)' }} />
                  </div>
                  <div>
                    <h3 className="text-h3 text-charcoal mb-3">Message Received</h3>
                    <p
                      className="text-body-lg"
                      style={{ color: 'rgba(34, 40, 49, 0.72)' }}
                    >
                      Thank you for contacting SHROOQ Business Management. A senior
                      advisor will contact you within 2 business hours.
                    </p>
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn btn-secondary"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <h3 className="text-h3 text-charcoal mb-1">
                      Schedule a Free Consultation
                    </h3>
                    <p
                      className="text-xs"
                      style={{ color: 'rgba(34, 40, 49, 0.62)' }}
                    >
                      Fill in your details below and our team will get back to you promptly.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="label-luxury">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="input-luxury"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="label-luxury">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="input-luxury"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="label-luxury">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+971 XX XXX XXXX"
                        className="input-luxury"
                      />
                    </div>
                    <div>
                      <label htmlFor="service" className="label-luxury">
                        Service Interested In *
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="input-luxury"
                      >
                        <option value="">Select a service</option>
                        <option value="business-setup">
                          Business Setup & Licensing
                        </option>
                        <option value="corporate">Corporate Structuring</option>
                        <option value="golden-visa">UAE Golden Visa</option>
                        <option value="banking">Banking Concierge</option>
                        <option value="family-office">Family Office Services</option>
                        <option value="compliance">Compliance & Legal</option>
                        <option value="other">Other Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="label-luxury">
                      Message / Requirements
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your business goals and requirements..."
                      className="input-luxury resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-primary btn-lg w-full justify-center"
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Request Complimentary Consultation
                      </>
                    )}
                  </button>

                  <p
                    className="text-xs text-center"
                    style={{ color: 'rgba(250, 250, 247, 0.4)' }}
                  >
                    Your information is protected by non-disclosure agreements. We respond within 2 business hours.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
