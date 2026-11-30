---
quick_id: 261130-hvc
slug: remove-costcalculator-section-and-update
type: quick
status: planned
created: 2026-11-30
---

# Quick Plan: Remove CostCalculator Section & Update Hero CTA

1. Remove `CostCalculator` from `app/page.tsx`.
2. Update Hero secondary CTA in `components/sections/HeroSection.tsx` to scroll to `#comparison` ("Compare Jurisdictions").
3. Verify with `npx tsc --noEmit` and update GSD state.
