'use client';

import { useState } from 'react';
import { HelpCircle, ChevronDown, Search, MessageSquare, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
  id: string;
  category: 'setup' | 'visa' | 'banking' | 'tax';
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    id: '1',
    category: 'setup',
    question: 'How long does company formation take in Dubai with SHROOQ?',
    answer:
      'With SHROOQ expedited concierge service, Free Zone trade licenses can be issued within 24 to 48 hours. Mainland company incorporation typically takes 3 to 5 business days including initial approvals, trade name reservation, and Memorandum of Association (MOA) notarization.',
  },
  {
    id: '2',
    category: 'setup',
    question: 'Is 100% foreign ownership allowed for companies in Dubai?',
    answer:
      'Yes, absolutely. Under UAE FDI legislation, 100% foreign ownership is guaranteed across all UAE Free Zones and now extends to over 1,000 commercial and industrial mainland activities without requiring a local UAE national sponsor.',
  },
  {
    id: '3',
    category: 'visa',
    question: 'What are the eligibility requirements for the 10-Year UAE Golden Visa?',
    answer:
      'The 10-Year UAE Golden Visa is granted to real estate investors (property valued at AED 2M+), corporate investors, high-earning executives (monthly salary AED 30,000+), tech entrepreneurs, PhD holders, and outstanding specialized talents. SHROOQ handles end-to-end nomination and residency endorsement.',
  },
  {
    id: '4',
    category: 'banking',
    question: 'How does SHROOQ guarantee corporate bank account opening?',
    answer:
      'Our team maintains senior concierge relationships with leading UAE tier-1 banks (Emirates NBD, Mashreq, FAB, CBD, RAKBANK, Wio). We pre-audit your business profile, proof of funds, and business plan to match bank compliance criteria before submission, guaranteeing high-success approvals.',
  },
  {
    id: '5',
    category: 'tax',
    question: 'How does UAE Corporate Tax apply to newly formed businesses?',
    answer:
      'UAE Corporate Tax is levied at 9% on taxable net profits exceeding AED 375,000 (~$102,000 USD). Qualifying Free Zone entities benefiting from international trade enjoy 0% Corporate Tax. SHROOQ provides full corporate tax registration, audit compliance, and structuring.',
  },
  {
    id: '6',
    category: 'setup',
    question: 'Do I need to live or reside in Dubai to maintain my company?',
    answer:
      'No. You can manage your Dubai business remotely from anywhere in the world. However, maintaining your UAE residency visa requires entering the UAE at least once every 180 days (or once every 2 years for Golden Visa holders).',
  },
  {
    id: '7',
    category: 'banking',
    question: 'Can remote non-residents open a UAE bank account?',
    answer:
      'Yes, non-resident personal bank accounts and corporate accounts for UAE entities can be established. SHROOQ arranges express video verification and biometric appointments during your short visit to Dubai.',
  },
  {
    id: '8',
    category: 'visa',
    question: 'Can I sponsor my family members and domestic staff on my visa?',
    answer:
      'Yes. Once your investor residency visa or Golden Visa is processed, you can sponsor your spouse, children, parents, and domestic employees with unlimited visa allocations.',
  },
];

export default function FAQSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openId, setOpenId] = useState<string | null>('1');

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'setup', label: 'Business Setup' },
    { id: 'visa', label: 'Golden Visa' },
    { id: 'banking', label: 'Banking Concierge' },
    { id: 'tax', label: 'Tax & Compliance' },
  ];

  return (
    <section id="faq" className="py-24 relative overflow-hidden bg-ivory text-charcoal">
      <div className="container-luxury relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="section-eyebrow justify-center">
            <HelpCircle size={14} className="text-teal" />
            <span>Clarity & Guidance</span>
          </div>
          <h2 className="text-h2 text-charcoal">
            Frequently Asked <br />
            <span className="gradient-text-teal">Questions</span>
          </h2>
          <p className="text-body-lg text-muted">
            Everything you need to know about starting, structuring, and growing your business in Dubai.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="max-w-4xl mx-auto mb-12 space-y-6">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-teal/60" size={18} />
            <input
              type="text"
              placeholder="Search by topic (e.g. Golden Visa, corporate tax, bank account)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-teal/20 rounded-2xl py-3.5 pl-12 pr-4 text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:border-teal transition-colors shadow-sm"
            />
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-teal text-ivory shadow-md'
                    : 'bg-white text-charcoal/70 border border-teal/15 hover:border-teal/35 hover:text-teal'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion list */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 glass-light rounded-2xl border border-teal/15">
              <p className="text-muted text-sm">No matching questions found for &quot;{searchQuery}&quot;.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="mt-3 text-xs font-semibold text-teal hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="glass-light rounded-2xl border border-teal/15 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-sage/10 transition-colors"
                  >
                    <span className="font-bold text-base text-charcoal">{faq.question}</span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center bg-teal/10 border border-teal/20 text-teal transition-transform duration-300 flex-shrink-0 ${
                        isOpen ? 'rotate-180 bg-teal text-ivory' : ''
                      }`}
                    >
                      <ChevronDown size={16} />
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-6 pt-2 text-sm text-charcoal/75 leading-relaxed border-t border-teal/10">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>

        {/* CTA prompt */}
        <div className="mt-16 text-center max-w-xl mx-auto glass-light p-8 rounded-3xl border border-teal/20 space-y-4">
          <MessageSquare className="w-8 h-8 text-teal mx-auto" />
          <h3 className="text-xl font-bold text-charcoal">Have a specific custom requirement?</h3>
          <p className="text-xs text-muted leading-relaxed">
            Our Dubai corporate advisors are available right now for a confidential strategy call.
          </p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn btn-primary btn-md mx-auto inline-flex items-center gap-2"
          >
            <span>Ask an Advisor</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
