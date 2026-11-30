---
quick_id: 261130-j0x
slug: run-security-audit-and-harden-website-ag
status: complete
completed: 2026-11-30
---

# Quick Task Summary: Security Audit & Hardening

- **Dependency Audit (`npm audit fix`)**: Reduced vulnerabilities from **14 (1 critical, 6 high, 7 moderate)** down to **1 high** (`brace-expansion <=1.1.20`, transitive build/lint dependency). Patched `next`, `postcss`, `sharp`, `js-yaml`, `nanoid`, `minimatch`, `postcss-selector-parser`, and `source-map-js`.
- **Reverse Tabnabbing Fix**: Added `'noopener,noreferrer'` to all `window.open(..., '_blank')` calls in `Navigation.tsx`, `ContactSection.tsx`, `Footer.tsx`, and `WhatsAppConcierge.tsx`.
- **HTTP Security Headers**: Added `public/_headers` (for Cloudflare static export `./out`) with `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, and `Content-Security-Policy`, plus `<meta name="referrer">` in `app/layout.tsx`.
- **Verification**: `npx tsc --noEmit` passed (exit code 0) and `npm run dev` restarted cleanly.
