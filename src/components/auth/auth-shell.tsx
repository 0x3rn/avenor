import { SignalAtlasLogo } from "@avenor/ui";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  KeyRound,
  Layers,
  Lock,
  Radar,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import type * as React from "react";

export type AuthShellVariant = "login" | "signup" | "forgot-password" | "verify-email";

export function AuthShell({
  eyebrow = "Workspace access",
  title,
  subtitle,
  variant = "login",
  children,
  footerSlot,
}: {
  eyebrow?: string;
  title: string;
  subtitle: string;
  variant?: AuthShellVariant;
  children: React.ReactNode;
  footerSlot?: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#F7F9FC] text-[#30415D]">
      {/* Left 50%: Form Column */}
      <div className="flex flex-col justify-between px-4 py-6 sm:px-8 lg:px-12 xl:px-16 bg-[#F7F9FC]">
        <header className="flex items-center justify-between gap-4">
          <Link href="/" className="no-underline">
            <SignalAtlasLogo showTag />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#475569] hover:text-[#17243A] no-underline transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to homepage</span>
          </Link>
        </header>

        <main className="w-full max-w-[440px] mx-auto my-10">
          <div className="bg-[#FFFFFF] border border-[#DFE6F0] rounded-xl p-6 sm:p-8 shadow-[0_1px_2px_rgba(23,36,58,0.04)] space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#5157D9]">
                <span className="h-2 w-2 rounded-full bg-[#5157D9]" aria-hidden="true" />
                <span>{eyebrow}</span>
              </div>
              <h1 className="text-[26px] sm:text-[28px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#17243A] m-0">
                {title}
              </h1>
              <p className="text-[15px] leading-[1.6] text-[#475569] m-0">{subtitle}</p>
            </div>

            {children}

            {footerSlot ? (
              <div className="pt-4 border-t border-[#DFE6F0] text-[14px] text-[#475569]">
                {footerSlot}
              </div>
            ) : null}
          </div>
        </main>

        <footer className="flex flex-wrap items-center justify-between gap-3 text-[14px] text-[#475569]">
          <span>© 2026 Avenor</span>
          <span>Read-only connections only</span>
        </footer>
      </div>

      {/* Right 50%: Contextual Dark Showcase Panel */}
      <aside
        aria-label="Avenor overview"
        className="hidden lg:flex flex-col justify-between bg-[#10192B] border-l border-[#263554] p-10 xl:p-14 text-[#F8FAFC]"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-md bg-[#19243B] border border-[#263554] px-3 py-1.5 text-[14px] text-[#CBD5E1]">
            <ShieldCheck className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
            <span>Strictly read-only connections</span>
          </span>
        </div>

        <div className="my-auto py-8 max-w-[520px]">
          {variant === "login" ? <LoginShowcasePanel /> : null}
          {variant === "signup" ? <SignupShowcasePanel /> : null}
          {variant === "forgot-password" ? <ForgotPasswordShowcasePanel /> : null}
          {variant === "verify-email" ? <VerifyEmailShowcasePanel /> : null}
        </div>

        <div className="pt-6 border-t border-[#263554] flex items-center justify-between gap-4 text-[14px] text-[#CBD5E1]">
          <span>
            Protected with encrypted sign-in sessions and team-level workspace permissions.
          </span>
        </div>
      </aside>
    </div>
  );
}

function LoginShowcasePanel() {
  const products = [
    {
      name: "Storefront Web App",
      env: "Live",
      freshness: "GA4 synced 9m ago",
      secondary: "Cloud billing synced 2h ago",
      status: "All uptime checks up",
      metrics: "48,920 visitors · $1,284.60 this month",
    },
    {
      name: "Docs & Marketing Site",
      env: "Live",
      freshness: "Search Console synced 18m ago",
      secondary: "Cloudflare synced 4m ago",
      status: "All uptime checks up",
      metrics: "64,890 clicks · 94.2% cache hit",
    },
    {
      name: "Mobile App Backend",
      env: "Live",
      freshness: "Neon & Sentry synced 6m ago",
      secondary: "Cloud billing synced 2h ago",
      status: "99.98% crash-free · 18.4 GB Neon",
      metrics: "14,210 visitors · $618.90 this month",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#38BDF8]">
          <span className="h-2 w-2 rounded-full bg-[#38BDF8]" aria-hidden="true" />
          <span>Example morning view</span>
        </div>
        <h2 className="text-[28px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#F8FAFC] m-0">
          All your websites and apps, ready in one view.
        </h2>
        <p className="text-[16px] leading-[1.6] text-[#CBD5E1] m-0">
          Check traffic, Google Search clicks, cloud spend, database size, deploys, and uptime
          without opening ten browser tabs.
        </p>
      </div>

      <div className="rounded-xl bg-[#19243B] border border-[#263554] divide-y divide-[#263554] overflow-hidden">
        <div className="px-4 py-3 bg-[#131D31] flex items-center justify-between text-[13px] text-[#CBD5E1]">
          <span>Example products (3 active)</span>
          <span className="text-[#34D399]">Syncing normally</span>
        </div>
        {products.map((product) => (
          <div key={product.name} className="p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[15px] font-semibold text-[#F8FAFC]">{product.name}</span>
                <span className="rounded bg-[#10192B] border border-[#263554] px-2 py-0.5 text-[12px] text-[#38BDF8]">
                  {product.env}
                </span>
              </div>
              <span className="text-[13px] tabular-nums text-[#E2E8F0]">{product.metrics}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#CBD5E1]">
              <span className="rounded bg-[#10192B] border border-[#263554] px-2 py-0.5">
                {product.freshness}
              </span>
              <span className="rounded bg-[#10192B] border border-[#263554] px-2 py-0.5">
                {product.secondary}
              </span>
              <span className="rounded bg-[#147D63]/20 border border-[#147D63]/40 text-[#34D399] px-2 py-0.5">
                {product.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SignupShowcasePanel() {
  const highlights = [
    {
      icon: Layers,
      title: "Up to 5 websites or apps and 20 connected tools",
      body: "Keep live, staging, and test versions separate across Google Analytics, Search Console, Google Cloud Billing, Neon, Supabase, Cloudflare, Vercel, GitHub, and Sentry.",
    },
    {
      icon: Clock3,
      title: "Automatic syncs every 6 hours",
      body: "Your numbers stay up to date in the background without exporting spreadsheets, plus manual refreshes when you need them.",
    },
    {
      icon: Radar,
      title: "5 uptime checks and 15 alert rules",
      body: "Check website availability and SSL certificates alongside alerts for cost spikes, traffic drops, and error surges.",
    },
    {
      icon: KeyRound,
      title: "Strictly read-only and encrypted",
      body: "Avenor can never change your cloud settings or read rows from your customer database tables.",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#38BDF8]">
          <span className="h-2 w-2 rounded-full bg-[#38BDF8]" aria-hidden="true" />
          <span>Included in your 14-day Pro trial</span>
        </div>
        <h2 className="text-[28px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#F8FAFC] m-0">
          See every product you run on one clear page.
        </h2>
      </div>

      <div className="space-y-3.5">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-xl bg-[#19243B] border border-[#263554] p-4 flex items-start gap-3.5"
            >
              <div className="h-8 w-8 rounded-lg bg-[#10192B] border border-[#263554] flex items-center justify-center shrink-0 mt-0.5">
                <Icon className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[15px] font-semibold text-[#F8FAFC] m-0">{item.title}</h3>
                <p className="text-[14px] leading-[1.55] text-[#CBD5E1] m-0">{item.body}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ForgotPasswordShowcasePanel() {
  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#38BDF8]">
          <span className="h-2 w-2 rounded-full bg-[#38BDF8]" aria-hidden="true" />
          <span>Account safety</span>
        </div>
        <h2 className="text-[28px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#F8FAFC] m-0">
          Older sessions sign out automatically when you reset.
        </h2>
        <p className="text-[16px] leading-[1.6] text-[#CBD5E1] m-0">
          Password reset links expire after 60 minutes, work only once, and sign out any older
          browser sessions on your other devices right away.
        </p>
      </div>

      <div className="rounded-xl bg-[#19243B] border border-[#263554] p-5 space-y-3">
        <div className="flex items-center gap-3 text-[14px] text-[#E2E8F0]">
          <Lock className="h-4 w-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
          <span>One-time reset link valid for 60 minutes</span>
        </div>
        <div className="flex items-center gap-3 text-[14px] text-[#E2E8F0]">
          <ShieldCheck className="h-4 w-4 text-[#34D399] shrink-0" aria-hidden="true" />
          <span>Signs out older devices automatically after you pick a new password</span>
        </div>
      </div>
    </div>
  );
}

function VerifyEmailShowcasePanel() {
  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#38BDF8]">
          <span className="h-2 w-2 rounded-full bg-[#38BDF8]" aria-hidden="true" />
          <span>Email confirmation</span>
        </div>
        <h2 className="text-[28px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#F8FAFC] m-0">
          Make sure alerts and summaries reach the right inbox.
        </h2>
        <p className="text-[16px] leading-[1.6] text-[#CBD5E1] m-0">
          Confirming your email lets Avenor send you threshold alerts, unusual-change notices, and
          weekly summaries.
        </p>
      </div>

      <div className="rounded-xl bg-[#19243B] border border-[#263554] p-5 space-y-3">
        <div className="flex items-center gap-3 text-[14px] text-[#E2E8F0]">
          <CheckCircle2 className="h-4 w-4 text-[#34D399] shrink-0" aria-hidden="true" />
          <span>Turns on email alerts and weekly summaries for your account</span>
        </div>
        <div className="flex items-center gap-3 text-[14px] text-[#E2E8F0]">
          <ShieldCheck className="h-4 w-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
          <span>Confirms only verified team members receive workspace reports</span>
        </div>
      </div>
    </div>
  );
}
