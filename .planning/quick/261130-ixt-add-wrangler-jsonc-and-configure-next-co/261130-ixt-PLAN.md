---
quick_id: 261130-ixt
slug: add-wrangler-jsonc-and-configure-next-co
type: quick
status: planned
created: 2026-11-30
---

# Quick Plan: Add wrangler.jsonc & Static Export next.config.js

1. Create `wrangler.jsonc` with static asset directory `./out`.
2. Update `next.config.js` to `{ output: 'export', trailingSlash: true }`.
3. Update GSD state.
