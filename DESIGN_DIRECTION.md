# Avenor — Design Direction

**Field blend:** Product-led SaaS + Calm Operational Dashboard. Every public page shares the same visual language as the logged-in app so the transition from marketing site to workspace feels continuous and intentional.

**Visual feel:** Editorial precision—clean white cards on a cool slate-tinted canvas (`#F7F9FC`), crisp 1px hairlines (`#DFE6F0`), strong dark-ink typography (`#17243A`), and generous vertical breathing room (`64px` mobile / `96px` desktop). Dark navy (`#10192B`) is used sparingly for only two high-contrast focal bands (Security and Final CTA) to create clear visual rhythm without turning the site into generic dark-mode slop.

**Color palette:**
- **Canvas & Surfaces:** `#F7F9FC` (canvas), `#FFFFFF` (primary card), `#F0F4FA` (subtle inset/table header), `#10192B` / `#19243B` (high-contrast security/CTA bands).
- **Text Ink:** `#17243A` (headings, >14:1 on white), `#30415D` (body, >9.5:1 on white), `#475569` (muted labels, >7:1 on white), `#F8FAFC` / `#CBD5E1` (dark-band ink, >12:1).
- **Single Primary Accent:** `#5157D9` (indigo primary actions & active states), hover `#4047BD`, soft tint `#EEF0FF`.
- **Semantic Statuses (data only):** `#147D63` (healthy/synced), `#168E99` (info/read-only), `#A66A16` (warning/lag), `#BF4256` (error).

**Typography:**
- **Fonts:** `Geist` (sans, weights 400/500/600/700) + `Geist Mono` (strictly for tabular metrics, code snippets, and URLs).
- **Scale:** Body `16px` (`1rem`, `1.65` line-height), hero `h1` `38px → 56px` (`1.1` line-height), section `h2` `30px → 40px` (`1.15` line-height), card `h3` `18px–20px` (`1.3` line-height), minimum UI/caption text `14px` (table/code micro-meta `13px`).

**Spacing, radius & elevation:**
- **Spacing:** Strict 4px scale (`4, 8, 12, 16, 24, 32, 48, 64, 96`). Max content width `1280px` (`max-w-7xl`), reading prose constrained to `65ch–68ch`.
- **Radii (two values only):** `10px` (`rounded-[10px]`) for buttons, inputs, tabs, and inset boxes; `16px` (`rounded-[16px]`) for primary cards, tables, and callout banners.
- **Shadows (two levels max):** subtle hairline card shadow `0 1px 2px rgba(23,36,58,0.04)` and raised interactive frame shadow `0 16px 40px rgba(23,36,58,0.07)`. Separation comes primarily from borders and whitespace.
- **Motion:** `150ms–200ms ease-out` state transitions only; `@media (prefers-reduced-motion: reduce)` disables all transitions and pulse animations.

**Shared public chrome:**
- Every public page (`/`, `/pricing`, `/security`, `/help`, `/contact`, `/privacy`, `/terms`) uses the exact same `PublicSiteHeader` (logo, 5 literal nav links, 1 primary CTA, 44×44px mobile menu drawer, skip-to-content link) and `PublicSiteFooter` (real links to all public pages).

**What we deliberately avoid (anti-slop):**
- Zero purple-blue gradients, gradient text, glowing orbs, or glassmorphism blur cards.
- Zero emoji icons, fake customer logo bars, invented stats/quotes, or stock handshake photos.
- Zero orphaned sub-pages lacking navigation or mobile menu support.
- Zero inconsistent radii or decorative infinite animations.
