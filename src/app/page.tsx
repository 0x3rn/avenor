import { SignalAtlasLogo } from "@avenor/ui";
import {
  ArrowRight,
  BadgeCheck,
  BellRing,
  CheckCircle2,
  Clock3,
  Database,
  EyeOff,
  FileCheck2,
  GitCommitHorizontal,
  GitMerge,
  Globe,
  HeartPulse,
  Info,
  KeyRound,
  Layers,
  ReceiptText,
  Scale,
  SlidersHorizontal,
  UsersRound,
} from "lucide-react";
import Link from "next/link";
import {
  HeroProductCommandFrame,
  PricingSectionInteractive,
} from "@/components/marketing/landing-interactive";
import { PrivateAccessRequestForm } from "@/components/marketing/private-access-form";
import {
  ArchitecturalIconTile,
  CloudflareIcon,
  GA4Icon,
  GCPIcon,
  GitHubIcon,
  GSCIcon,
  NeonIcon,
  SectionEyebrow,
  SentryIcon,
  SupabaseIcon,
  VercelIcon,
} from "@/components/marketing/provider-marks";

const CONNECTED_TOOLS = [
  {
    name: "Google Analytics 4",
    mode: "Visitors, sessions, top pages",
    icon: <GA4Icon className="h-4 w-4 text-[#5157D9]" />,
  },
  {
    name: "Google Search Console",
    mode: "Search clicks, queries, rankings",
    icon: <GSCIcon className="h-4 w-4 text-[#168E99]" />,
  },
  {
    name: "Google Cloud Billing",
    mode: "Daily spend, credits, services",
    icon: <GCPIcon className="h-4 w-4 text-[#5157D9]" />,
  },
  {
    name: "Neon Postgres",
    mode: "Storage size, compute usage",
    icon: <NeonIcon className="h-4 w-4 text-[#147D63]" />,
  },
  {
    name: "Supabase",
    mode: "Database size, project health",
    icon: <SupabaseIcon className="h-4 w-4 text-[#147D63]" />,
  },
  {
    name: "Cloudflare",
    mode: "Requests, cache rate, errors",
    icon: <CloudflareIcon className="h-4 w-4 text-[#A66A16]" />,
  },
  {
    name: "Vercel",
    mode: "Deploys, build times, billing",
    icon: <VercelIcon className="h-3.5 w-3.5 text-[#17243A]" />,
  },
  {
    name: "GitHub",
    mode: "Actions runs, releases",
    icon: <GitHubIcon className="h-4 w-4 text-[#17243A]" />,
  },
  {
    name: "Sentry",
    mode: "Open errors, crash-free rate",
    icon: <SentryIcon className="h-4 w-4 text-[#BF4256]" />,
  },
];

const BEFORE_AFTER_ROWS = [
  {
    question: "“How are all 6 of my websites and apps doing this week?”",
    withoutAvenor:
      "Open 6 Google Analytics accounts, 6 Search Console sites, 4 cloud billing pages, and 6 hosting dashboards.",
    withAvenor:
      "Open one table showing every website and app sorted by traffic change, cloud spend, errors, or uptime.",
  },
  {
    question: "“Why don’t my Search Console clicks match Google Analytics?”",
    withoutAvenor:
      "Spend an hour guessing why the two numbers don't match, with no note about Google's reporting delay.",
    withAvenor:
      "See both numbers side by side with a plain note explaining the 24–48 hour delay and why clicks and visits differ.",
  },
  {
    question: "“Did our cloud bill or error count jump after Tuesday’s release?”",
    withoutAvenor:
      "Compare GitHub deploy times by hand against database charts and billing spreadsheets.",
    withAvenor:
      "See recent deploys, Sentry errors, database growth, and daily cloud spend lined up on one timeline.",
  },
  {
    question: "“Is this metric really zero, or did a connection break?”",
    withoutAvenor:
      "Many dashboards show a misleading 0 when a login expires or a billing export is delayed.",
    withAvenor:
      "Avenor only shows 0 when the tool actually reported zero. Otherwise it says Not connected, Delayed, or Needs permission.",
  },
];

const CONNECTED_TOOLS_TABLE = [
  {
    provider: "Google Analytics 4",
    area: "Visitors & pages",
    authMode: "Google sign-in (read-only)",
    reads: "Active visitors, sessions, page views, channels, devices, top pages, live visitors",
    writeAccess: "None (read-only)",
    icon: <GA4Icon className="h-4 w-4 text-[#5157D9]" />,
  },
  {
    provider: "Google Search Console",
    area: "Google Search",
    authMode: "Google sign-in (read-only)",
    reads: "Clicks, impressions, click rate, average position, top search terms and pages",
    writeAccess: "None (read-only)",
    icon: <GSCIcon className="h-4 w-4 text-[#168E99]" />,
  },
  {
    provider: "Google Cloud Billing",
    area: "Cloud costs",
    authMode: "Google sign-in (BigQuery read-only)",
    reads: "Gross spend, credits, and net cost by service, project, and currency",
    writeAccess: "None (read-only)",
    icon: <GCPIcon className="h-4 w-4 text-[#5157D9]" />,
  },
  {
    provider: "Neon",
    area: "Databases",
    authMode: "Read-only API key",
    reads: "Projects, branches, storage size, compute hours, active connections",
    writeAccess: "None (usage stats only)",
    icon: <NeonIcon className="h-4 w-4 text-[#147D63]" />,
  },
  {
    provider: "Supabase",
    area: "Databases",
    authMode: "Read-only Management token",
    reads: "Project health, database size, usage stats, aggregate account counts",
    writeAccess: "None (usage stats only)",
    icon: <SupabaseIcon className="h-4 w-4 text-[#147D63]" />,
  },
  {
    provider: "Cloudflare",
    area: "Hosting & traffic",
    authMode: "Read-only API token",
    reads: "Web requests, bandwidth, cache hit rate, server error counts",
    writeAccess: "None (read-only)",
    icon: <CloudflareIcon className="h-4 w-4 text-[#A66A16]" />,
  },
  {
    provider: "Vercel",
    area: "Hosting & deploys",
    authMode: "Read-only access token",
    reads: "Projects, live and preview deploy history, build times, billing usage",
    writeAccess: "None (read-only)",
    icon: <VercelIcon className="h-3.5 w-3.5 text-[#17243A]" />,
  },
  {
    provider: "GitHub",
    area: "Releases & builds",
    authMode: "Read-only GitHub App",
    reads: "Releases, Actions workflow pass and fail rates, deploy events",
    writeAccess: "None (read-only)",
    icon: <GitHubIcon className="h-4 w-4 text-[#17243A]" />,
  },
  {
    provider: "Sentry",
    area: "Errors & stability",
    authMode: "Read-only auth token",
    reads: "Open issue counts, error volume, crash-free session trends",
    writeAccess: "None (read-only)",
    icon: <SentryIcon className="h-4 w-4 text-[#BF4256]" />,
  },
];

const FAQ_ITEMS = [
  {
    q: "What does “organized by product, not by tool” mean?",
    a: "Instead of building one dashboard for Google Analytics and another for Google Cloud, you add each website or app you run (like your storefront or mobile backend) and connect all its tools under that single product.",
  },
  {
    q: "Can Avenor change my website, cloud settings, deploys, or database?",
    a: "No. Every connection is strictly read-only. Avenor has no buttons or code paths that deploy code, change DNS, edit cloud budgets, or delete resources in your connected accounts.",
  },
  {
    q: "Does Avenor read customer records from my Neon or Supabase database?",
    a: "Never. Avenor only reads high-level usage numbers—like storage size, compute hours, and connection counts—through the provider’s management API. It never connects to your customer tables.",
  },
  {
    q: "Why do Google Search Console clicks and Google Analytics visits differ?",
    a: "Search Console counts clicks on Google search results (with a 24 to 48 hour delay), while Google Analytics counts visits after your page and cookie banner load. Avenor shows both side by side and notes the delay so your team is never confused.",
  },
  {
    q: "How does Google Cloud Billing work in Avenor?",
    a: "Google Cloud sends detailed billing data into a BigQuery export table inside your own Google Cloud account. You grant Avenor read-only access to that export table, and Avenor summarizes gross cost, credits, and net spend per product.",
  },
  {
    q: "What happens when a tool is not connected or fails to sync?",
    a: "Avenor never fills in a fake 0. It clearly labels the card as Not connected, Delayed, Permission needed, or Sync failed so you always know whether the real number is zero or the data is unavailable.",
  },
  {
    q: "Do I need a credit card for the 14-day Pro trial?",
    a: "No. Every new workspace starts with 14 days of Avenor Pro automatically with no card required. If you do not upgrade, your workspace switches to the Free plan ($0/month) with zero charges.",
  },
  {
    q: "What happens to my data if I downgrade to Free?",
    a: "Nothing is deleted. Your first product keeps syncing daily, and any extra products pause safely in read-only mode until you archive them or upgrade again.",
  },
  {
    q: "Can Avenor add unique visitors across all my websites?",
    a: "Avenor adds totals that can safely be added—like sessions, search clicks, and costs in the same currency. Because one person visiting two of your sites cannot be counted once across separate analytics accounts, Avenor keeps unique visitor counts separate instead of guessing.",
  },
  {
    q: "How are my API keys and sign-in tokens protected?",
    a: "Every token and API key is encrypted before it is saved in our database, never sent back to your browser in plain text, and automatically scrubbed from server logs.",
  },
  {
    q: "Are AI summaries required?",
    a: "No. Rule-based summaries work on every plan without AI. Optional AI summaries are available on Pro and Team, receive only summary numbers (never your credentials), and link every sentence back to the real numbers on your screen.",
  },
  {
    q: "How are payments, receipts, and taxes handled?",
    a: "Paid plans are billed through Lemon Squeezy, which handles cards, Apple Pay, Google Pay, invoices, and local sales tax or VAT automatically.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#30415D]">
      {/* SECTION 01: Top Navigation */}
      <header className="sticky top-0 z-30 h-16 bg-[#F7F9FC]/95 backdrop-blur-md border-b border-[#DFE6F0]">
        <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="no-underline">
              <SignalAtlasLogo showWordmark showTag />
            </Link>
          </div>

          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-6 text-[15px] font-medium text-[#30415D]"
          >
            <a href="#how-it-works" className="hover:text-[#17243A] no-underline transition-colors">
              How it works
            </a>
            <a
              href="#what-it-tracks"
              className="hover:text-[#17243A] no-underline transition-colors"
            >
              What it tracks
            </a>
            <a href="#security" className="hover:text-[#17243A] no-underline transition-colors">
              Security
            </a>
            <a href="#integrations" className="hover:text-[#17243A] no-underline transition-colors">
              Connected tools
            </a>
            <a href="#pricing" className="hover:text-[#17243A] no-underline transition-colors">
              Pricing
            </a>
            <a href="#faq" className="hover:text-[#17243A] no-underline transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-[15px] font-medium text-[#30415D] hover:text-[#17243A] px-3 py-2 rounded-lg no-underline transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center gap-1.5 bg-[#5157D9] hover:bg-[#4348C2] text-white text-[15px] font-medium px-4 py-2 rounded-lg shadow-xs no-underline transition-colors"
            >
              <span>Create free workspace</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* SECTION 02: Hero + Example Workspace Preview */}
        <section
          className="relative overflow-hidden border-b border-[#DFE6F0]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #EAEFF7 1px, transparent 1px), linear-gradient(to bottom, #EAEFF7 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-14 sm:pt-16 pb-20 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left 7 Columns */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-md bg-[#EEF0FF] border border-[#D8DCFF] px-3 py-1.5 text-[14px] font-medium text-[#5157D9]">
                  <span className="h-2 w-2 rounded-full bg-[#5157D9] shrink-0" aria-hidden="true" />
                  <span>Read-only dashboard for teams running websites and apps</span>
                </div>

                <h1 className="text-[38px] sm:text-[52px] lg:text-[58px] leading-[1.1] font-semibold tracking-[-0.03em] text-[#17243A] m-0">
                  See traffic, cloud costs, and uptime for every website and app you run.
                </h1>

                <p className="text-[18px] leading-[1.65] text-[#30415D] max-w-[60ch] m-0">
                  Stop checking ten separate tabs to see how one product is doing. Connect your
                  analytics, search, cloud billing, database, and hosting tools in read-only mode
                  and view every product on one clear page.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    href="/signup"
                    className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg bg-[#5157D9] hover:bg-[#4348C2] text-white font-medium text-[16px] no-underline transition-colors shadow-xs"
                  >
                    <span>Create free workspace</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href="#how-it-works"
                    className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-lg bg-[#FFFFFF] hover:bg-[#F0F4FA] border border-[#C7D2E3] text-[#17243A] font-medium text-[16px] no-underline transition-colors"
                  >
                    <Layers className="h-4 w-4 text-[#5157D9]" aria-hidden="true" />
                    <span>See how it works</span>
                  </a>
                </div>

                <p className="text-[14px] text-[#475569] m-0 pt-1">
                  Includes a free 14-day Pro trial · No credit card needed · Strictly read-only
                  access
                </p>
              </div>

              {/* Right 5 Columns: Example Product Map Card */}
              <div className="lg:col-span-5">
                <div className="rounded-xl bg-[#FFFFFF] border border-[#C7D2E3] shadow-sm overflow-hidden">
                  <div className="bg-[#F0F4FA] border-b border-[#DFE6F0] px-5 py-3.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#168E99]" aria-hidden="true" />
                      <span className="text-[14px] font-semibold text-[#17243A]">
                        Example product setup
                      </span>
                    </div>
                    <span className="text-[13px] font-medium text-[#147D63] bg-[#E7F6EF] border border-[#B9E6D2] px-2.5 py-0.5 rounded">
                      Read-only
                    </span>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="rounded-lg border border-[#DFE6F0] bg-[#F7F9FC] p-4 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] text-[#475569]">Website or app</span>
                        <span className="text-[13px] font-mono text-[#5157D9] font-medium">
                          checkout.example.com
                        </span>
                      </div>
                      <div className="text-[17px] font-semibold text-[#17243A]">
                        Checkout Web App
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[13px]">
                        <span className="px-2.5 py-0.5 rounded bg-[#E7F6EF] text-[#147D63] border border-[#B9E6D2] font-medium">
                          Live (Production)
                        </span>
                        <span className="px-2.5 py-0.5 rounded bg-white text-[#30415D] border border-[#DFE6F0]">
                          Staging
                        </span>
                        <span className="px-2.5 py-0.5 rounded bg-white text-[#475569] border border-[#DFE6F0]">
                          Development
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-[13px] text-[#475569]">
                        <span>Connected tools for live version</span>
                        <span className="text-[#17243A] font-semibold">6 connected</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[13px]">
                        <div className="rounded border border-[#DFE6F0] bg-white px-3 py-2 flex items-center gap-2 text-[#17243A]">
                          <GA4Icon className="h-3.5 w-3.5 text-[#5157D9] shrink-0" />
                          <span className="truncate">Google Analytics 4</span>
                        </div>
                        <div className="rounded border border-[#DFE6F0] bg-white px-3 py-2 flex items-center gap-2 text-[#17243A]">
                          <GSCIcon className="h-3.5 w-3.5 text-[#168E99] shrink-0" />
                          <span className="truncate">Search Console</span>
                        </div>
                        <div className="rounded border border-[#DFE6F0] bg-white px-3 py-2 flex items-center gap-2 text-[#17243A]">
                          <GCPIcon className="h-3.5 w-3.5 text-[#5157D9] shrink-0" />
                          <span className="truncate">Google Cloud Billing</span>
                        </div>
                        <div className="rounded border border-[#DFE6F0] bg-white px-3 py-2 flex items-center gap-2 text-[#17243A]">
                          <NeonIcon className="h-3.5 w-3.5 text-[#147D63] shrink-0" />
                          <span className="truncate">Neon Postgres</span>
                        </div>
                        <div className="rounded border border-[#DFE6F0] bg-white px-3 py-2 flex items-center gap-2 text-[#17243A]">
                          <VercelIcon className="h-3 w-3 text-[#17243A] shrink-0" />
                          <span className="truncate">Vercel Deploys</span>
                        </div>
                        <div className="rounded border border-[#DFE6F0] bg-white px-3 py-2 flex items-center gap-2 text-[#17243A]">
                          <SentryIcon className="h-3.5 w-3.5 text-[#BF4256] shrink-0" />
                          <span className="truncate">Sentry Errors</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Example Dashboard Preview */}
            <HeroProductCommandFrame />
          </div>
        </section>

        {/* SECTION 03: Connected Tools Strip */}
        <section className="border-b border-[#DFE6F0] bg-[#FFFFFF] py-8 px-4 sm:px-6">
          <div className="max-w-[1280px] mx-auto space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-[14px] font-semibold text-[#30415D]">
                Connects to the tools you already use
              </span>
              <span className="text-[14px] text-[#147D63] font-medium">
                Read-only permissions only · Never changes your accounts
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-9 gap-2.5">
              {CONNECTED_TOOLS.map((provider) => (
                <div
                  key={provider.name}
                  className="rounded-lg border border-[#DFE6F0] bg-[#F7F9FC] hover:bg-[#F0F4FA] hover:border-[#C7D2E3] p-3 flex flex-col justify-between gap-2 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="h-6 w-6 rounded bg-white border border-[#DFE6F0] inline-flex items-center justify-center shrink-0">
                      {provider.icon}
                    </span>
                    <span className="text-[13px] font-semibold text-[#17243A] leading-tight">
                      {provider.name}
                    </span>
                  </div>
                  <span className="text-[12.5px] text-[#475569] leading-snug">{provider.mode}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 04: The Problem (Before vs. After) */}
        <section className="py-24 px-4 sm:px-6 bg-[#F7F9FC]">
          <div className="max-w-[1280px] mx-auto space-y-12">
            <div className="max-w-3xl space-y-4">
              <SectionEyebrow>Why teams switch to Avenor</SectionEyebrow>
              <h2 className="text-[32px] sm:text-[42px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#17243A] m-0">
                Your users see one product. Your data is split across ten tabs.
              </h2>
              <p className="text-[17px] leading-[1.65] text-[#30415D] max-w-[64ch] m-0">
                When you run several websites or apps, answering a simple question—like whether
                Tuesday’s release raised your cloud bill or hurt search traffic—usually means
                logging into five accounts and matching up dates by hand.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#C7D2E3] bg-[#FFFFFF] shadow-2xs">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#C7D2E3]">
                    <th className="p-4 sm:p-5 text-[14px] font-semibold text-[#17243A] bg-[#F0F4FA] w-1/4">
                      Everyday question
                    </th>
                    <th className="p-4 sm:p-5 text-[14px] font-semibold text-[#475569] bg-[#F0F4FA] border-l border-[#DFE6F0] w-3/8">
                      Without Avenor
                    </th>
                    <th className="p-4 sm:p-5 text-[14px] font-semibold text-[#5157D9] bg-[#EEF0FF] border-l border-[#D8DCFF] border-t-2 border-t-[#5157D9] w-3/8">
                      With Avenor
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFE6F0] text-[15px] leading-[1.6]">
                  {BEFORE_AFTER_ROWS.map((row) => (
                    <tr key={row.question}>
                      <td className="p-4 sm:p-5 font-semibold text-[#17243A] align-top bg-[#F7F9FC]">
                        {row.question}
                      </td>
                      <td className="p-4 sm:p-5 text-[#475569] align-top bg-[#F0F4FA]/55 border-l border-[#DFE6F0]">
                        {row.withoutAvenor}
                      </td>
                      <td className="p-4 sm:p-5 text-[#17243A] font-medium align-top bg-[#FFFFFF] border-l border-[#DFE6F0]">
                        {row.withAvenor}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION 05: How Products Are Organized (#how-it-works) */}
        <section
          id="how-it-works"
          className="py-24 px-4 sm:px-6 bg-[#FFFFFF] border-y border-[#DFE6F0]"
        >
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <SectionEyebrow>Organized by product</SectionEyebrow>
              <h2 className="text-[32px] sm:text-[40px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#17243A] m-0">
                Group everything around the products you ship, not the tools you rent.
              </h2>
              <p className="text-[17px] leading-[1.65] text-[#30415D] m-0">
                Add each website, web app, or mobile backend once. Keep its{" "}
                <strong className="font-semibold text-[#17243A]">Production</strong> (live),{" "}
                <strong className="font-semibold text-[#17243A]">Staging</strong> (pre-launch), and{" "}
                <strong className="font-semibold text-[#17243A]">Development</strong> (test)
                versions cleanly separated, then attach your connected tools to each one.
              </p>

              <div className="space-y-5 pt-2">
                <div className="flex items-start gap-3.5">
                  <ArchitecturalIconTile accent="indigo">
                    <Layers className="h-[18px] w-[18px]" />
                  </ArchitecturalIconTile>
                  <div className="space-y-1">
                    <h3 className="text-[17px] font-semibold text-[#17243A] m-0">
                      Live and test data stay separate
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                      Attach your live analytics, main database, and live deploys to Production,
                      while staging previews and test branches stay on Staging.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <ArchitecturalIconTile accent="teal">
                    <GitMerge className="h-[18px] w-[18px]" />
                  </ArchitecturalIconTile>
                  <div className="space-y-1">
                    <h3 className="text-[17px] font-semibold text-[#17243A] m-0">
                      Consistent dates and currencies
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                      Avenor lines up daily, hourly, and deploy records in one shared timeline while
                      keeping each provider’s exact currency and timezone visible.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <ArchitecturalIconTile accent="indigo">
                    <BadgeCheck className="h-[18px] w-[18px]" />
                  </ArchitecturalIconTile>
                  <div className="space-y-1">
                    <h3 className="text-[17px] font-semibold text-[#17243A] m-0">
                      Clear source details on every card
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                      Every number shows which tool it came from, when it last synced, and whether
                      the provider is still finalizing recent data.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 Columns: Simple Environment Diagram */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#C7D2E3] bg-[#F7F9FC] p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#DFE6F0]">
                  <span className="text-[15px] font-semibold text-[#17243A]">
                    Example: One product with three separate versions
                  </span>
                  <span className="text-[13px] font-medium text-[#168E99] bg-[#E7F6F7] border border-[#B8E5E8] px-2.5 py-0.5 rounded">
                    Zero mixing between live and test
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Production */}
                  <div className="rounded-lg bg-[#FFFFFF] border-2 border-[#5157D9] p-4 space-y-3 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[15px] font-semibold text-[#17243A]">Production</span>
                      <span className="text-[12px] font-medium text-[#147D63] bg-[#E7F6EF] px-2 py-0.5 rounded">
                        Live
                      </span>
                    </div>
                    <p className="text-[13px] font-mono text-[#475569] m-0">app.example.com</p>
                    <div className="space-y-1.5 pt-2 border-t border-[#DFE6F0] text-[13px] text-[#30415D]">
                      <div className="rounded bg-[#F0F4FA] px-2.5 py-1.5 flex items-center justify-between">
                        <span>GA4</span>
                        <span className="text-[#17243A] font-medium">Live site</span>
                      </div>
                      <div className="rounded bg-[#F0F4FA] px-2.5 py-1.5 flex items-center justify-between">
                        <span>Search</span>
                        <span className="text-[#17243A] font-medium">Main domain</span>
                      </div>
                      <div className="rounded bg-[#F0F4FA] px-2.5 py-1.5 flex items-center justify-between">
                        <span>Billing</span>
                        <span className="text-[#17243A] font-medium">Prod export</span>
                      </div>
                      <div className="rounded bg-[#F0F4FA] px-2.5 py-1.5 flex items-center justify-between">
                        <span>Neon DB</span>
                        <span className="text-[#17243A] font-medium">Main branch</span>
                      </div>
                    </div>
                  </div>

                  {/* Staging */}
                  <div className="rounded-lg bg-[#FFFFFF] border border-[#DFE6F0] p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[15px] font-semibold text-[#17243A]">Staging</span>
                      <span className="text-[12px] text-[#30415D] bg-[#F0F4FA] px-2 py-0.5 rounded">
                        Pre-launch
                      </span>
                    </div>
                    <p className="text-[13px] font-mono text-[#475569] m-0">staging.example.com</p>
                    <div className="space-y-1.5 pt-2 border-t border-[#DFE6F0] text-[13px] text-[#30415D]">
                      <div className="rounded bg-[#F0F4FA] px-2.5 py-1.5 flex items-center justify-between">
                        <span>Vercel</span>
                        <span className="text-[#17243A] font-medium">Previews</span>
                      </div>
                      <div className="rounded bg-[#F0F4FA] px-2.5 py-1.5 flex items-center justify-between">
                        <span>Neon DB</span>
                        <span className="text-[#17243A] font-medium">Staging branch</span>
                      </div>
                      <div className="rounded bg-[#F0F4FA] px-2.5 py-1.5 flex items-center justify-between">
                        <span>Sentry</span>
                        <span className="text-[#17243A] font-medium">Staging errors</span>
                      </div>
                      <div className="rounded bg-[#F7F9FC] border border-dashed border-[#C7D2E3] px-2.5 py-1.5 flex items-center justify-between text-[#475569]">
                        <span>Search</span>
                        <span>Not connected</span>
                      </div>
                    </div>
                  </div>

                  {/* Development */}
                  <div className="rounded-lg bg-[#FFFFFF] border border-[#DFE6F0] p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[15px] font-semibold text-[#17243A]">Development</span>
                      <span className="text-[12px] text-[#475569] bg-[#F0F4FA] px-2 py-0.5 rounded">
                        Testing
                      </span>
                    </div>
                    <p className="text-[13px] font-mono text-[#475569] m-0">dev.example.com</p>
                    <div className="space-y-1.5 pt-2 border-t border-[#DFE6F0] text-[13px] text-[#30415D]">
                      <div className="rounded bg-[#F0F4FA] px-2.5 py-1.5 flex items-center justify-between">
                        <span>GitHub</span>
                        <span className="text-[#17243A] font-medium">Test builds</span>
                      </div>
                      <div className="rounded bg-[#F0F4FA] px-2.5 py-1.5 flex items-center justify-between">
                        <span>Neon DB</span>
                        <span className="text-[#17243A] font-medium">Dev branch</span>
                      </div>
                      <div className="rounded bg-[#F7F9FC] border border-dashed border-[#C7D2E3] px-2.5 py-1.5 flex items-center justify-between text-[#475569]">
                        <span>GA4</span>
                        <span>Not connected</span>
                      </div>
                      <div className="rounded bg-[#F7F9FC] border border-dashed border-[#C7D2E3] px-2.5 py-1.5 flex items-center justify-between text-[#475569]">
                        <span>Billing</span>
                        <span>Not connected</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 06: What Avenor Tracks (6 Areas) */}
        <section id="what-it-tracks" className="py-24 px-4 sm:px-6 bg-[#F7F9FC]">
          <div className="max-w-[1280px] mx-auto space-y-12">
            <div className="max-w-3xl space-y-4">
              <SectionEyebrow>What Avenor tracks</SectionEyebrow>
              <h2 className="text-[32px] sm:text-[42px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#17243A] m-0">
                Six core views for every product you run.
              </h2>
              <p className="text-[17px] leading-[1.65] text-[#30415D] m-0">
                See visitors, Google Search performance, cloud costs, database usage, deploys, and
                uptime without juggling spreadsheets or separate vendor tabs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Card 1: Traffic */}
              <div className="rounded-xl bg-[#FFFFFF] border border-[#DFE6F0] p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <ArchitecturalIconTile accent="indigo">
                        <UsersRound className="h-[18px] w-[18px]" />
                      </ArchitecturalIconTile>
                      <span className="text-[14px] font-medium text-[#475569]">
                        1. Website traffic
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[13px] bg-[#F0F4FA] border border-[#DFE6F0] px-2.5 py-0.5 rounded text-[#17243A]">
                      <GA4Icon className="h-3.5 w-3.5 text-[#5157D9]" />
                      GA4
                    </span>
                  </div>
                  <h3 className="text-[20px] leading-[1.25] font-semibold text-[#17243A] m-0">
                    Check visitors and top pages without digging through GA4 menus.
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                    Follow active visitors, sessions, page views, traffic channels, devices, and top
                    landing pages—plus a live 30-minute visitor check when you need it.
                  </p>
                </div>

                <div className="rounded-lg bg-[#F0F4FA] border border-[#DFE6F0] p-3.5 space-y-2 text-[13px] tabular-nums">
                  <div className="flex items-center justify-between text-[#17243A] font-medium">
                    <span>Example channels (30d)</span>
                    <span className="text-[#147D63]">Synced 18m ago</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-[#30415D]">
                    <div className="bg-white rounded px-2.5 py-1.5 border border-[#DFE6F0] flex justify-between">
                      <span>Organic Search</span>
                      <strong className="text-[#17243A]">44.2%</strong>
                    </div>
                    <div className="bg-white rounded px-2.5 py-1.5 border border-[#DFE6F0] flex justify-between">
                      <span>Direct</span>
                      <strong className="text-[#17243A]">28.1%</strong>
                    </div>
                    <div className="bg-white rounded px-2.5 py-1.5 border border-[#DFE6F0] flex justify-between">
                      <span>Referral</span>
                      <strong className="text-[#17243A]">18.4%</strong>
                    </div>
                    <div className="bg-white rounded px-2.5 py-1.5 border border-[#DFE6F0] flex justify-between">
                      <span>Social</span>
                      <strong className="text-[#17243A]">9.3%</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Search */}
              <div className="rounded-xl bg-[#FFFFFF] border border-[#DFE6F0] p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <ArchitecturalIconTile accent="teal">
                        <Globe className="h-[18px] w-[18px]" />
                      </ArchitecturalIconTile>
                      <span className="text-[14px] font-medium text-[#475569]">
                        2. Google Search
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[13px] bg-[#F0F4FA] border border-[#DFE6F0] px-2.5 py-0.5 rounded text-[#17243A]">
                      <GSCIcon className="h-3.5 w-3.5 text-[#168E99]" />
                      Search Console
                    </span>
                  </div>
                  <h3 className="text-[20px] leading-[1.25] font-semibold text-[#17243A] m-0">
                    See which search terms and pages bring in free clicks.
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                    Track clicks, impressions, click rate, and average Google ranking across your
                    sites, with clear notes whenever Google’s 24–48 hour data delay applies.
                  </p>
                </div>

                <div className="rounded-lg bg-[#F0F4FA] border border-[#DFE6F0] p-3.5 space-y-2 text-[13px] tabular-nums">
                  <div className="text-[#17243A] font-medium truncate">
                    Example search term: &ldquo;cloud cost dashboard&rdquo;
                  </div>
                  <div className="bg-white rounded px-2.5 py-1.5 border border-[#DFE6F0] flex flex-wrap items-center justify-between gap-2 text-[#30415D]">
                    <span>
                      <strong className="text-[#17243A]">1,840</strong> clicks
                    </span>
                    <span>
                      <strong className="text-[#17243A]">6.4%</strong> CTR
                    </span>
                    <span className="text-[#147D63] font-semibold">Pos 3.2</span>
                  </div>
                </div>
              </div>

              {/* Card 3: Cloud Costs */}
              <div className="rounded-xl bg-[#FFFFFF] border border-[#DFE6F0] p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <ArchitecturalIconTile accent="indigo">
                        <ReceiptText className="h-[18px] w-[18px]" />
                      </ArchitecturalIconTile>
                      <span className="text-[14px] font-medium text-[#475569]">3. Cloud costs</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[13px] bg-[#F0F4FA] border border-[#DFE6F0] px-2.5 py-0.5 rounded text-[#17243A]">
                      <GCPIcon className="h-3.5 w-3.5 text-[#5157D9]" />
                      Google Cloud
                    </span>
                  </div>
                  <h3 className="text-[20px] leading-[1.25] font-semibold text-[#17243A] m-0">
                    See what each app costs before the monthly invoice lands.
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                    Read your Google Cloud BigQuery billing export to see gross cost, credits, and
                    net spend per product and service—and get alerted if daily spend spikes.
                  </p>
                </div>

                <div className="rounded-lg bg-[#F0F4FA] border border-[#DFE6F0] p-3.5 space-y-2 text-[13px] tabular-nums">
                  <div className="flex items-center justify-between text-[#17243A] font-medium">
                    <span>Example spend: $1,284.60 USD</span>
                    <span className="text-[#475569]">~6h billing lag</span>
                  </div>
                  <div className="bg-white rounded px-2.5 py-1.5 border border-[#DFE6F0] flex flex-wrap items-center justify-between gap-2 text-[#30415D]">
                    <span>Gross $1,424.60</span>
                    <span className="text-[#147D63]">Credits -$140.00</span>
                  </div>
                </div>
              </div>

              {/* Card 4: Databases */}
              <div className="rounded-xl bg-[#FFFFFF] border border-[#DFE6F0] p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <ArchitecturalIconTile accent="teal">
                        <Database className="h-[18px] w-[18px]" />
                      </ArchitecturalIconTile>
                      <span className="text-[14px] font-medium text-[#475569]">4. Databases</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[13px] bg-[#F0F4FA] border border-[#DFE6F0] px-2.5 py-0.5 rounded text-[#17243A]">
                      <NeonIcon className="h-3.5 w-3.5 text-[#147D63]" />
                      <SupabaseIcon className="h-3.5 w-3.5 text-[#147D63]" />
                      Neon · Supabase
                    </span>
                  </div>
                  <h3 className="text-[20px] leading-[1.25] font-semibold text-[#17243A] m-0">
                    Watch storage growth and compute usage without reading customer rows.
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                    Follow database size, compute hours, and active connections through management
                    usage APIs only. Avenor never opens your customer tables or runs SQL queries on
                    your app data.
                  </p>
                </div>

                <div className="rounded-lg bg-[#F0F4FA] border border-[#DFE6F0] p-3.5 space-y-2 text-[13px] tabular-nums">
                  <div className="flex items-center justify-between text-[#17243A] font-medium">
                    <span>Example Neon main branch</span>
                    <span className="text-[#168E99]">Usage stats only</span>
                  </div>
                  <div className="bg-white rounded px-2.5 py-1.5 border border-[#DFE6F0] flex flex-wrap items-center justify-between gap-2 text-[#30415D]">
                    <span>18.4 GB (+0.8 GB)</span>
                    <span>42.1 compute hrs</span>
                    <span>38 connections</span>
                  </div>
                </div>
              </div>

              {/* Card 5: Deploys & Edge */}
              <div className="rounded-xl bg-[#FFFFFF] border border-[#DFE6F0] p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <ArchitecturalIconTile accent="indigo">
                        <GitCommitHorizontal className="h-[18px] w-[18px]" />
                      </ArchitecturalIconTile>
                      <span className="text-[14px] font-medium text-[#475569]">
                        5. Deploys &amp; hosting
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[13px] bg-[#F0F4FA] border border-[#DFE6F0] px-2.5 py-0.5 rounded text-[#17243A]">
                      <VercelIcon className="h-3 w-3 text-[#17243A]" />
                      <CloudflareIcon className="h-3.5 w-3.5 text-[#A66A16]" />
                      <GitHubIcon className="h-3.5 w-3.5 text-[#17243A]" />
                    </span>
                  </div>
                  <h3 className="text-[20px] leading-[1.25] font-semibold text-[#17243A] m-0">
                    Line up every release next to traffic and error changes.
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                    See Cloudflare requests and server errors, Vercel deploys and build times, and
                    GitHub Actions pass rates together so you know what shipped right before a
                    number moved.
                  </p>
                </div>

                <div className="rounded-lg bg-[#F0F4FA] border border-[#DFE6F0] p-3.5 space-y-2 text-[13px] tabular-nums">
                  <div className="flex items-center justify-between text-[#17243A] font-medium">
                    <span>Example live deploy</span>
                    <span className="text-[#147D63]">42s build · Passed</span>
                  </div>
                  <div className="bg-white rounded px-2.5 py-1.5 border border-[#DFE6F0] flex items-center justify-between gap-2 text-[#30415D]">
                    <span>94.2% Cloudflare cache hit</span>
                    <span className="text-[#147D63] font-medium">0.04% 5xx</span>
                  </div>
                </div>
              </div>

              {/* Card 6: Uptime & Errors */}
              <div className="rounded-xl bg-[#FFFFFF] border border-[#DFE6F0] p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <ArchitecturalIconTile accent="teal">
                        <HeartPulse className="h-[18px] w-[18px]" />
                      </ArchitecturalIconTile>
                      <span className="text-[14px] font-medium text-[#475569]">
                        6. Uptime &amp; errors
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[13px] bg-[#F0F4FA] border border-[#DFE6F0] px-2.5 py-0.5 rounded text-[#17243A]">
                      <SentryIcon className="h-3.5 w-3.5 text-[#BF4256]" />
                      Sentry + Uptime
                    </span>
                  </div>
                  <h3 className="text-[20px] leading-[1.25] font-semibold text-[#17243A] m-0">
                    Catch downtime and error spikes in one place.
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                    Combine built-in HTTPS uptime and SSL certificate checks with Sentry error
                    counts and release health so you get a clear alert when something breaks.
                  </p>
                </div>

                <div className="rounded-lg bg-[#F0F4FA] border border-[#DFE6F0] p-3.5 space-y-2 text-[13px] tabular-nums">
                  <div className="flex items-center justify-between text-[#17243A] font-medium">
                    <span>api.example.com/health</span>
                    <span className="text-[#147D63]">Up · 118ms</span>
                  </div>
                  <div className="bg-white rounded px-2.5 py-1.5 border border-[#DFE6F0] flex items-center justify-between gap-2 text-[#30415D]">
                    <span>SSL valid 68 days</span>
                    <span className="text-[#A66A16] font-medium">2 new Sentry issues</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 07: How It Works (3 Steps) */}
        <section className="py-20 px-4 sm:px-6 bg-[#FFFFFF] border-y border-[#DFE6F0]">
          <div className="max-w-[1280px] mx-auto space-y-12">
            <div className="max-w-3xl space-y-3">
              <SectionEyebrow>Setup in three steps</SectionEyebrow>
              <h2 className="text-[32px] sm:text-[40px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#17243A] m-0">
                Go from scattered tabs to one workspace in minutes.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="rounded-xl bg-[#F7F9FC] border border-[#DFE6F0] p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <span className="inline-flex items-center text-[13px] font-semibold text-[#5157D9] bg-[#EEF0FF] border border-[#D8DCFF] px-2.5 py-1 rounded">
                    Step 1
                  </span>
                  <h3 className="text-[20px] font-semibold text-[#17243A] m-0">
                    Add your websites or apps
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                    Create a workspace and add each product you run. Keep live, staging, and test
                    versions separate so test traffic never skews live results.
                  </p>
                </div>
                <div className="pt-3 border-t border-[#DFE6F0] text-[14px] text-[#475569]">
                  Takes less than a minute
                </div>
              </div>

              <div className="rounded-xl bg-[#F7F9FC] border border-[#DFE6F0] p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <span className="inline-flex items-center text-[13px] font-semibold text-[#5157D9] bg-[#EEF0FF] border border-[#D8DCFF] px-2.5 py-1 rounded">
                    Step 2
                  </span>
                  <h3 className="text-[20px] font-semibold text-[#17243A] m-0">
                    Connect your tools in read-only mode
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                    Sign in with Google for Analytics, Search Console, or BigQuery Billing, or paste
                    read-only keys for Neon, Supabase, Cloudflare, Vercel, GitHub, or Sentry.
                  </p>
                </div>
                <div className="pt-3 border-t border-[#DFE6F0] text-[14px] text-[#475569]">
                  Tokens are encrypted and never shown again
                </div>
              </div>

              <div className="rounded-xl bg-[#F7F9FC] border border-[#DFE6F0] p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <span className="inline-flex items-center text-[13px] font-semibold text-[#5157D9] bg-[#EEF0FF] border border-[#D8DCFF] px-2.5 py-1 rounded">
                    Step 3
                  </span>
                  <h3 className="text-[20px] font-semibold text-[#17243A] m-0">
                    Check one page and get calm alerts
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                    Avenor syncs your data on schedule, compares products side by side, alerts you
                    when spend or errors jump, and sends weekly summaries.
                  </p>
                </div>
                <div className="pt-3 border-t border-[#DFE6F0] text-[14px] text-[#475569]">
                  Automatic background syncs + CSV/PDF exports
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 08: Multi-Product Table Example */}
        <section className="py-24 px-4 sm:px-6 bg-[#F7F9FC]">
          <div className="max-w-[1280px] mx-auto space-y-10">
            <div className="max-w-3xl space-y-4">
              <SectionEyebrow>Multi-product overview</SectionEyebrow>
              <h2 className="text-[32px] sm:text-[42px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#17243A] m-0">
                Run three products or twenty. Spot what needs attention in seconds.
              </h2>
              <p className="text-[17px] leading-[1.65] text-[#30415D] m-0">
                See every website and app in your workspace in one table—which one is growing in
                Google Search, which one had a cloud spend jump, and which one has an open alert.
              </p>
            </div>

            <div className="rounded-xl bg-[#FFFFFF] border border-[#C7D2E3] shadow-sm overflow-hidden">
              <div className="bg-[#F0F4FA] border-b border-[#DFE6F0] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[14px] font-semibold text-[#17243A]">
                  Example workspace overview (4 products)
                </span>
                <span className="text-[14px] text-[#475569] tabular-nums">
                  Last 30 days · Sample data
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left tabular-nums">
                  <thead>
                    <tr className="border-b border-[#DFE6F0] bg-[#F7F9FC] text-[14px] font-semibold text-[#475569]">
                      <th className="py-3.5 px-4">Product</th>
                      <th className="py-3.5 px-4 text-right">Visitors (30d)</th>
                      <th className="py-3.5 px-4 text-right">Search clicks (30d)</th>
                      <th className="py-3.5 px-4 text-right">Cloud spend</th>
                      <th className="py-3.5 px-4">Database size</th>
                      <th className="py-3.5 px-4">Uptime &amp; status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DFE6F0] text-[15px]">
                    <tr className="hover:bg-[#F7F9FC]">
                      <td className="py-4 px-4 font-semibold text-[#17243A]">
                        Checkout Web App{" "}
                        <span className="ml-1.5 text-[12px] font-medium bg-[#E7F6EF] text-[#147D63] border border-[#B9E6D2] px-2 py-0.5 rounded">
                          Live
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right font-medium text-[#17243A]">
                        48,920 <span className="text-[13px] text-[#147D63] ml-1">+14.2%</span>
                      </td>
                      <td className="py-4 px-4 text-right font-medium text-[#17243A]">19,410</td>
                      <td className="py-4 px-4 text-right font-medium text-[#17243A]">$1,284.60</td>
                      <td className="py-4 px-4 text-[#30415D]">18.4 GB Neon</td>
                      <td className="py-4 px-4 text-[14px] text-[#147D63] font-medium">
                        99.98% · All synced
                      </td>
                    </tr>

                    <tr className="hover:bg-[#F7F9FC]">
                      <td className="py-4 px-4 font-semibold text-[#17243A]">
                        Docs &amp; Marketing{" "}
                        <span className="ml-1.5 text-[12px] font-medium bg-[#E7F6EF] text-[#147D63] border border-[#B9E6D2] px-2 py-0.5 rounded">
                          Live
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right font-medium text-[#17243A]">
                        112,400 <span className="text-[13px] text-[#147D63] ml-1">+8.1%</span>
                      </td>
                      <td className="py-4 px-4 text-right font-medium text-[#17243A]">64,890</td>
                      <td className="py-4 px-4 text-right font-medium text-[#17243A]">$142.10</td>
                      <td className="py-4 px-4 text-[#30415D]">2.1 GB Supabase</td>
                      <td className="py-4 px-4 text-[14px] text-[#147D63] font-medium">
                        100% · All synced
                      </td>
                    </tr>

                    <tr className="hover:bg-[#F7F9FC]">
                      <td className="py-4 px-4 font-semibold text-[#17243A]">
                        Mobile App Backend{" "}
                        <span className="ml-1.5 text-[12px] font-medium bg-[#E7F6EF] text-[#147D63] border border-[#B9E6D2] px-2 py-0.5 rounded">
                          Live
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right font-medium text-[#17243A]">
                        14,210 <span className="text-[13px] text-[#475569] ml-1">-2.4%</span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <span className="text-[13px] text-[#475569] bg-[#F0F4FA] border border-[#DFE6F0] px-2 py-0.5 rounded">
                          Not connected
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right font-medium text-[#17243A]">
                        $618.90{" "}
                        <span className="ml-1 text-[12px] bg-[#FFF5E5] text-[#A66A16] border border-[#F5D9A6] px-1.5 py-0.5 rounded">
                          +31% jump
                        </span>
                      </td>
                      <td className="py-4 px-4 text-[#30415D]">9.8 GB Neon</td>
                      <td className="py-4 px-4 text-[14px] text-[#A66A16] font-medium">
                        99.41% · 1 open alert
                      </td>
                    </tr>

                    <tr className="hover:bg-[#F7F9FC]">
                      <td className="py-4 px-4 font-semibold text-[#17243A]">
                        Staging Preview{" "}
                        <span className="ml-1.5 text-[12px] font-medium bg-[#F0F4FA] text-[#30415D] border border-[#DFE6F0] px-2 py-0.5 rounded">
                          Staging
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right font-medium text-[#17243A]">
                        412 <span className="text-[13px] text-[#475569] ml-1">+0.9%</span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <span className="text-[13px] text-[#475569] bg-[#F0F4FA] border border-[#DFE6F0] px-2 py-0.5 rounded">
                          Not connected
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right font-medium text-[#17243A]">$38.40</td>
                      <td className="py-4 px-4 text-[#30415D]">1.2 GB Neon</td>
                      <td className="py-4 px-4 text-[14px] text-[#147D63] font-medium">
                        100% · All synced
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 09: Honest Numbers & Data Trust */}
        <section className="py-24 px-4 sm:px-6 bg-[#FFFFFF] border-y border-[#DFE6F0]">
          <div className="max-w-[1280px] mx-auto space-y-12">
            <div className="max-w-3xl space-y-4">
              <SectionEyebrow>Honest numbers</SectionEyebrow>
              <h2 className="text-[32px] sm:text-[42px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#17243A] m-0">
                A dashboard should never make you guess if a number is real.
              </h2>
              <p className="text-[17px] leading-[1.65] text-[#30415D] m-0">
                Every card in Avenor tells you where the number came from, when it last synced, and
                whether a flat line means zero activity or a delayed report.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="rounded-xl bg-[#F7F9FC] border border-[#DFE6F0] p-6 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <ArchitecturalIconTile accent="indigo">
                      <Clock3 className="h-[18px] w-[18px]" />
                    </ArchitecturalIconTile>
                    <h3 className="text-[19px] font-semibold text-[#17243A] m-0">
                      Every number shows its source
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                    Inspect any metric card to see the connected account, date window, timezone, and
                    exact time of the last successful sync.
                  </p>
                </div>

                <div className="rounded-lg bg-[#FFFFFF] border border-[#C7D2E3] p-4 space-y-2 text-[14px] shadow-2xs">
                  <div className="flex items-center justify-between text-[#17243A] font-semibold border-b border-[#DFE6F0] pb-2">
                    <span>Source details</span>
                    <span className="text-[#147D63]">Synced</span>
                  </div>
                  <div className="space-y-1 text-[#30415D]">
                    <div>Tool: Google Search Console</div>
                    <div>Site: example.com</div>
                    <div>Updated through: 2 days ago (Google delay)</div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#F7F9FC] border border-[#DFE6F0] p-6 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <ArchitecturalIconTile accent="teal">
                      <CheckCircle2 className="h-[18px] w-[18px]" />
                    </ArchitecturalIconTile>
                    <h3 className="text-[19px] font-semibold text-[#17243A] m-0">
                      Real zero vs. missing data
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                    Avenor never shows a fake <strong>0</strong> when a tool is disconnected,
                    waiting on its first sync, or delayed by the provider.
                  </p>
                </div>

                <div className="rounded-lg bg-[#FFFFFF] border border-[#C7D2E3] p-4 space-y-2 text-[13.5px] shadow-2xs">
                  <div className="rounded bg-[#E7F6EF] border border-[#B9E6D2] px-3 py-2 text-[#147D63] flex items-center justify-between">
                    <span className="font-semibold">0 errors reported</span>
                    <span>Sentry synced 8m ago</span>
                  </div>
                  <div className="rounded bg-[#FFF5E5] border border-[#F5D9A6] px-3 py-2 text-[#A66A16] flex items-center justify-between">
                    <span className="font-semibold">Provider delay</span>
                    <span>Google still finalizing</span>
                  </div>
                  <div className="rounded bg-[#F0F4FA] border border-[#DFE6F0] px-3 py-2 text-[#475569] flex items-center justify-between">
                    <span className="font-semibold">Not connected</span>
                    <span>No billing tool linked</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#F7F9FC] border border-[#DFE6F0] p-6 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <ArchitecturalIconTile accent="indigo">
                      <Info className="h-[18px] w-[18px]" />
                    </ArchitecturalIconTile>
                    <h3 className="text-[19px] font-semibold text-[#17243A] m-0">
                      Summaries linked to real numbers
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                    Optional workspace summaries check every number against your saved data and link
                    each point back to the source—so nothing is made up.
                  </p>
                </div>

                <div className="rounded-lg bg-[#FFFFFF] border border-[#C7D2E3] p-4 space-y-3 shadow-2xs">
                  <p className="text-[14px] leading-[1.55] text-[#17243A] m-0">
                    “Cloud spend on <strong>Mobile App Backend</strong> rose{" "}
                    <strong className="text-[#A66A16]">31.2% ($148.20)</strong> over the last 7
                    days, mostly in Cloud Run after the v1.9.0 release.”
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-medium">
                    <span className="rounded bg-[#EEF0FF] text-[#5157D9] border border-[#D8DCFF] px-2 py-0.5">
                      Google Cloud Billing
                    </span>
                    <span className="rounded bg-[#E7F6F7] text-[#168E99] border border-[#B8E5E8] px-2 py-0.5">
                      GitHub v1.9.0
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 10: Read-Only Security (#security) */}
        <section id="security" className="py-24 px-4 sm:px-6 bg-[#10192B] text-[#F8FAFC]">
          <div className="max-w-[1280px] mx-auto space-y-12">
            <div className="max-w-3xl space-y-4">
              <SectionEyebrow tone="dark">Security</SectionEyebrow>
              <h2 className="text-[32px] sm:text-[42px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#F8FAFC] m-0">
                Built to read only. Never touches your live apps or customer rows.
              </h2>
              <p className="text-[17px] leading-[1.65] text-[#CBD5E1] m-0">
                Avenor only asks for view access. There are no write buttons, no deploy triggers,
                and no queries against your customer tables.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl bg-[#19243B] border border-[#263554] p-6 sm:p-7 space-y-3">
                <div className="flex items-center gap-3">
                  <ArchitecturalIconTile tone="dark">
                    <EyeOff className="h-[18px] w-[18px]" />
                  </ArchitecturalIconTile>
                  <h3 className="text-[19px] font-semibold text-[#F8FAFC] m-0">
                    Read-only permissions everywhere
                  </h3>
                </div>
                <p className="text-[15px] leading-[1.65] text-[#CBD5E1] m-0">
                  Google connections ask only for read-only access. Token-based connections like
                  Neon, Supabase, Cloudflare, Vercel, GitHub, and Sentry are locked to read-only
                  endpoints.
                </p>
              </div>

              <div className="rounded-xl bg-[#19243B] border border-[#263554] p-6 sm:p-7 space-y-3">
                <div className="flex items-center gap-3">
                  <ArchitecturalIconTile tone="dark">
                    <Database className="h-[18px] w-[18px]" />
                  </ArchitecturalIconTile>
                  <h3 className="text-[19px] font-semibold text-[#F8FAFC] m-0">
                    Usage stats only—never customer tables
                  </h3>
                </div>
                <p className="text-[15px] leading-[1.65] text-[#CBD5E1] m-0">
                  For Neon and Supabase, Avenor reads storage size, compute hours, and connection
                  counts. We never ask for your database password or read your customer records.
                </p>
              </div>

              <div className="rounded-xl bg-[#19243B] border border-[#263554] p-6 sm:p-7 space-y-3">
                <div className="flex items-center gap-3">
                  <ArchitecturalIconTile tone="dark">
                    <KeyRound className="h-[18px] w-[18px]" />
                  </ArchitecturalIconTile>
                  <h3 className="text-[19px] font-semibold text-[#F8FAFC] m-0">
                    Encrypted keys and clean logs
                  </h3>
                </div>
                <p className="text-[15px] leading-[1.65] text-[#CBD5E1] m-0">
                  Saved tokens and API keys are encrypted before storage, hidden from browser
                  responses, and scrubbed automatically from server logs and support messages.
                </p>
              </div>

              <div className="rounded-xl bg-[#19243B] border border-[#263554] p-6 sm:p-7 space-y-3">
                <div className="flex items-center gap-3">
                  <ArchitecturalIconTile tone="dark">
                    <SlidersHorizontal className="h-[18px] w-[18px]" />
                  </ArchitecturalIconTile>
                  <h3 className="text-[19px] font-semibold text-[#F8FAFC] m-0">
                    Team roles and activity log
                  </h3>
                </div>
                <p className="text-[15px] leading-[1.65] text-[#CBD5E1] m-0">
                  Control who can view dashboards, connect tools, or manage billing with four clear
                  team roles (Owner, Admin, Analyst, and Viewer) plus a workspace activity log.
                </p>
              </div>
            </div>

            <div>
              <Link
                href="/security"
                className="inline-flex items-center gap-2 text-[15px] font-medium text-[#38BDF8] hover:underline no-underline"
              >
                <span>Read the full security overview</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 11: Fair Comparisons & Calm Alerts */}
        <section className="py-24 px-4 sm:px-6 bg-[#F7F9FC]">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-xl bg-[#FFFFFF] border border-[#DFE6F0] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <ArchitecturalIconTile accent="indigo">
                    <Scale className="h-[18px] w-[18px]" />
                  </ArchitecturalIconTile>
                  <span className="text-[14px] font-semibold text-[#5157D9]">Fair comparisons</span>
                </div>
                <h3 className="text-[24px] font-semibold text-[#17243A] m-0">
                  Built-in guards against misleading totals
                </h3>
                <p className="text-[16px] leading-[1.65] text-[#30415D] m-0">
                  Avenor adds numbers that make sense to combine—like sessions, search clicks, and
                  costs in the same currency—and stops invalid totals like mixing USD with EUR or
                  double-counting the same visitor across two sites.
                </p>
              </div>

              <div className="rounded-lg bg-[#F0F4FA] border border-[#DFE6F0] p-4 space-y-2 text-[14px]">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[#147D63] font-medium">
                  <span>Safely combined</span>
                  <span>Sessions · Search clicks · Same-currency spend</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[#A66A16] font-medium">
                  <span>Kept separate</span>
                  <span>Unique visitors per site · Mixed currencies</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#FFFFFF] border border-[#DFE6F0] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <ArchitecturalIconTile accent="teal">
                    <BellRing className="h-[18px] w-[18px]" />
                  </ArchitecturalIconTile>
                  <span className="text-[14px] font-semibold text-[#168E99]">
                    Alerts &amp; summaries
                  </span>
                </div>
                <h3 className="text-[24px] font-semibold text-[#17243A] m-0">
                  Alerts when something matters, without inbox noise
                </h3>
                <p className="text-[16px] leading-[1.65] text-[#30415D] m-0">
                  Set simple alert rules for daily spend, error spikes, downtime, or stale syncs
                  with quiet hours and cooldowns—plus weekly or monthly email summaries for your
                  team.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-[14px]">
                <div className="rounded bg-[#F0F4FA] border border-[#DFE6F0] px-3 py-2.5 text-[#17243A]">
                  Daily spend over <strong>$50</strong>
                </div>
                <div className="rounded bg-[#F0F4FA] border border-[#DFE6F0] px-3 py-2.5 text-[#17243A]">
                  Server errors over <strong>1.5%</strong>
                </div>
                <div className="rounded bg-[#F0F4FA] border border-[#DFE6F0] px-3 py-2.5 text-[#17243A]">
                  Site down <strong>2 checks in a row</strong>
                </div>
                <div className="rounded bg-[#F0F4FA] border border-[#DFE6F0] px-3 py-2.5 text-[#17243A]">
                  Sync delayed over <strong>12 hours</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 12: Who Uses Avenor */}
        <section className="py-20 px-4 sm:px-6 bg-[#FFFFFF] border-t border-[#DFE6F0]">
          <div className="max-w-[1280px] mx-auto space-y-12">
            <div className="max-w-3xl space-y-3">
              <SectionEyebrow>Who it is for</SectionEyebrow>
              <h2 className="text-[32px] sm:text-[40px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#17243A] m-0">
                Built for people who run more than one website or app.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="rounded-xl bg-[#F7F9FC] border border-[#DFE6F0] p-6 space-y-3">
                <span className="text-[14px] font-semibold text-[#5157D9]">Founders</span>
                <h3 className="text-[18px] font-semibold text-[#17243A] m-0">
                  Solo founders &amp; indie studios
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                  Check traffic, search growth, database size, and cloud bills across all your
                  projects in one morning check.
                </p>
              </div>

              <div className="rounded-xl bg-[#F7F9FC] border border-[#DFE6F0] p-6 space-y-3">
                <span className="text-[14px] font-semibold text-[#168E99]">
                  Product &amp; growth
                </span>
                <h3 className="text-[18px] font-semibold text-[#17243A] m-0">
                  Product &amp; marketing leads
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                  See how new releases affect search clicks and landing pages without asking
                  engineers to pull custom reports.
                </p>
              </div>

              <div className="rounded-xl bg-[#F7F9FC] border border-[#DFE6F0] p-6 space-y-3">
                <span className="text-[14px] font-semibold text-[#5157D9]">Engineering</span>
                <h3 className="text-[18px] font-semibold text-[#17243A] m-0">
                  Engineers watching costs &amp; uptime
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                  Share cloud spend, database growth, deploys, and uptime with your team without
                  handing out cloud admin logins.
                </p>
              </div>

              <div className="rounded-xl bg-[#F7F9FC] border border-[#DFE6F0] p-6 space-y-3">
                <span className="text-[14px] font-semibold text-[#168E99]">Agencies</span>
                <h3 className="text-[18px] font-semibold text-[#17243A] m-0">
                  Digital agencies &amp; studios
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
                  Keep every client site in one consistent view with read-only roles, weekly
                  summaries, and clean CSV or PDF exports.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 13: Connected Tools Table (#integrations) */}
        <section
          id="integrations"
          className="py-24 px-4 sm:px-6 bg-[#F7F9FC] border-t border-[#DFE6F0]"
        >
          <div className="max-w-[1280px] mx-auto space-y-10">
            <div className="max-w-3xl space-y-4">
              <SectionEyebrow>Connected tools</SectionEyebrow>
              <h2 className="text-[32px] sm:text-[42px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#17243A] m-0">
                What Avenor connects to and exactly what it reads.
              </h2>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#C7D2E3] bg-[#FFFFFF] shadow-2xs">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#C7D2E3] bg-[#F0F4FA] text-[14px] font-semibold text-[#17243A]">
                    <th className="py-3.5 px-4">Tool</th>
                    <th className="py-3.5 px-4">Area</th>
                    <th className="py-3.5 px-4">How it connects</th>
                    <th className="py-3.5 px-4">What Avenor reads</th>
                    <th className="py-3.5 px-4 text-right">Write access</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFE6F0] text-[14.5px]">
                  {CONNECTED_TOOLS_TABLE.map((row) => (
                    <tr key={row.provider} className="hover:bg-[#F7F9FC]">
                      <td className="py-3.5 px-4 font-semibold text-[#17243A]">
                        <div className="flex items-center gap-2.5">
                          <span className="h-6 w-6 rounded bg-[#F0F4FA] border border-[#DFE6F0] inline-flex items-center justify-center shrink-0">
                            {row.icon}
                          </span>
                          <span>{row.provider}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-[#30415D]">{row.area}</td>
                      <td className="py-3.5 px-4 text-[#30415D]">{row.authMode}</td>
                      <td className="py-3.5 px-4 text-[#30415D]">{row.reads}</td>
                      <td className="py-3.5 px-4 text-right text-[13px] font-semibold text-[#147D63]">
                        <span className="inline-flex items-center gap-1 bg-[#E7F6EF] border border-[#B9E6D2] px-2.5 py-0.5 rounded">
                          <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {row.writeAccess}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION 14: Pricing (#pricing) */}
        <PricingSectionInteractive />

        {/* SECTION 15: Frequently Asked Questions (#faq) */}
        <section id="faq" className="py-24 px-4 sm:px-6 bg-[#FFFFFF] border-t border-[#DFE6F0]">
          <div className="max-w-[1280px] mx-auto space-y-12">
            <div className="max-w-3xl space-y-4">
              <SectionEyebrow>Frequently asked questions</SectionEyebrow>
              <h2 className="text-[32px] sm:text-[40px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#17243A] m-0">
                Plain answers before you sign up.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {FAQ_ITEMS.map((item) => (
                <div
                  key={item.q}
                  className="rounded-xl bg-[#F7F9FC] border border-[#DFE6F0] p-6 space-y-2.5"
                >
                  <h3 className="text-[17px] leading-[1.35] font-semibold text-[#17243A] m-0">
                    {item.q}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#30415D] m-0">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 16: Final CTA & Early Access */}
        <section className="px-4 sm:px-6">
          <div className="max-w-7xl mx-auto my-16 rounded-2xl bg-[#10192B] px-6 sm:px-10 py-16 text-center border border-[#263554] space-y-6">
            <SectionEyebrow tone="dark" className="justify-center">
              Get started
            </SectionEyebrow>
            <h2 className="text-[32px] sm:text-[42px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#F8FAFC] max-w-3xl mx-auto m-0">
              Put every website and app you run in one clear view.
            </h2>
            <p className="text-[17px] leading-[1.65] text-[#CBD5E1] max-w-2xl mx-auto m-0">
              Create your workspace in under a minute, add your first product, and start your free
              14-day Pro trial with no credit card needed.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 bg-[#5157D9] hover:bg-[#4348C2] text-white px-6 py-3 rounded-lg font-medium text-[16px] no-underline transition-colors"
              >
                <span>Create free workspace</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center bg-[#19243B] hover:bg-[#233252] text-[#F8FAFC] border border-[#2E4066] px-6 py-3 rounded-lg font-medium text-[16px] no-underline transition-colors"
              >
                Sign in
              </Link>
            </div>
            <PrivateAccessRequestForm />
          </div>
        </section>
      </main>

      {/* SECTION 17: Footer */}
      <footer className="bg-[#F0F4FA] border-t border-[#DFE6F0] pt-16 pb-12 px-4 sm:px-6 text-[15px] text-[#30415D]">
        <div className="max-w-[1280px] mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Col 1 */}
            <div className="lg:col-span-2 space-y-4">
              <SignalAtlasLogo showWordmark showTag />
              <p className="text-[15px] leading-[1.6] text-[#30415D] max-w-sm m-0">
                A read-only dashboard for traffic, search clicks, cloud costs, databases, deploys,
                and uptime across all your websites and apps.
              </p>
            </div>

            {/* Col 2: Product */}
            <div className="space-y-3">
              <h4 className="text-[14px] font-semibold text-[#17243A] m-0">Product</h4>
              <ul className="space-y-2 list-none p-0 m-0 text-[14.5px]">
                <li>
                  <a
                    href="#how-it-works"
                    className="text-[#30415D] hover:text-[#17243A] no-underline"
                  >
                    How it works
                  </a>
                </li>
                <li>
                  <a
                    href="#what-it-tracks"
                    className="text-[#30415D] hover:text-[#17243A] no-underline"
                  >
                    What it tracks
                  </a>
                </li>
                <li>
                  <a
                    href="#integrations"
                    className="text-[#30415D] hover:text-[#17243A] no-underline"
                  >
                    Connected tools
                  </a>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    className="text-[#30415D] hover:text-[#17243A] no-underline"
                  >
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Security & Legal */}
            <div className="space-y-3">
              <h4 className="text-[14px] font-semibold text-[#17243A] m-0">Trust &amp; legal</h4>
              <ul className="space-y-2 list-none p-0 m-0 text-[14.5px]">
                <li>
                  <Link
                    href="/security"
                    className="text-[#30415D] hover:text-[#17243A] no-underline"
                  >
                    Security overview
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="text-[#30415D] hover:text-[#17243A] no-underline"
                  >
                    Privacy policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-[#30415D] hover:text-[#17243A] no-underline">
                    Terms of service
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Support */}
            <div className="space-y-3">
              <h4 className="text-[14px] font-semibold text-[#17243A] m-0">Support</h4>
              <ul className="space-y-2 list-none p-0 m-0 text-[14.5px]">
                <li>
                  <Link href="/help" className="text-[#30415D] hover:text-[#17243A] no-underline">
                    Help &amp; FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-[#30415D] hover:text-[#17243A] no-underline"
                  >
                    Contact support
                  </Link>
                </li>
                <li>
                  <a href="#faq" className="text-[#30415D] hover:text-[#17243A] no-underline">
                    Common questions
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 5: Account */}
            <div className="space-y-3">
              <h4 className="text-[14px] font-semibold text-[#17243A] m-0">Account</h4>
              <ul className="space-y-2 list-none p-0 m-0 text-[14.5px]">
                <li>
                  <Link href="/login" className="text-[#30415D] hover:text-[#17243A] no-underline">
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="text-[#30415D] hover:text-[#17243A] no-underline">
                    Create workspace
                  </Link>
                </li>
                <li>
                  <Link
                    href="/forgot-password"
                    className="text-[#30415D] hover:text-[#17243A] no-underline"
                  >
                    Reset password
                  </Link>
                </li>
                <li>
                  <Link
                    href="/verify-email"
                    className="text-[#30415D] hover:text-[#17243A] no-underline"
                  >
                    Verify email
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-[#DFE6F0] flex flex-col sm:flex-row items-center justify-between gap-4 text-[14px] text-[#475569]">
            <span>© 2026 Avenor. All rights reserved.</span>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/privacy" className="text-[#475569] hover:text-[#17243A] no-underline">
                Privacy policy
              </Link>
              <Link href="/terms" className="text-[#475569] hover:text-[#17243A] no-underline">
                Terms of service
              </Link>
              <Link href="/security" className="text-[#475569] hover:text-[#17243A] no-underline">
                Security
              </Link>
              <Link href="/contact" className="text-[#475569] hover:text-[#17243A] no-underline">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
