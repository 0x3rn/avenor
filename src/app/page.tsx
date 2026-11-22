import {
  ArrowRight,
  ChevronDown,
  Database,
  EyeOff,
  GitCommitHorizontal,
  Globe,
  HeartPulse,
  KeyRound,
  ReceiptText,
  ShieldCheck,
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
import { PublicSiteShell } from "@/components/marketing/public-site-shell";

const CONNECTED_TOOLS = [
  { name: "Google Analytics 4", icon: <GA4Icon className="h-4 w-4 text-[#5157D9]" /> },
  { name: "Search Console", icon: <GSCIcon className="h-4 w-4 text-[#168E99]" /> },
  { name: "Google Cloud Billing", icon: <GCPIcon className="h-4 w-4 text-[#5157D9]" /> },
  { name: "Neon Postgres", icon: <NeonIcon className="h-4 w-4 text-[#147D63]" /> },
  { name: "Supabase", icon: <SupabaseIcon className="h-4 w-4 text-[#147D63]" /> },
  { name: "Cloudflare", icon: <CloudflareIcon className="h-4 w-4 text-[#A66A16]" /> },
  { name: "Vercel", icon: <VercelIcon className="h-3.5 w-3.5 text-[#17243A]" /> },
  { name: "GitHub", icon: <GitHubIcon className="h-4 w-4 text-[#17243A]" /> },
  { name: "Sentry", icon: <SentryIcon className="h-4 w-4 text-[#BF4256]" /> },
];

const CAPABILITIES = [
  {
    title: "Website traffic",
    body: "Track active visitors, sessions, channels, and top landing pages from Google Analytics 4—plus live 30-minute activity when you need it.",
    accent: "indigo" as const,
    icon: <UsersRound className="h-[18px] w-[18px]" />,
  },
  {
    title: "Google Search",
    body: "Follow clicks, impressions, click rate, and average ranking from Search Console, with clear notes whenever Google’s 48-hour reporting delay applies.",
    accent: "teal" as const,
    icon: <Globe className="h-[18px] w-[18px]" />,
  },
  {
    title: "Cloud costs",
    body: "Read your Google Cloud BigQuery billing export to see gross spend, credits, and net cost per product before the monthly invoice lands.",
    accent: "indigo" as const,
    icon: <ReceiptText className="h-[18px] w-[18px]" />,
  },
  {
    title: "Databases",
    body: "Watch storage growth, compute hours, and connections in Neon and Supabase through management usage APIs—never touching customer rows.",
    accent: "teal" as const,
    icon: <Database className="h-[18px] w-[18px]" />,
  },
  {
    title: "Deploys & hosting",
    body: "Line up Vercel deploys, GitHub releases, and Cloudflare traffic next to your charts so you know what changed right before a number moved.",
    accent: "indigo" as const,
    icon: <GitCommitHorizontal className="h-[18px] w-[18px]" />,
  },
  {
    title: "Uptime & errors",
    body: "Combine built-in HTTPS uptime and SSL checks with Sentry error trends and calm threshold alerts with quiet hours.",
    accent: "teal" as const,
    icon: <HeartPulse className="h-[18px] w-[18px]" />,
  },
];

const SECURITY_PILLARS = [
  {
    icon: <EyeOff className="h-[18px] w-[18px]" />,
    accent: "indigo" as const,
    title: "Read-only permissions everywhere",
    body: "Every Google login and provider token asks only for view access. There are no deploy triggers, DNS edits, or cloud write endpoints in Avenor.",
  },
  {
    icon: <Database className="h-[18px] w-[18px]" />,
    accent: "teal" as const,
    title: "Usage stats only—never customer tables",
    body: "For Neon and Supabase, Avenor reads storage size and compute metrics only. We never ask for your database password or query customer data.",
  },
  {
    icon: <ShieldCheck className="h-[18px] w-[18px]" />,
    accent: "indigo" as const,
    title: "Real zero vs. missing data",
    body: "Avenor never fills in a fake 0 when a connection breaks or a report is delayed. Every card shows its source, sync time, or exact status.",
  },
  {
    icon: <KeyRound className="h-[18px] w-[18px]" />,
    accent: "teal" as const,
    title: "Encrypted tokens & activity log",
    body: "Saved tokens are encrypted before storage, hidden from browser responses, scrubbed from logs, and governed by workspace roles.",
  },
];

const FAQ_ITEMS = [
  {
    q: "Can Avenor change my website, cloud settings, deploys, or database?",
    a: "No. Every connection is strictly read-only. Avenor has no buttons or code paths that deploy code, change DNS, edit cloud budgets, or query your customer tables.",
  },
  {
    q: "Does Avenor read customer records from Neon or Supabase?",
    a: "Never. Avenor only reads high-level usage numbers—storage size, compute hours, and connection counts—through the provider’s management API.",
  },
  {
    q: "What happens when a tool is not connected or delayed?",
    a: "Avenor never shows a misleading 0. It clearly labels the card as Not connected, Delayed, Permission needed, or Sync failed so you always know what is real.",
  },
  {
    q: "Do I need a credit card for the 14-day Pro trial?",
    a: "No. Every new workspace starts with 14 days of Pro automatically with no card required. If you do not upgrade, it moves to the Free plan ($0/month) with zero charges.",
  },
  {
    q: "What happens to my history if I downgrade to Free?",
    a: "Nothing is deleted. Your first product keeps syncing daily, and any extra products pause safely in read-only mode until you archive them or upgrade.",
  },
  {
    q: "Why do Search Console clicks and Google Analytics visits differ?",
    a: "Search Console counts clicks on Google results (with a 24–48 hour delay), while Google Analytics counts visits after your page loads. Avenor shows both side by side and notes the delay.",
  },
];

export default function HomePage() {
  return (
    <PublicSiteShell>
      {/* 1. HERO: Clear value statement + single focused interactive preview */}
      <section className="bg-[#F7F9FC] border-b border-[#DFE6F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-14 sm:pt-20 pb-16 sm:pb-24 space-y-12">
          <div className="max-w-3xl space-y-6">
            <p className="inline-flex items-center gap-2 rounded-[10px] bg-[#EEF0FF] border border-[#CED3FF] px-3 py-1 text-[14px] font-medium text-[#5157D9]">
              <span className="h-2 w-2 rounded-full bg-[#5157D9]" aria-hidden="true" />
              <span>Read-only workspace for websites and apps</span>
            </p>

            <h1 className="text-[36px] sm:text-[50px] lg:text-[56px] leading-[1.08] font-semibold tracking-[-0.03em] text-[#17243A]">
              See traffic, cloud costs, and uptime for every website and app you run.
            </h1>

            <p className="text-[18px] leading-[1.65] text-[#30415D] max-w-[58ch]">
              Connect analytics, search, cloud billing, databases, and hosting in read-only mode.
              Check every product on one calm page instead of ten browser tabs.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[10px] bg-[#5157D9] hover:bg-[#4047BD] text-white font-medium text-[16px] no-underline transition-colors duration-150"
              >
                <span>Create free workspace</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center h-12 px-5 rounded-[10px] bg-[#FFFFFF] hover:bg-[#F0F4FA] border border-[#C7D2E3] text-[#17243A] font-medium text-[16px] no-underline transition-colors duration-150"
              >
                See how it works
              </a>
            </div>

            <p className="text-[14px] text-[#475569]">
              Free 14-day Pro trial · No credit card needed · Strictly read-only access
            </p>
          </div>

          <HeroProductCommandFrame />
        </div>
      </section>

      {/* 2. CONNECTED TOOLS BAR: Clean, compact, single mention */}
      <section
        id="integrations"
        className="bg-[#FFFFFF] border-b border-[#DFE6F0] py-10 px-4 sm:px-6"
      >
        <div className="max-w-[1280px] mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[14px] font-semibold text-[#17243A]">
              Connects read-only to the stack you already use
            </span>
            <Link
              href="/security"
              className="text-[14px] font-medium text-[#5157D9] hover:underline no-underline"
            >
              Inspect exact read-only permissions →
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {CONNECTED_TOOLS.map((tool) => (
              <span
                key={tool.name}
                className="inline-flex items-center gap-2 rounded-[10px] border border-[#DFE6F0] bg-[#F7F9FC] px-3.5 py-2 text-[14px] font-medium text-[#17243A]"
              >
                {tool.icon}
                <span>{tool.name}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS: Organized by product, not by vendor */}
      <section
        id="how-it-works"
        className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F7F9FC] border-b border-[#DFE6F0]"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionEyebrow>How it works</SectionEyebrow>
            <h2 className="text-[30px] sm:text-[38px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#17243A]">
              Group everything around the products you ship, not the tools you rent.
            </h2>
            <p className="text-[17px] leading-[1.65] text-[#30415D]">
              Add each website or app once, keep its Production, Staging, and Development versions
              separate, and attach your read-only tools underneath.
            </p>

            <ol className="space-y-4 list-none p-0 m-0 pt-2">
              <li className="flex items-start gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] bg-[#EEF0FF] border border-[#CED3FF] text-[13px] font-semibold text-[#5157D9]">
                  1
                </span>
                <div>
                  <h3 className="text-[16px] font-semibold text-[#17243A]">
                    Add your websites or apps
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#475569] mt-0.5 mb-0">
                    Register each product with clean live, staging, and test separation so test
                    traffic never skews live numbers.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] bg-[#EEF0FF] border border-[#CED3FF] text-[13px] font-semibold text-[#5157D9]">
                  2
                </span>
                <div>
                  <h3 className="text-[16px] font-semibold text-[#17243A]">
                    Connect tools in read-only mode
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#475569] mt-0.5 mb-0">
                    Sign in with Google or paste read-only tokens. Keys are encrypted before storage
                    and never shown again.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] bg-[#EEF0FF] border border-[#CED3FF] text-[13px] font-semibold text-[#5157D9]">
                  3
                </span>
                <div>
                  <h3 className="text-[16px] font-semibold text-[#17243A]">
                    Check one page and get calm alerts
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#475569] mt-0.5 mb-0">
                    Compare every product in one table, export CSV or PDF reports, and get notified
                    when spend or errors jump.
                  </p>
                </div>
              </li>
            </ol>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE6F0] shadow-[0_1px_2px_rgba(23,36,58,0.04)] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#DFE6F0]">
                <div>
                  <p className="text-[13px] text-[#475569]">Example product</p>
                  <p className="text-[17px] font-semibold text-[#17243A]">Checkout Web App</p>
                </div>
                <span className="rounded-[10px] bg-[#E7F6EF] border border-[#B9E6D2] px-2.5 py-1 text-[13px] font-medium text-[#147D63]">
                  Live and test kept separate
                </span>
              </div>

              <div className="space-y-3">
                <div className="rounded-[10px] border-2 border-[#5157D9] bg-[#F7F9FC] p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[15px] font-semibold text-[#17243A]">Production</div>
                    <div className="text-[13px] font-mono text-[#475569]">checkout.example.com</div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-[12.5px] font-medium text-[#30415D]">
                    <span className="rounded-[10px] bg-[#FFFFFF] border border-[#DFE6F0] px-2.5 py-1">
                      GA4
                    </span>
                    <span className="rounded-[10px] bg-[#FFFFFF] border border-[#DFE6F0] px-2.5 py-1">
                      Search Console
                    </span>
                    <span className="rounded-[10px] bg-[#FFFFFF] border border-[#DFE6F0] px-2.5 py-1">
                      Cloud Billing
                    </span>
                    <span className="rounded-[10px] bg-[#FFFFFF] border border-[#DFE6F0] px-2.5 py-1">
                      Neon Main
                    </span>
                  </div>
                </div>

                <div className="rounded-[10px] border border-[#DFE6F0] bg-[#FFFFFF] p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[15px] font-semibold text-[#17243A]">Staging</div>
                    <div className="text-[13px] font-mono text-[#475569]">staging.example.com</div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-[12.5px] text-[#475569]">
                    <span className="rounded-[10px] bg-[#F0F4FA] px-2.5 py-1">Vercel Previews</span>
                    <span className="rounded-[10px] bg-[#F0F4FA] px-2.5 py-1">Neon Staging</span>
                    <span className="rounded-[10px] bg-[#F0F4FA] px-2.5 py-1">Sentry Staging</span>
                  </div>
                </div>

                <div className="rounded-[10px] border border-[#DFE6F0] bg-[#FFFFFF] p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[15px] font-semibold text-[#17243A]">Development</div>
                    <div className="text-[13px] font-mono text-[#475569]">dev.example.com</div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-[12.5px] text-[#475569]">
                    <span className="rounded-[10px] bg-[#F0F4FA] px-2.5 py-1">GitHub Actions</span>
                    <span className="rounded-[10px] bg-[#F0F4FA] px-2.5 py-1">Neon Dev</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHAT IT TRACKS: Clean 6-item grid with zero visual clutter */}
      <section id="what-it-tracks" className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FFFFFF]">
        <div className="max-w-[1280px] mx-auto space-y-12">
          <div className="max-w-2xl space-y-3">
            <SectionEyebrow>What Avenor tracks</SectionEyebrow>
            <h2 className="text-[30px] sm:text-[38px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#17243A]">
              Six core views for every product you run.
            </h2>
            <p className="text-[17px] leading-[1.65] text-[#30415D]">
              One consistent place for traffic, search, cloud bills, databases, deploys, and uptime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((item) => (
              <div
                key={item.title}
                className="rounded-[16px] border border-[#DFE6F0] bg-[#F7F9FC] p-6 space-y-3"
              >
                <ArchitecturalIconTile accent={item.accent}>{item.icon}</ArchitecturalIconTile>
                <h3 className="text-[18px] font-semibold text-[#17243A]">{item.title}</h3>
                <p className="text-[15px] leading-[1.65] text-[#30415D]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. READ-ONLY SECURITY & HONEST DATA (Cohesive Light Architectural Band) */}
      <section
        id="security"
        className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F0F4FA] border-y border-[#DFE6F0]"
      >
        <div className="max-w-[1280px] mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <SectionEyebrow>Security &amp; honest numbers</SectionEyebrow>
              <h2 className="text-[30px] sm:text-[38px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#17243A]">
                Built to read only. Never touches your live apps or customer rows.
              </h2>
              <p className="text-[17px] leading-[1.65] text-[#30415D]">
                Avenor asks only for view access and labels every card with its source, sync time,
                and real status—so you never guess if a number is zero or missing.
              </p>
            </div>
            <Link
              href="/security"
              className="inline-flex items-center gap-2 h-11 shrink-0 rounded-[10px] border border-[#C7D2E3] bg-[#FFFFFF] hover:bg-[#F7F9FC] px-4 text-[15px] font-medium text-[#17243A] no-underline transition-colors"
            >
              <span>Read security overview</span>
              <ArrowRight className="h-4 w-4 text-[#5157D9]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SECURITY_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE6F0] shadow-[0_1px_2px_rgba(23,36,58,0.04)] p-6 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <ArchitecturalIconTile accent={pillar.accent}>
                    {pillar.icon}
                  </ArchitecturalIconTile>
                  <h3 className="text-[17px] font-semibold text-[#17243A]">{pillar.title}</h3>
                </div>
                <p className="text-[15px] leading-[1.65] text-[#30415D]">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PRICING */}
      <PricingSectionInteractive />

      {/* 7. CONCISE ACCORDION FAQ + CLEAN LIGHT FINAL CTA */}
      <section
        id="faq"
        className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FFFFFF] border-t border-[#DFE6F0]"
      >
        <div className="max-w-[960px] mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <SectionEyebrow>Questions</SectionEyebrow>
              <h2 className="text-[30px] sm:text-[38px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#17243A]">
                Plain answers before you sign up.
              </h2>
            </div>
            <Link
              href="/help"
              className="text-[15px] font-medium text-[#5157D9] hover:underline no-underline"
            >
              Visit Help &amp; Support →
            </Link>
          </div>

          <div className="divide-y divide-[#DFE6F0] rounded-[16px] border border-[#DFE6F0] bg-[#FFFFFF]">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="group p-5 sm:p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-[#17243A] [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-[#475569] transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#30415D] max-w-[66ch]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA: Crisp Light Framed Card (Zero Dark-Text-on-Dark Traps) */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#F7F9FC] border-t border-[#DFE6F0]">
        <div className="max-w-[1040px] mx-auto rounded-[16px] bg-[#FFFFFF] border border-[#DFE6F0] shadow-[0_1px_2px_rgba(23,36,58,0.04)] px-6 sm:px-12 py-12 sm:py-16 text-center space-y-6">
          <SectionEyebrow className="justify-center">Get started</SectionEyebrow>
          <h2 className="text-[30px] sm:text-[40px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#17243A] max-w-2xl mx-auto">
            Put every website and app you run in one clear view.
          </h2>
          <p className="text-[17px] leading-[1.65] text-[#30415D] max-w-xl mx-auto">
            Create your workspace in under a minute and start your free 14-day Pro trial with no
            credit card needed.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-1">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 h-12 bg-[#5157D9] hover:bg-[#4047BD] text-white px-6 rounded-[10px] font-medium text-[16px] no-underline transition-colors duration-150"
            >
              <span>Create free workspace</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center h-12 bg-[#FFFFFF] hover:bg-[#F0F4FA] text-[#17243A] border border-[#C7D2E3] px-6 rounded-[10px] font-medium text-[16px] no-underline transition-colors duration-150"
            >
              Sign in
            </Link>
          </div>
          <PrivateAccessRequestForm />
        </div>
      </section>
    </PublicSiteShell>
  );
}
