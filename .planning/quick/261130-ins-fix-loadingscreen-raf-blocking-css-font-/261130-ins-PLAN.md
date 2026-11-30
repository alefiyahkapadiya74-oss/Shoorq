---
quick_id: 261130-ins
slug: fix-loadingscreen-raf-blocking-css-font-
type: quick
status: planned
created: 2026-11-30
---

# Quick Plan: Fix Client Loading & Hydration Issues

1. Remove redundant `@import` Google Fonts rule in `app/globals.css` (`next/font/google` in `app/layout.tsx` already handles font loading).
2. Add guaranteed fallback timer to `LoadingScreen.tsx` so it never hangs if `requestAnimationFrame` is throttled.
3. Replace `useScroll({ target: sectionRef })` with `useScroll()` in `HeroSection.tsx` to avoid React 19 ref hydration issues.
4. Fix `CustomCursor.tsx` `useEffect` dependency array (`[]`) to prevent listener thrashing.
5. Update `next.config.js` from `images.domains` to `images.remotePatterns`.
6. Restart `npm run dev` and verify HTTP 200.
