# Avenor — Page & Section Copy Map

Every section on every public and authentication page has one clear job. This map lets the product owner read through the entire site and understand why each section exists.

## 1. Homepage (`/`)

| Section | One-line purpose | Key message |
|---|---|---|
| **Top navigation** | Help visitors jump straight to key info or sign in. | Literal links: How it works, What it tracks, Security, Connected tools, Pricing, FAQ, Sign in, Create free workspace. |
| **Hero** | Tell a stranger what Avenor is, who it is for, and what to do in 5 seconds. | See traffic, cloud costs, and uptime for every website and app you run—in one read-only dashboard. Primary CTA: Create free workspace. |
| **Example workspace preview** | Show what Avenor looks like on a real product without making visitors guess. | Clearly labeled example workspace showing traffic, search clicks, cloud spend, uptime, and recent deploys together. |
| **Connected tools strip** | Show at a glance which services Avenor connects to. | Read-only connections for Google Analytics 4, Search Console, Google Cloud Billing, Neon, Supabase, Cloudflare, Vercel, GitHub, Sentry, and PostHog. |
| **The problem (Before vs. After)** | Show the daily headache Avenor removes. | Answers four everyday questions side by side—comparing ten scattered tabs against one clear product view. |
| **How products are organized** | Explain why grouping by website/app beats grouping by tool. | Group your live, staging, and test versions under each website or app so test traffic never mixes with live numbers. |
| **What Avenor tracks (6 areas)** | Show concrete outcomes across traffic, search, costs, databases, deploys, and uptime. | Six plain cards covering visitors, Google Search clicks, cloud bills, database usage, releases, and downtime/errors. |
| **How it works (3 steps)** | Remove setup fear in three simple steps. | 1. Add your websites or apps. 2. Connect your tools in read-only mode. 3. Check one dashboard and get alerts when something changes. |
| **Multi-product comparison table** | Show how teams running several apps spot outliers fast. | Clearly labeled example table comparing four apps side by side across traffic, clicks, cloud spend, storage, and uptime. |
| **Honest numbers (Data trust)** | Explain why visitors can trust every figure on screen. | Every number shows its source and last sync time. Avenor never shows a fake `0` when data is missing or delayed. |
| **Read-only security** | Reassure owners that Avenor cannot break their apps or read customer rows. | Strictly read-only permissions, encrypted credentials, role-based team access, and zero access to customer database tables. |
| **Fair comparisons & alerts** | Explain safeguards against bad math and alert noise. | Only adds numbers that can safely be added together, and sends calm alerts or weekly summaries without spamming you. |
| **Who uses Avenor** | Help visitors recognize themselves. | Built for solo founders, product and growth teams, engineers watching cloud costs, and agencies managing client sites. |
| **Connected tools table** | Give technical buyers exact sign-in methods and what data is read. | Plain table listing each supported tool, how it connects, what it reads, and confirming zero write access. |
| **Pricing** | Remove cost fear with clear monthly/yearly rates and limits. | Free ($0), Pro ($19/mo or $180/yr), Team ($59/mo or $588/yr), free 14-day Pro trial with no card, and no data deleted on downgrade. |
| **FAQ** | Answer the real questions people ask before signing up. | 12 direct answers starting with the answer in the first sentence—covering read-only safety, data lag, trials, downgrades, and billing. |
| **Final CTA & early access** | Give ready visitors one clear next step. | Create your free workspace in under a minute, sign in, or request early access if invites are enabled. |
| **Footer** | Navigation, real legal/security links, and copyright. | Links to Pricing, Security, Help, Contact, Privacy Policy, Terms of Service, and Account pages. |

## 2. Pricing (`/pricing`)

| Section | One-line purpose | Key message |
|---|---|---|
| **Header** | State the billing model clearly in two sentences. | One flat plan per workspace, free 14-day Pro trial with no credit card, and completely separate from your cloud bills. |
| **Plan cards** | Compare Free, Pro, and Team limits clearly. | Exact counts of products, connected tools, members, history, uptime checks, exports, and support per plan. |
| **No-overage guarantee** | Remove fear of surprise bills. | Plans have clear built-in limits and never charge automatic overage fees. |

## 3. Security (`/security`)

| Section | One-line purpose | Key message |
|---|---|---|
| **Header** | State Avenor's core safety promise immediately. | Avenor is read-only—it can view metrics and usage, but it can never change your code, DNS, billing, or databases. |
| **Honest audit status** | Share real security status without fake badges. | Explains current security practices honestly and notes that SOC 2/ISO 27001 are not claimed and an independent external review is planned before general release. |
| **Core protections** | Explain how accounts, tokens, and data are protected in plain words. | Covers sign-in protection, team permissions, encrypted token storage, safe uptime checks, and export safety. |
| **What each tool can read** | Show exact read-only boundaries per connected service. | Plain table listing what Avenor reads and what it is blocked from changing for every connected tool. |
| **Report a security issue** | Make responsible reporting simple. | Direct link to the support form with a reminder not to paste live keys or passwords. |

## 4. Help & Contact (`/help`, `/contact`)

| Section | One-line purpose | Key message |
|---|---|---|
| **Header** | Tell visitors how to get answers fast. | Common questions plus a direct message form for help with setup, billing, or bugs. |
| **Quick answers** | Answer top support questions before someone writes in. | Covers read-only safety, billing separation, missing data vs. zero, and cancelling or downgrading. |
| **Support request form** | Let visitors send a clear message safely. | Plain labels, helpful placeholders, automatic secret redaction, and clear confirmation with a reference number. |

## 5. Legal & Fallback Pages (`/privacy`, `/terms`, `/not-found`)

| Page | One-line purpose | Key message |
|---|---|---|
| **Privacy Policy (`/privacy`)** | Explain what data Avenor reads, how it is protected, and how to export or delete it. | Plain 3-part policy covering read-only scope, encrypted credentials, and honest backup/invoice retention details. |
| **Terms of Service (`/terms`)** | Set clear rules for authorized use, trials, cancellation, and third-party data delays. | Only connect accounts you own; cancel anytime and keep access through your paid period; third-party delays are labeled honestly. |
| **404 Page (`not-found.tsx`)** | Keep lost visitors moving calmly. | Plain explanation ("We couldn't find that page") with direct links to Home, Sign in, and Create free workspace. |

## 6. Authentication Pages (`/login`, `/signup`, `/forgot-password`, `/verify-email`)

| Page | One-line purpose | Key message |
|---|---|---|
| **Sign in (`/login`)** | Let returning users open their workspace cleanly. | Plain form, helpful error messages with no raw error codes, and a clear link to reset password or create an account. |
| **Create workspace (`/signup`)** | Let new users start their free 14-day Pro trial in under a minute. | Clear field labels explaining why each detail is asked, plus plain summary of what comes in the 14-day trial. |
| **Reset password (`/forgot-password`)** | Help locked-out users regain access safely. | Explains that reset links expire in 60 minutes and sign out older sessions automatically. |
| **Verify email (`/verify-email`)** | Confirm ownership of the user's email for alerts and digests. | Simple code confirmation with a direct button back to the workspace. |
