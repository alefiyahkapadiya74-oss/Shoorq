---
quick_id: 261130-ixt
slug: add-wrangler-jsonc-and-configure-next-co
status: complete
completed: 2026-11-30
---

# Quick Task Summary: Add wrangler.jsonc & Static Export next.config.js

- Created `wrangler.jsonc` configured to serve static export `./out` with `404-page` handling.
- Updated `next.config.js` to `{ output: 'export', trailingSlash: true }`.
- Restarted dev server cleanly and verified `npx tsc --noEmit`.
