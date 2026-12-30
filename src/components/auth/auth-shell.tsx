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

export type AuthShellVariant =
  | "login"
  | "signup"
  | "forgot-password"
  | "reset-password"
  | "verify-email";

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
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#FFFFFF] text-[#30415D]">
      {/* Left 50%: Form Column */}
      <div className="flex flex-col justify-between px-4 py-6 sm:px-8 lg:px-12 xl:px-16 bg-[#FFFFFF]">
        <header className="flex items-center justify-between gap-4">
          <Link href="/" className="no-underline inline-flex items-center min-h-[44px] shrink-0">
            <SignalAtlasLogo />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 min-h-[44px] text-[14px] font-medium text-[#475569] hover:text-[#17243A] no-underline whitespace-nowrap transition-colors"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to homepage</span>
          </Link>
        </header>

        <main className="w-full max-w-[440px] mx-auto my-8">
          <div className="bg-[#FFFFFF] border border-[#DFE6F0] rounded-[16px] p-6 sm:p-8 shadow-[0_1px_2px_rgba(23,36,58,0.04)] space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#5157D9]">
                <span className="h-2 w-2 rounded-full bg-[#5157D9]" aria-hidden="true" />
                <span>{eyebrow}</span>
              </div>
              <h1 className="text-[26px] sm:text-[28px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#17243A]">
                {title}
              </h1>
              <p className="text-[15px] leading-[1.6] text-[#475569]">{subtitle}</p>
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
          <span>Strictly read-only connections</span>
        </footer>
      </div>

      {/* Right 50%: Cohesive Calm Light Editorial Showcase Panel */}
      <aside
        aria-label="Avenor overview"
        className="hidden lg:flex flex-col justify-between bg-[#F0F4FA] border-l border-[#DFE6F0] p-10 xl:p-14 text-[#30415D]"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-[10px] bg-[#FFFFFF] border border-[#DFE6F0] px-3 py-1.5 text-[14px] font-medium text-[#17243A] shadow-[0_1px_2px_rgba(23,36,58,0.04)]">
            <ShieldCheck className="h-4 w-4 text-[#147D63]" aria-hidden="true" />
            <span>Strictly read-only connections</span>
          </span>
        </div>

        <div className="my-auto py-8 max-w-[500px]">
          {variant === "login" ? <LoginShowcasePanel /> : null}
          {variant === "signup" ? <SignupShowcasePanel /> : null}
          {variant === "forgot-password" || variant === "reset-password" ? (
            <ForgotPasswordShowcasePanel />
          ) : null}
          {variant === "verify-email" ? <VerifyEmailShowcasePanel /> : null}
        </div>

        <div className="pt-6 border-t border-[#DFE6F0] flex items-center justify-between gap-4 text-[14px] text-[#475569]">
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
      status: "All checks up",
      metrics: "48,920 visitors · $1,284.60/mo",
      sources: "GA4 · Google Cloud Billing · Vercel",
    },
    {
      name: "Docs & Marketing Site",
      env: "Live",
      status: "All checks up",
      metrics: "64,890 clicks · 94.2% cache hit",
      sources: "Search Console · Cloudflare",
    },
    {
      name: "Mobile App Backend",
      env: "Live",
      status: "99.98% uptime",
      metrics: "18.4 GB Neon · $618.90/mo",
      sources: "Neon · Sentry · Google Cloud Billing",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#5157D9]">
          <span className="h-2 w-2 rounded-full bg-[#5157D9]" aria-hidden="true" />
          <span>Example morning view</span>
        </div>
        <h2 className="text-[28px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#17243A]">
          All your websites and apps, ready in one view.
        </h2>
        <p className="text-[16px] leading-[1.6] text-[#30415D]">
          Check traffic, search clicks, cloud spend, database size, deploys, and uptime without
          opening ten separate tabs.
        </p>
      </div>

      <div className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE6F0] shadow-[0_1px_2px_rgba(23,36,58,0.04)] divide-y divide-[#DFE6F0] overflow-hidden">
        <div className="px-4 py-3 bg-[#F7F9FC] flex items-center justify-between text-[13px] text-[#475569]">
          <span className="font-medium text-[#17243A]">Example products (3 active)</span>
          <span className="font-medium text-[#147D63]">Syncing normally</span>
        </div>
        {products.map((product) => (
          <div key={product.name} className="p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[15px] font-semibold text-[#17243A]">{product.name}</span>
                <span className="rounded-[10px] bg-[#EEF0FF] border border-[#CED3FF] px-2 py-0.5 text-[12px] font-medium text-[#5157D9]">
                  {product.env}
                </span>
              </div>
              <span className="text-[13px] font-medium text-[#147D63]">{product.status}</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#475569]">
              <span className="tabular-nums font-medium text-[#30415D]">{product.metrics}</span>
              <span>{product.sources}</span>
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
      title: "Up to 5 websites or apps and 20 tools",
      body: "Keep live, staging, and test versions separate across analytics, search, billing, databases, and hosting.",
    },
    {
      icon: Clock3,
      title: "Automatic syncs every 6 hours",
      body: "Your numbers stay up to date in the background, plus manual refreshes whenever you need them.",
    },
    {
      icon: Radar,
      title: "5 uptime checks and 15 alert rules",
      body: "Watch site availability and SSL certificates alongside alerts for cost jumps and error spikes.",
    },
    {
      icon: KeyRound,
      title: "Strictly read-only and encrypted",
      body: "Avenor never changes your cloud settings or reads rows from your customer database tables.",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#5157D9]">
          <span className="h-2 w-2 rounded-full bg-[#5157D9]" aria-hidden="true" />
          <span>Included in your 14-day Pro trial</span>
        </div>
        <h2 className="text-[28px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#17243A]">
          See every product you run on one clear page.
        </h2>
      </div>

      <div className="space-y-3">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE6F0] shadow-[0_1px_2px_rgba(23,36,58,0.04)] p-4 flex items-start gap-3.5"
            >
              <div className="h-9 w-9 rounded-[10px] bg-[#EEF0FF] border border-[#CED3FF] flex items-center justify-center shrink-0 mt-0.5">
                <Icon className="h-4 w-4 text-[#5157D9]" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[15px] font-semibold text-[#17243A]">{item.title}</h3>
                <p className="text-[14px] leading-[1.55] text-[#475569]">{item.body}</p>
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
        <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#5157D9]">
          <span className="h-2 w-2 rounded-full bg-[#5157D9]" aria-hidden="true" />
          <span>Account safety</span>
        </div>
        <h2 className="text-[28px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#17243A]">
          Older sessions sign out automatically when you reset.
        </h2>
        <p className="text-[16px] leading-[1.6] text-[#30415D]">
          Password reset links expire after 60 minutes, work only once, and sign out any older
          browser sessions on your other devices right away.
        </p>
      </div>

      <div className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE6F0] shadow-[0_1px_2px_rgba(23,36,58,0.04)] p-5 space-y-3">
        <div className="flex items-center gap-3 text-[14px] text-[#30415D]">
          <Lock className="h-4 w-4 text-[#5157D9] shrink-0" aria-hidden="true" />
          <span>One-time reset link valid for 60 minutes</span>
        </div>
        <div className="flex items-center gap-3 text-[14px] text-[#30415D]">
          <ShieldCheck className="h-4 w-4 text-[#147D63] shrink-0" aria-hidden="true" />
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
        <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#5157D9]">
          <span className="h-2 w-2 rounded-full bg-[#5157D9]" aria-hidden="true" />
          <span>Email confirmation</span>
        </div>
        <h2 className="text-[28px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#17243A]">
          Make sure alerts and summaries reach the right inbox.
        </h2>
        <p className="text-[16px] leading-[1.6] text-[#30415D]">
          Confirming your email lets Avenor send you threshold alerts, unusual-change notices, and
          weekly summaries.
        </p>
      </div>

      <div className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE6F0] shadow-[0_1px_2px_rgba(23,36,58,0.04)] p-5 space-y-3">
        <div className="flex items-center gap-3 text-[14px] text-[#30415D]">
          <CheckCircle2 className="h-4 w-4 text-[#147D63] shrink-0" aria-hidden="true" />
          <span>Turns on email alerts and weekly summaries for your account</span>
        </div>
        <div className="flex items-center gap-3 text-[14px] text-[#30415D]">
          <ShieldCheck className="h-4 w-4 text-[#5157D9] shrink-0" aria-hidden="true" />
          <span>Confirms only verified team members receive workspace reports</span>
        </div>
      </div>
    </div>
  );
}
