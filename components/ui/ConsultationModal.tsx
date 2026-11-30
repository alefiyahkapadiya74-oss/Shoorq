'use client';

import { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Mail, Phone, Building, CheckCircle2, ShieldCheck } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledSummary?: string;
}

export default function ConsultationModal({ isOpen, onClose, prefilledSummary }: ConsultationModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'Business Setup',
    preferredDate: '',
    preferredTime: '10:00 AM (GST)',
    message: '',
  });

  useEffect(() => {
    if (prefilledSummary) {
      setFormData((prev) => ({
        ...prev,
        message: `Calculated Estimate: ${prefilledSummary}`,
      }));
    }
  }, [prefilledSummary]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/50 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl glass-light rounded-3xl border border-teal/20 p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-sage/15 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-teal/10 border border-teal/20 text-teal hover:bg-teal hover:text-ivory transition-all flex items-center justify-center"
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div className="text-center py-12 space-y-4">
            <div className="w-16 h-16 rounded-full bg-sage/20 border border-teal/30 text-teal flex items-center justify-center mx-auto">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="text-2xl font-bold text-charcoal">Consultation Confirmed</h3>
            <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
              Thank you, <span className="text-teal font-bold">{formData.name}</span>. A senior SHROOQ corporate advisor has been assigned and will contact you via WhatsApp and email shortly.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="btn btn-primary btn-md mx-auto mt-4"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <div className="section-eyebrow">Direct Advisory Access</div>
              <h3 className="text-2xl font-bold text-charcoal mt-1">Book Free Consultation</h3>
              <p className="text-xs text-muted mt-1">
                Speak directly with a senior Dubai business setup specialist. Confidential & Zero Obligation.
              </p>
            </div>

            {/* Form Fields */}
            <div className="space-y-4 text-xs">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-charcoal/75 mb-1 font-semibold">Full Name *</label>
                  <div className="relative">
                    <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-teal/60" />
                    <input
                      type="text"
                      required
                      placeholder="Sheikh Mohammed"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-teal/20 rounded-xl py-2.5 pl-9 pr-3 text-charcoal focus:outline-none focus:border-teal"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-charcoal/75 mb-1 font-semibold">Email Address *</label>
                  <div className="relative">
                    <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-teal/60" />
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-teal/20 rounded-xl py-2.5 pl-9 pr-3 text-charcoal focus:outline-none focus:border-teal"
                    />
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-charcoal/75 mb-1 font-semibold">Phone / WhatsApp *</label>
                  <div className="relative">
                    <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-teal/60" />
                    <input
                      type="tel"
                      required
                      placeholder="+971 50 123 4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-teal/20 rounded-xl py-2.5 pl-9 pr-3 text-charcoal focus:outline-none focus:border-teal"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-charcoal/75 mb-1 font-semibold">Service Focus</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-white border border-teal/20 rounded-xl py-2.5 px-3 text-charcoal focus:outline-none focus:border-teal"
                  >
                    <option value="Business Setup">Business Setup & Licensing</option>
                    <option value="Golden Visa">UAE Golden Visa</option>
                    <option value="Corporate Banking">Banking Concierge</option>
                    <option value="Tax & Compliance">Corporate Tax & Legal</option>
                    <option value="Family Office">Family Office Advisory</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-charcoal/75 mb-1 font-semibold">Preferred Date</label>
                  <div className="relative">
                    <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-teal/60" />
                    <input
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full bg-white border border-teal/20 rounded-xl py-2.5 pl-9 pr-3 text-charcoal focus:outline-none focus:border-teal"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-charcoal/75 mb-1 font-semibold">Preferred Time (GST)</label>
                  <div className="relative">
                    <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-teal/60" />
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full bg-white border border-teal/20 rounded-xl py-2.5 pl-9 pr-3 text-charcoal focus:outline-none focus:border-teal"
                    >
                      <option value="10:00 AM (GST)">10:00 AM GST</option>
                      <option value="02:00 PM (GST)">02:00 PM GST</option>
                      <option value="05:00 PM (GST)">05:00 PM GST</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-charcoal/75 mb-1 font-semibold">Requirement Details / Notes</label>
                <textarea
                  rows={3}
                  placeholder="Share details about your business activity or questions..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white border border-teal/20 rounded-xl p-3 text-charcoal focus:outline-none focus:border-teal"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-emerald-700 font-medium">
              <ShieldCheck size={14} />
              <span>Strict Privacy Policy · NDAs signed upon request</span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn btn-primary btn-xl justify-center magnetic-btn"
            >
              {loading ? 'Confirming Appointment...' : 'Confirm Advisory Session'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
