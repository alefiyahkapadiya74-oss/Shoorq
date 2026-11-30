---
quick_id: 261130-hra
slug: remove-company-logo-emblem-and-elevate-w
type: quick
status: planned
created: 2026-11-30
---

# Quick Plan: Remove Company Logo Emblem & Elevate Editorial Design + Animations

## Objective
Remove the SVG company logo emblem and transform the site from generic template styling into a bespoke, agency-crafted luxury corporate advisory experience using Framer Motion choreography, editorial typography, and interactive tools.

## Tasks
1. **Typographic Wordmark & Curtain Loader (`ShrooqLogo.tsx`, `LoadingScreen.tsx`)**:
   - Remove SVG emblem from `ShrooqLogo`; render clean editorial typographic wordmark.
   - Replace boxy loading card with a fast, smooth Framer Motion upward curtain wipe.
2. **Editorial Hero & Jurisdiction Marquee (`HeroSection.tsx`, `globals.css`)**:
   - Masked line-by-line Framer Motion headline reveal, `AnimatePresence` image showcase crossfade, and an infinite horizontal UAE jurisdiction marquee.
3. **Motion-Choreographed Sections (`AboutSection.tsx`, `ServicesSection.tsx`, `ProcessSection.tsx`)**:
   - Framer Motion `whileInView` staggered reveals, numbered `01`–`06` editorial service cards, and `AnimatePresence` step transitions in `ProcessSection`.
4. **Interactive Cost Estimator & Polish (`CostCalculator.tsx`, `ContactSection.tsx`, `app/page.tsx`)**:
   - Convert `CostCalculator` to Warm Ivory light aesthetic (replacing emojis with Lucide icons) and wire it into `app/page.tsx` with `ConsultationModal` prefill.
   - Remove `animate-bounce` pin in `ContactSection` and polish transitions.
5. **Verify & Update State**:
   - Run `npx tsc --noEmit`, write `261130-hra-SUMMARY.md`, and update `.planning/STATE.md`.
