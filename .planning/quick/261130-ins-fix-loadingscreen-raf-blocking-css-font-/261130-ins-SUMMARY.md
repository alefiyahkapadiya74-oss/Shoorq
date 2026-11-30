---
quick_id: 261130-ins
slug: fix-loadingscreen-raf-blocking-css-font-
status: complete
completed: 2026-11-30
---

# Quick Task Summary: Fix Client Loading & Hydration Issues

- Removed redundant blocking `@import` font URL from `app/globals.css`.
- Added guaranteed `setTimeout` fallback in `LoadingScreen.tsx` so the loading curtain always dismisses cleanly.
- Switched `useScroll` in `HeroSection.tsx` to `useScroll()` without `target` ref to prevent React 19 hydration errors.
- Fixed `CustomCursor.tsx` `useEffect` dependency array (`[]`).
- Updated `next.config.js` to use `images.remotePatterns`.
- Verified `npx tsc --noEmit` (exit code 0) and HTTP 200 on `http://localhost:3000`.
