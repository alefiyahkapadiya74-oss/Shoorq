'use client';

import { useEffect, useRef, useState } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Mohammed Al Rashidi',
    title: 'CEO, Al Rashidi Holdings',
    company: 'Real Estate & Investment',
    content:
      'SHROOQ handled our entire Dubai mainland setup flawlessly. From initial consultation to final license, every step was managed with professionalism and precision. Outstanding service.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&q=80&fit=crop&crop=face',
  },
  {
    name: 'Sarah Chen',
    title: 'Founder & Director',
    company: 'TechVentures DMCC',
    content:
      'Setting up our tech company in DMCC Free Zone was seamless with SHROOQ. Their banking concierge service opened our corporate account in record time. Highly recommended.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&q=80&fit=crop&crop=face',
  },
  {
    name: 'James Worthington',
    title: 'Managing Director',
    company: 'Meridian Capital Partners',
    content:
      'The SHROOQ team secured our UAE Golden Visas for the entire founding team within the promised timeline. Their PRO services and attention to detail are exceptional.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&q=80&fit=crop&crop=face',
  },
  {
    name: 'Fatima Al Mansoori',
    title: 'COO',
    company: 'Emirates Design Group',
    content:
      'SHROOQ provided strategic corporate restructuring advice that optimized our tax position significantly. Their expertise in UAE corporate law is unmatched in the market.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&q=80&fit=crop&crop=face',
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      },
      { threshold: 0.2 }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      navigate('next');
    }, 5000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const navigate = (dir: 'prev' | 'next') => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActiveIndex((prev) =>
        dir === 'next'
          ? (prev + 1) % testimonials.length
          : (prev - 1 + testimonials.length) % testimonials.length
      );
      setIsAnimating(false);
    }, 200);
  };

  const active = testimonials[activeIndex];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="section"
      style={{
        background: 'linear-gradient(180deg, #1E3D40 0%, var(--color-teal-dark) 100%)',
      }}
    >
      {/* Decoration */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(ellipse 70% 60% at 50% 100%, rgba(127,174,154,0.12) 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      <div className="container-luxury relative z-10">
        {/* Header */}
        <div ref={titleRef} className="reveal text-center mb-16">
          <div className="section-eyebrow justify-center">Client Stories</div>
          <h2 className="text-h1 text-ivory mb-4">
            Trusted by Dubai&apos;s
            <br />
            <span className="gradient-text-sage">Business Leaders</span>
          </h2>
        </div>

        {/* Main testimonial */}
        <div className="max-w-4xl mx-auto">
          <div
            className="relative rounded-3xl p-10 md:p-14"
            style={{
              background: 'rgba(34, 40, 49, 0.6)',
              border: '1px solid rgba(127, 174, 154, 0.2)',
              backdropFilter: 'blur(24px)',
              transition: 'opacity 0.3s ease',
              opacity: isAnimating ? 0.5 : 1,
            }}
          >
            {/* Quote icon */}
            <div
              className="absolute top-8 right-10 opacity-20"
              style={{ color: 'var(--color-sage)' }}
            >
              <Quote size={80} />
            </div>

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: active.rating }).map((_, i) => (
                <Star key={i} size={18} fill="#7FAE9A" style={{ color: '#7FAE9A' }} />
              ))}
            </div>

            {/* Content */}
            <blockquote
              className="text-xl md:text-2xl font-light leading-relaxed mb-10"
              style={{
                color: 'rgba(250, 250, 247, 0.85)',
                fontStyle: 'italic',
              }}
            >
              &ldquo;{active.content}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-4">
              <img
                src={active.avatar}
                alt={active.name}
                className="w-14 h-14 rounded-full object-cover"
                style={{ border: '2px solid rgba(127, 174, 154, 0.4)' }}
              />
              <div>
                <p className="font-semibold text-ivory">{active.name}</p>
                <p className="text-sm" style={{ color: 'rgba(250, 250, 247, 0.5)' }}>
                  {active.title} · {active.company}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className="transition-all duration-300"
                  style={{
                    width: i === activeIndex ? '24px' : '8px',
                    height: '8px',
                    borderRadius: '4px',
                    background: i === activeIndex ? 'var(--color-sage)' : 'rgba(127,174,154,0.3)',
                  }}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              <button
                onClick={() => navigate('prev')}
                className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{
                  background: 'rgba(127, 174, 154, 0.1)',
                  border: '1px solid rgba(127, 174, 154, 0.25)',
                  color: 'var(--color-sage)',
                }}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => navigate('next')}
                className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{
                  background: 'rgba(127, 174, 154, 0.1)',
                  border: '1px solid rgba(127, 174, 154, 0.25)',
                  color: 'var(--color-sage)',
                }}
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Compact testimonial row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
          {testimonials.map((t, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className="text-left rounded-2xl p-4 transition-all duration-300"
              style={{
                background: i === activeIndex ? 'rgba(127, 174, 154, 0.12)' : 'rgba(34, 40, 49, 0.4)',
                border: `1px solid ${i === activeIndex ? 'rgba(127, 174, 154, 0.3)' : 'rgba(127, 174, 154, 0.1)'}`,
              }}
            >
              <div className="flex items-center gap-3 mb-2">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div>
                  <p className="text-xs font-semibold text-ivory">{t.name.split(' ')[0]}</p>
                  <p className="text-xs" style={{ color: 'rgba(250,250,247,0.4)' }}>{t.company}</p>
                </div>
              </div>
              <p className="text-xs line-clamp-2" style={{ color: 'rgba(250,250,247,0.5)' }}>
                {t.content.slice(0, 60)}...
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
