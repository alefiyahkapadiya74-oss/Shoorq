---
quick_id: 261130-hkk
slug: switch-website-theme-to-light-warm-ivory
type: quick
status: planned
created: 2026-11-30
---

# Quick Plan: Switch Website Theme to Light Warm Ivory Aesthetic

## Objective
Transform the SHROOQ Business Management LLC website from a dark Charcoal theme to a cohesive, high-contrast, luxury **Warm Ivory (`#FAFAF7`)** light aesthetic using the official brand palette (`#FAFAF7` Warm Ivory, `#222831` Charcoal ink, `#2F5D62` Deep Teal, `#7FAE9A` Sage Green, `#C96B7C` Rose Accent).

## Tasks

### Task 1: Update Global Design Tokens & Base Styles (`app/globals.css`, `app/page.tsx`)
- Switch `body` background to `var(--color-ivory)` (`#FAFAF7`) and default text/headings (`h1..h6`) to `var(--color-charcoal)` (`#222831`).
- Update `.text-muted`, `.text-muted-strong`, `.nav-link`, `.input-luxury`, `.label-luxury`, `.card-luxury`, `.glass`, `.glass-dark` / `.glass-light`, `.btn-ghost`, `.btn-outline`, `.section-eyebrow`, scrollbar, and `.loading-screen` for crisp light-mode contrast.
- Add missing `.gradient-text-teal` utility used by `ServicesSection` and `ComparisonTool`.
- Update `app/page.tsx` root container from `bg-charcoal text-ivory` to `bg-ivory text-charcoal`.

### Task 2: Convert Dark Sections & UI Chrome to Light Aesthetic
- `components/layout/Navigation.tsx`: Warm Ivory frosted glass navbar (`rgba(250, 250, 247, 0.92)`), `ShrooqLogo variant="dark"`, dark Charcoal/Teal nav links, light dropdown & mobile drawer.
- `components/sections/HeroSection.tsx`: Warm Ivory & soft Sage/Teal editorial gradient background, Charcoal/Deep Teal headlines, high-contrast subtitle & CTAs, and crisp visual showcase card.
- `components/sections/AboutSection.tsx`: Warm Ivory canvas, Charcoal headings, high-contrast body text, light glass floating badges.
- `components/sections/ProcessSection.tsx`: Warm Ivory canvas, Charcoal headings, high-contrast timeline steps and detail card.
- `components/sections/FAQSection.tsx`: Warm Ivory canvas (`bg-ivory text-charcoal`), high-contrast search input, category pills, and accordion items.
- `components/sections/ContactSection.tsx`: Warm Ivory canvas, `ShrooqLogo variant="dark"`, high-contrast form inputs and contact cards.
- `components/layout/Footer.tsx`: Soft Ivory-Dark (`#F0F0E8`) / subtle Teal-tinted editorial footer with `ShrooqLogo variant="dark"` and Charcoal/Teal text.
- `components/tools/ComparisonTool.tsx`: Deepen status badge colors (`text-emerald-700`, `text-amber-700`) for WCAG contrast on Warm Ivory.
- `components/ui/LoadingScreen.tsx` & `components/ui/ConsultationModal.tsx`: Light Warm Ivory loading screen and modal surface with Charcoal text and crisp borders.

### Task 3: Verify Build & Update GSD State
- Run `npm run build` to ensure zero TypeScript/Next.js build errors.
- Create `261130-hkk-SUMMARY.md` and update `.planning/STATE.md`.
