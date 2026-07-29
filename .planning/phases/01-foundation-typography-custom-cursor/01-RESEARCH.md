# Phase 1: Foundation, Typography & Custom Cursor - Research

## Technical Approach & Stack Analysis

### 1. Framework & Styling Infrastructure
- **Next.js 14+ (App Router)**: Configured with TypeScript, App Router (`app/`), Server/Client Component boundaries.
- **Tailwind CSS 3.4+ / Vanilla CSS Tokens**: Custom CSS variables for luxury palette defined in `app/globals.css`:
  - `--sage-green`: `#7FAE9A`
  - `--deep-teal`: `#2F5D62`
  - `--warm-ivory`: `#FAFAF7`
  - `--charcoal`: `#222831`
  - `--rose-accent`: `#C96B7C`
- **Typography Configuration**: Google Font `Manrope` for headings (`h1`–`h6`) and `Satoshi` / `Inter` fallback for body text loaded via Next.js `next/font/google`.

### 2. Custom Magnetic Cursor Component
- **Component Architecture**: `<CustomCursor />` client component mounted in `app/layout.tsx`.
- **Desktop Detection**: Uses `window.matchMedia('(min-width: 1024px)')` and `pointer: fine` to activate only on desktop devices.
- **Magnetic Physics & State**:
  - React `useRef` and `requestAnimationFrame` or Framer Motion for smooth, latency-free cursor tracking.
  - Expands ring size when hovering elements with `data-cursor="expand"` or `.glass-card`.
  - Applies magnetic pull (`translateX/Y` offset calculation) when hovering buttons or links with `data-cursor="magnetic"`.
  - Hides native cursor via `cursor-none` class on `body` only when custom cursor is active.

### 3. Glassmorphism & Ambient Background Decorations
- **CSS Backdrop Blur Utilities**:
  - `.glass-card`: `backdrop-filter: blur(16px); background: rgba(47, 93, 98, 0.4); border: 1px solid rgba(250, 250, 247, 0.1);`
  - `.glass-panel`: Light variant with `background: rgba(250, 250, 247, 0.7);`
- **Floating Ambient Backgrounds**:
  - `<BackgroundDecorations />` client component rendering GPU-accelerated floating blurred orbs using `will-change: transform` and CSS keyframe animations.

## Validation Architecture

### Verification Strategy
- **Build Verification**: `npm run build` or `npx next build` ensuring zero TypeScript/CSS errors.
- **Visual & Interactive Validation**:
  - Verify CSS variable color tokens render correctly across dark/light UI cards.
  - Verify `Manrope` web font loads on `<h1>`–`<h6>` elements.
  - Verify `<CustomCursor />` tracks smoothly on desktop (>=1024px) and is hidden on mobile viewports (<1024px).
  - Verify glassmorphism cards display backdrop blur and subtle border glow.
