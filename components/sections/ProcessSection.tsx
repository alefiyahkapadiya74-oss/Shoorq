'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronRight } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Free Consultation',
    subtitle: 'Discovery & Strategy Session',
    description:
      'Begin with a complimentary consultation with our senior advisors. We evaluate your business goals, recommend the optimal UAE jurisdiction, and create a personalized setup roadmap.',
    duration: '1–2 Days',
    details: ['Business goal assessment', 'Jurisdiction recommendation', 'Cost & timeline overview', 'Personalized setup plan'],
    color: '#2F5D62',
  },
  {
    number: '02',
    title: 'Documentation',
    subtitle: 'Preparation & Compliance',
    description:
      'Our expert team handles all document preparation, translation, attestation, and initial submissions — ensuring everything is compliant with UAE regulatory requirements.',
    duration: '3–5 Days',
    details: ['Document collection', 'Legal translation', 'Attestation services', 'Pre-submission review'],
    color: '#5A8A74',
  },
  {
    number: '03',
    title: 'Licensing',
    subtitle: 'Registration & Approval',
    description:
      'We manage your complete license application process with DED, DMCC, or relevant Free Zone authorities — navigating approvals with precision and speed.',
    duration: '5–10 Days',
    details: ['License application', 'Authority submissions', 'Approval tracking', 'License issuance'],
    color: '#C96B7C',
  },
  {
    number: '04',
    title: 'Bank Account',
    subtitle: 'Corporate Banking Setup',
    description:
      'Leverage our established banking relationships to open your corporate account with leading UAE banks. We facilitate the entire KYC process and ensure swift activation.',
    duration: '7–14 Days',
    details: ['Bank selection advisory', 'KYC facilitation', 'Documentation support', 'Account activation'],
    color: '#2F5D62',
  },
  {
    number: '05',
    title: 'Visa Processing',
    subtitle: 'Residency & Immigration',
    description:
      'Complete visa processing for shareholders, employees, and dependents — including UAE Golden Visa applications for eligible investors and entrepreneurs.',
    duration: '7–14 Days',
    details: ['Investor visa', 'Employment visas', 'Golden Visa eligibility', 'Dependent visas'],
    color: '#5A8A74',
  },
];

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="process"
      className="section"
      style={{
        background: 'linear-gradient(180deg, #F3F5F2 0%, var(--color-ivory) 50%, #F3F5F2 100%)',
      }}
    >
      <div className="container-luxury">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: easeEditorial }}
          className="text-center mb-20 max-w-2xl mx-auto"
        >
          <span className="text-[11px] font-bold tracking-[0.24em] uppercase text-teal block mb-3">
            Our Process
          </span>
          <h2 className="text-h1 text-charcoal mb-5">
            Your Business Journey
            <br />
            <span className="gradient-text-teal">Step by Step</span>
          </h2>
          <p className="text-body-xl text-charcoal/70">
            From initial consultation to full operational status — our proven 5-step process
            makes business setup seamless, transparent, and swift.
          </p>
        </motion.div>

        {/* Process steps */}
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Left: Interactive Step List */}
          <div className="flex flex-col gap-0">
            {steps.map((step, i) => {
              const isActive = activeStep === i;
              return (
                <div
                  key={step.number}
                  className={`timeline-step cursor-pointer group transition-all duration-300 ${
                    isActive ? 'active' : ''
                  }`}
                  onClick={() => setActiveStep(i)}
                >
                  <div className={`timeline-num ${isActive ? 'active' : ''}`}>
                    {activeStep > i ? (
                      <CheckCircle2 size={14} style={{ color: 'white' }} />
                    ) : (
                      step.number
                    )}
                  </div>

                  <div
                    className={`transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-65 group-hover:opacity-90'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-1">
                      <h3
                        className="text-h3 transition-colors"
                        style={{ color: isActive ? step.color : 'var(--color-charcoal)' }}
                      >
                        {step.title}
                      </h3>
                      <span
                        className="text-xs px-2.5 py-0.5 rounded-full font-semibold"
                        style={{
                          background: `${step.color}14`,
                          border: `1px solid ${step.color}28`,
                          color: step.color,
                        }}
                      >
                        {step.duration}
                      </span>
                    </div>
                    <p
                      className="text-[11px] font-bold tracking-wider uppercase mb-2"
                      style={{ color: step.color }}
                    >
                      {step.subtitle}
                    </p>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: easeEditorial }}
                          className="text-sm leading-relaxed text-charcoal/70 overflow-hidden"
                        >
                          {step.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Active Step Detail Card with AnimatePresence */}
          <div className="sticky top-32">
            <AnimatePresence mode="wait">
              <motion.div
                key={steps[activeStep].number}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: easeEditorial }}
                className="rounded-3xl overflow-hidden bg-white"
                style={{
                  border: `1px solid ${steps[activeStep].color}30`,
                  boxShadow: `0 24px 50px rgba(34,40,49,0.08)`,
                }}
              >
                {/* Card header */}
                <div
                  className="p-8 pb-6"
                  style={{
                    background: `linear-gradient(135deg, ${steps[activeStep].color}10 0%, transparent 100%)`,
                    borderBottom: `1px solid ${steps[activeStep].color}16`,
                  }}
                >
                  <div
                    className="text-6xl font-black mb-3 font-mono"
                    style={{ color: steps[activeStep].color }}
                  >
                    {steps[activeStep].number}
                  </div>
                  <h3 className="text-h2 text-charcoal mb-2">{steps[activeStep].title}</h3>
                  <p className="text-body-lg text-charcoal/72">
                    {steps[activeStep].description}
                  </p>
                </div>

                {/* Checklist */}
                <div className="p-8 pt-6">
                  <p
                    className="text-label mb-4"
                    style={{ color: steps[activeStep].color }}
                  >
                    What&apos;s included:
                  </p>
                  <ul className="flex flex-col gap-3">
                    {steps[activeStep].details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-center gap-3 text-sm text-charcoal/85 font-medium"
                      >
                        <ChevronRight
                          size={16}
                          style={{ color: steps[activeStep].color, flexShrink: 0 }}
                        />
                        {detail}
                      </li>
                    ))}
                  </ul>

                  <div
                    className="mt-6 px-4 py-3 rounded-xl flex items-center justify-between"
                    style={{
                      background: `${steps[activeStep].color}10`,
                      border: `1px solid ${steps[activeStep].color}22`,
                    }}
                  >
                    <span
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: steps[activeStep].color }}
                    >
                      Estimated Timeline
                    </span>
                    <span
                      className="text-sm font-extrabold"
                      style={{ color: steps[activeStep].color }}
                    >
                      {steps[activeStep].duration}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Step Navigation */}
            <div className="flex justify-between mt-4">
              <button
                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                disabled={activeStep === 0}
                className="text-xs font-semibold px-4 py-2 rounded-full disabled:opacity-30 transition-all bg-white border border-teal/20 text-teal hover:bg-teal hover:text-ivory"
              >
                ← Previous
              </button>
              <button
                onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                disabled={activeStep === steps.length - 1}
                className="text-xs font-semibold px-4 py-2 rounded-full disabled:opacity-30 transition-all bg-white border border-teal/20 text-teal hover:bg-teal hover:text-ivory"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
