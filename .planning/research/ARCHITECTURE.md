# Architecture & Component Structure

## Component Architecture

```
app/
├── layout.tsx            # Global layout with font providers & smooth scroll container
├── page.tsx              # Main high-impact corporate landing page
├── globals.css           # Design tokens, keyframes, glassmorphism utilities
components/
├── header/               # Navigation, brand logo, mobile menu drawer
├── hero/                 # Hero section, luxury motion background, CTA buttons
├── services/             # Interactive service showcases & modal details
├── calculator/           # Interactive Dubai License Cost Estimator
├── comparison/           # Free Zone vs. Mainland comparison matrix
├── trust/                # Stats counters, client testimonials, achievements
├── contact/              # Consultation booking form, office map, WhatsApp concierge
└── ui/                   # Reusable UI primitives (Buttons, Cards, Modals, Inputs)
```

## Recommended Implementation Sequence

1. **Phase 1: Design System & Core Foundation**: Tailwind config, color tokens (#7FAE9A, #2F5D62, #FAFAF7, #222831, #C96B7C), typography, glassmorphism utilities, layout shell.
2. **Phase 2: Header Navigation & Cinematic Hero Section**: Sticky header, logo integration, hero section with smooth entry animations.
3. **Phase 3: Core Service Portfolio & Interactive Comparison Grid**: Interactive service cards, Free Zone vs. Mainland matrix.
4. **Phase 4: Dubai Setup Fee Estimator & Cost Calculator**: Multi-step license calculator with dynamic price calculation and instant lead submission.
5. **Phase 5: Trust Indicators, Testimonials & Instant Consultation Booking**: Stats counter, client reviews, booking modal, office location map, WhatsApp widget.
6. **Phase 6: GSAP ScrollTrigger Polish, Micro-Animations & Optimization**: Fluid motion tuning, performance optimization, SEO meta tags, mobile touch testing.
