---
quick_id: 261130-hra
slug: remove-company-logo-emblem-and-elevate-w
status: complete
completed: 2026-11-30
---

# Quick Task Summary: Remove Company Logo Emblem & Elevate Editorial Design + Animations

## Changes Implemented
- **Removed Logo Emblem (`components/ui/ShrooqLogo.tsx`)**: Replaced the SVG rose/leaves emblem with a minimal editorial typographic wordmark (`SHROOQ` + vertical hairline + `شروق` + `BUSINESS MANAGEMENT LLC`).
- **Editorial Curtain Loader (`components/ui/LoadingScreen.tsx`)**: Replaced the boxy orb/progress card with a fast (950ms) Framer Motion upward curtain wipe.
- **Hero & Jurisdiction Marquee (`components/sections/HeroSection.tsx`, `app/globals.css`)**: Added masked line-by-line Framer Motion headline reveal, scroll-linked parallax (`useScroll` + `useTransform`), `AnimatePresence` image showcase crossfade, authority metrics row, and an infinite horizontal UAE jurisdiction marquee.
- **Motion-Choreographed Sections (`ServicesSection.tsx`, `AboutSection.tsx`, `ProcessSection.tsx`)**: Added Framer Motion `whileInView` staggered reveals, numbered `01`–`06` editorial service cards, and `AnimatePresence` step transitions in `ProcessSection`.
- **Interactive Cost Calculator (`components/tools/CostCalculator.tsx`, `app/page.tsx`)**: Converted `CostCalculator` to the Warm Ivory light aesthetic (replacing emojis with Lucide icons) and wired it into `app/page.tsx` with `ConsultationModal` prefill.
- **Contact Polish (`components/sections/ContactSection.tsx`)**: Replaced the `animate-bounce` map pin with a clean static architectural marker.

## Verification
- `npx tsc --noEmit` exited with code 0.
