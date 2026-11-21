# Avenor — Design Brief

**Business / product:** Avenor is a read-only web dashboard that brings traffic, Google Search clicks, cloud costs, database usage, deploys, and uptime checks into one view per website or app.

**Field:** SaaS / software blended with Dashboard / internal tool (product-led SaaS marketing pages leading directly into a calm, data-dense operational dashboard).

**Audience:** Founders, indie studio builders, product leads, engineers, and digital agencies running 1–20 live websites or apps. They arrive on desktop (during morning checks or incident reviews) and mobile (checking links, pricing, or alerts), are busy and skeptical of bloated analytics tools, and want clarity fast.

**Primary action:** Create a free workspace (starts a 14-day Pro trial with no credit card required).

**Secondary action:** Inspect how Avenor works, review read-only security guarantees, or sign in to an existing workspace.

**Brand assets that exist:**
- Logo: `SignalAtlasLogo` geometric emblem + wordmark (`@avenor/ui`).
- Colors: Light canvas `#F7F9FC`, crisp white `#FFFFFF` surfaces, slate-navy ink `#17243A` / `#30415D`, primary indigo accent `#5157D9`, secondary semantic teal `#168E99`, semantic status colors (`#147D63` green, `#A66A16` amber, `#BF4256` crimson), and deep navy contrast surface `#10192B`.
- Fonts: `Geist` (clean geometric sans) + `Geist Mono` (strictly for tabular figures, code, and timestamps).

**Tone:** Calm, precise, trustworthy.

**Reference feel:**
- **Linear / Stripe Docs**: crisp 1px structural borders, generous whitespace, calm neutral surfaces, strong typographic weight hierarchy instead of heavy shadows or glowing gradients.
- **Plausible / PostHog clarity**: honest, transparent pricing and product-first previews without marketing fluff or fake social proof.

**Constraints:**
- Stack: Next.js 16 (App Router + Turbopack), Tailwind CSS v4, `@avenor/ui`, Cloudflare Workers static asset build.
- Accessibility: WCAG AA minimum across all text and controls (4.5:1 body, 3:1 UI), full keyboard navigation, visible focus rings, `44×44px` minimum mobile touch targets, `prefers-reduced-motion` support, one `h1` per page.
- Performance: Zero heavy runtime animation libraries, `font-display: swap` via `next/font/google`, zero layout shift, zero horizontal scroll at 375px / 768px / 1440px.
- Truthfulness: No invented testimonials, customer logos, or unverified compliance badges; every example preview explicitly labeled as sample data.

**Unknowns (proceeding with explicit assumptions):**
- Real customer quotes and product screenshots from a live production account are not yet supplied (example previews are clearly labeled as sample data; no fake testimonials are added).
- Final company legal entity details and support hours remain marked `[CONFIRM]` from `COPY_BRIEF.md`.
