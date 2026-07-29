'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ChevronRight } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Free Consultation',
    subtitle: 'Discovery & Strategy Session',
    description:
      'Begin with a complimentary consultation with our senior advisors. We\'ll understand your business goals, evaluate the optimal UAE jurisdiction, and create a personalized setup roadmap.',
    duration: '1–2 Days',
    details: ['Business goal assessment', 'Jurisdiction recommendation', 'Cost & timeline overview', 'Personalized setup plan'],
    color: '#7FAE9A',
  },
  {
    number: '02',
    title: 'Documentation',
    subtitle: 'Preparation & Compliance',
    description:
      'Our expert team handles all document preparation, translation, attestation, and initial submissions. We ensure everything is perfectly compliant with UAE regulatory requirements.',
    duration: '3–5 Days',
    details: ['Document collection', 'Legal translation', 'Attestation services', 'Pre-submission review'],
    color: '#2F5D62',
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
      'Leverage our established banking relationships to open your corporate account with premium UAE banks. We facilitate the entire KYC process and ensure swift activation.',
    duration: '7–14 Days',
    details: ['Bank selection advisory', 'KYC facilitation', 'Documentation support', 'Account activation'],
    color: '#7FAE9A',
  },
  {
    number: '05',
    title: 'Visa Processing',
    subtitle: 'Residency & Immigration',
    description:
      'Complete visa processing for shareholders, employees, and dependents. Including UAE Golden Visa applications for eligible investors and entrepreneurs.',
    duration: '7–14 Days',
    details: ['Investor visa', 'Employment visas', 'Golden Visa eligibility', 'Dependent visas'],
    color: '#2F5D62',
  },
];

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = stepsRef.current.map((el, i) => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveStep(i);
          }
        },
        { threshold: 0.6, rootMargin: '-20% 0px -40% 0px' }
      );
      obs.observe(el);
      return obs;
    });

    return () => observers.forEach((obs) => obs?.disconnect());
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="section"
      style={{
        background: 'linear-gradient(180deg, var(--color-charcoal) 0%, #1a2830 50%, var(--color-charcoal) 100%)',
      }}
    >
      <div className="container-luxury">
        {/* Header */}
        <div className="text-center mb-20 max-w-2xl mx-auto reveal">
          <div className="section-eyebrow justify-center">Our Process</div>
          <h2 className="text-h1 text-ivory mb-6">
            Your Business Journey
            <br />
            <span className="gradient-text-sage">Step by Step</span>
          </h2>
          <p className="text-body-xl" style={{ color: 'rgba(250, 250, 247, 0.55)' }}>
            From initial consultation to full operational status — our proven 5-step process 
            makes business setup seamless, transparent, and swift.
          </p>
        </div>

        {/* Process steps */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: step list */}
          <div className="flex flex-col gap-0">
            {steps.map((step, i) => (
              <div
                key={step.number}
                ref={(el) => { stepsRef.current[i] = el; }}
                className={`timeline-step cursor-pointer group transition-all duration-400 ${activeStep === i ? 'active' : ''}`}
                onClick={() => setActiveStep(i)}
              >
                <div className={`timeline-num ${activeStep === i ? 'active' : ''}`}>
                  {activeStep > i ? (
                    <CheckCircle2 size={14} style={{ color: 'white' }} />
                  ) : (
                    step.number
                  )}
                </div>

                <div
                  className={`transition-all duration-400 ${activeStep === i ? 'opacity-100' : 'opacity-55 group-hover:opacity-80'}`}
                >
                  <div className="flex items-center gap-3 mb-1">
                    <h3
                      className="text-h3"
                      style={{ color: activeStep === i ? step.color : 'var(--color-ivory)' }}
                    >
                      {step.title}
                    </h3>
                    <span
                      className="text-xs px-2.5 py-1 rounded-full font-medium"
                      style={{
                        background: `${step.color}15`,
                        border: `1px solid ${step.color}30`,
                        color: step.color,
                      }}
                    >
                      {step.duration}
                    </span>
                  </div>
                  <p className="text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: step.color }}>
                    {step.subtitle}
                  </p>
                  {activeStep === i && (
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(250, 250, 247, 0.6)', animation: 'slideUp 0.4s ease-out' }}>
                      {step.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right: active step detail card */}
          <div className="sticky top-32">
            <div
              className="rounded-3xl overflow-hidden"
              style={{
                background: 'rgba(57, 62, 70, 0.4)',
                border: `1px solid ${steps[activeStep].color}30`,
                backdropFilter: 'blur(20px)',
                boxShadow: `0 30px 60px rgba(0,0,0,0.3), 0 0 40px ${steps[activeStep].color}10`,
                transition: 'border-color 0.4s ease, box-shadow 0.4s ease',
              }}
            >
              {/* Card header */}
              <div
                className="p-8 pb-6"
                style={{
                  background: `linear-gradient(135deg, ${steps[activeStep].color}15 0%, transparent 100%)`,
                  borderBottom: `1px solid ${steps[activeStep].color}15`,
                  transition: 'background 0.4s ease',
                }}
              >
                <div
                  className="text-7xl font-black mb-4"
                  style={{
                    background: `linear-gradient(135deg, ${steps[activeStep].color} 0%, rgba(250,250,247,0.3) 100%)`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {steps[activeStep].number}
                </div>
                <h3 className="text-h2 text-ivory mb-2">{steps[activeStep].title}</h3>
                <p className="text-body-lg" style={{ color: 'rgba(250, 250, 247, 0.6)' }}>
                  {steps[activeStep].description}
                </p>
              </div>

              {/* Checklist */}
              <div className="p-8 pt-6">
                <p
                  className="text-label mb-4"
                  style={{ color: `${steps[activeStep].color}` }}
                >
                  What&apos;s included:
                </p>
                <ul className="flex flex-col gap-3">
                  {steps[activeStep].details.map((detail, i) => (
                    <li
                      key={detail}
                      className="flex items-center gap-3 text-sm"
                      style={{
                        color: 'rgba(250, 250, 247, 0.75)',
                        animation: `slideUp 0.3s ease-out ${i * 0.07}s both`,
                      }}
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
                  className="mt-6 px-4 py-3 rounded-xl flex items-center gap-3"
                  style={{
                    background: `${steps[activeStep].color}10`,
                    border: `1px solid ${steps[activeStep].color}20`,
                  }}
                >
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: steps[activeStep].color }} />
                  <span className="text-sm font-medium" style={{ color: steps[activeStep].color }}>
                    Est. Timeline: {steps[activeStep].duration}
                  </span>
                </div>
              </div>
            </div>

            {/* Navigate steps */}
            <div className="flex justify-between mt-4">
              <button
                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                disabled={activeStep === 0}
                className="text-xs font-semibold px-4 py-2 rounded-full disabled:opacity-30 transition-all"
                style={{
                  background: 'rgba(127, 174, 154, 0.1)',
                  border: '1px solid rgba(127, 174, 154, 0.2)',
                  color: 'var(--color-sage)',
                }}
              >
                ← Previous
              </button>
              <button
                onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                disabled={activeStep === steps.length - 1}
                className="text-xs font-semibold px-4 py-2 rounded-full disabled:opacity-30 transition-all"
                style={{
                  background: 'rgba(127, 174, 154, 0.1)',
                  border: '1px solid rgba(127, 174, 154, 0.2)',
                  color: 'var(--color-sage)',
                }}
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
