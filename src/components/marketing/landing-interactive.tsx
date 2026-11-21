"use client";

import { ArrowRight, CheckCircle2, Clock3, GitCommitHorizontal, Info } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import {
  GA4Icon,
  GCPIcon,
  GSCIcon,
  NeonIcon,
  SectionEyebrow,
  SentryIcon,
  VercelIcon,
} from "./provider-marks";

type CommandTab = "overview" | "audience" | "spend" | "reliability";

export function HeroProductCommandFrame() {
  const [activeTab, setActiveTab] = React.useState<CommandTab>("overview");

  const tabs: { id: CommandTab; label: string; badge: string }[] = [
    { id: "overview", label: "Overview", badge: "6 tools" },
    { id: "audience", label: "Traffic & search", badge: "GA4 + GSC" },
    { id: "spend", label: "Cloud spend", badge: "Google Cloud" },
    { id: "reliability", label: "Database & uptime", badge: "Neon + Vercel + Sentry" },
  ];

  return (
    <div className="rounded-[16px] bg-[#FFFFFF] border border-[#C7D2E3] shadow-[0_16px_40px_rgba(23,36,58,0.07)] overflow-hidden">
      {/* Top Workspace Context Bar */}
      <div className="bg-[#F0F4FA] border-b border-[#DFE6F0] px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[14px] text-[#30415D]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#17243A]">
            <span className="h-2 w-2 rounded-full bg-[#5157D9]" aria-hidden="true" />
            Example workspace
          </span>
          <span className="text-[#64748B]">/</span>
          <span className="font-semibold text-[#17243A]">Checkout Web App</span>
          <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#E7F6EF] border border-[#B9E6D2] px-2.5 py-0.5 text-[13px] font-medium text-[#147D63]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#147D63]" aria-hidden="true" />
            Live version
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#475569] tabular-nums">
          <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#FFFFFF] border border-[#DFE6F0] px-2.5 py-1 text-[#30415D]">
            6 read-only tools connected
          </span>
          <span className="inline-flex items-center gap-1 text-[#147D63] font-medium">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            Synced 14 min ago
          </span>
        </div>
      </div>

      {/* Interactive View Switcher */}
      <div className="border-b border-[#DFE6F0] bg-[#F7F9FC] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Example dashboard tabs"
          className="flex flex-wrap items-center gap-2"
        >
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-[10px] text-[14px] font-medium transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? "bg-[#FFFFFF] text-[#17243A] border border-[#C7D2E3] shadow-[0_1px_2px_rgba(23,36,58,0.04)]"
                    : "text-[#475569] hover:text-[#17243A] hover:bg-[#FFFFFF]/70 border border-transparent"
                }`}
              >
                <span>{tab.label}</span>
                <span className="text-[12px] text-[#475569] bg-[#F0F4FA] px-2 py-0.5 rounded-[10px]">
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>
        <span className="text-[14px] text-[#475569] tabular-nums">
          Last 30 days · USD (sample preview)
        </span>
      </div>

      {/* 4-Card Summary Row */}
      <div className="p-5 sm:p-6 space-y-6 bg-[#FFFFFF]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Visitors */}
          <div
            className={`rounded-[16px] border p-4 flex flex-col justify-between gap-3 transition-colors duration-150 overflow-hidden ${
              activeTab === "audience"
                ? "border-[#5157D9] bg-[#F7F9FC]"
                : "border-[#DFE6F0] bg-[#FFFFFF]"
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-medium text-[#30415D]">
                  Active visitors (30d)
                </span>
                <span className="text-[#5157D9]">
                  <GA4Icon className="h-4 w-4" />
                </span>
              </div>
              <div className="text-[30px] leading-tight font-semibold tracking-tight text-[#17243A] tabular-nums">
                48,920
              </div>
              <p className="text-[14px] font-medium text-[#147D63] tabular-nums m-0">
                +14.2% vs previous 30 days
              </p>
            </div>
            <div className="pt-2.5 border-t border-[#DFE6F0] bg-[#F0F4FA] -mx-4 -mb-4 px-4 py-2.5 flex items-center gap-2 text-[13px] text-[#30415D] tabular-nums">
              <GA4Icon className="h-3.5 w-3.5 text-[#5157D9] shrink-0" />
              <span className="truncate">Google Analytics 4 · Synced 12m ago</span>
            </div>
          </div>

          {/* Card 2: Search Clicks */}
          <div
            className={`rounded-[16px] border p-4 flex flex-col justify-between gap-3 transition-colors duration-150 overflow-hidden ${
              activeTab === "audience"
                ? "border-[#5157D9] bg-[#F7F9FC]"
                : "border-[#DFE6F0] bg-[#FFFFFF]"
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-medium text-[#30415D]">
                  Google Search clicks (30d)
                </span>
                <span className="text-[#168E99]">
                  <GSCIcon className="h-4 w-4" />
                </span>
              </div>
              <div className="text-[30px] leading-tight font-semibold tracking-tight text-[#17243A] tabular-nums">
                19,410
              </div>
              <p className="text-[14px] font-medium text-[#30415D] tabular-nums m-0">
                4.8% click rate · Avg position 6.4
              </p>
            </div>
            <div className="pt-2.5 border-t border-[#DFE6F0] bg-[#F0F4FA] -mx-4 -mb-4 px-4 py-2.5 flex items-center gap-2 text-[13px] text-[#30415D] tabular-nums">
              <GSCIcon className="h-3.5 w-3.5 text-[#168E99] shrink-0" />
              <span className="truncate">Search Console · 48h Google lag noted</span>
            </div>
          </div>

          {/* Card 3: Cloud Spend */}
          <div
            className={`rounded-[16px] border p-4 flex flex-col justify-between gap-3 transition-colors duration-150 overflow-hidden ${
              activeTab === "spend"
                ? "border-[#5157D9] bg-[#F7F9FC]"
                : "border-[#DFE6F0] bg-[#FFFFFF]"
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-medium text-[#30415D]">
                  Cloud spend this month
                </span>
                <span className="text-[#5157D9]">
                  <GCPIcon className="h-4 w-4" />
                </span>
              </div>
              <div className="text-[30px] leading-tight font-semibold tracking-tight text-[#17243A] tabular-nums">
                $1,284.60
              </div>
              <p className="text-[14px] font-medium text-[#30415D] tabular-nums m-0">
                After $140.00 in Google Cloud credits
              </p>
            </div>
            <div className="pt-2.5 border-t border-[#DFE6F0] bg-[#F0F4FA] -mx-4 -mb-4 px-4 py-2.5 flex items-center gap-2 text-[13px] text-[#30415D] tabular-nums">
              <GCPIcon className="h-3.5 w-3.5 text-[#5157D9] shrink-0" />
              <span className="truncate">Google Cloud Billing · Updated 4h ago</span>
            </div>
          </div>

          {/* Card 4: Database & Uptime */}
          <div
            className={`rounded-[16px] border p-4 flex flex-col justify-between gap-3 transition-colors duration-150 overflow-hidden ${
              activeTab === "reliability"
                ? "border-[#5157D9] bg-[#F7F9FC]"
                : "border-[#DFE6F0] bg-[#FFFFFF]"
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-medium text-[#30415D]">
                  Database &amp; uptime
                </span>
                <span className="inline-flex items-center gap-1 text-[#147D63]">
                  <NeonIcon className="h-3.5 w-3.5" />
                  <VercelIcon className="h-3.5 w-3.5" />
                  <SentryIcon className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="text-[30px] leading-tight font-semibold tracking-tight text-[#17243A] tabular-nums">
                99.98% uptime
              </div>
              <p className="text-[14px] font-medium text-[#147D63] tabular-nums m-0">
                18.4 GB Neon storage · 0 critical errors
              </p>
            </div>
            <div className="pt-2.5 border-t border-[#DFE6F0] bg-[#F0F4FA] -mx-4 -mb-4 px-4 py-2.5 flex items-center gap-2 text-[13px] text-[#30415D] tabular-nums">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#147D63] shrink-0" />
              <span className="truncate">Checked every 15 minutes</span>
            </div>
          </div>
        </div>

        {/* Recent Deploys & Activity Strip */}
        <div className="rounded-[10px] border border-[#DFE6F0] bg-[#F7F9FC] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#168E99]" aria-hidden="true" />
              <span className="text-[14px] font-semibold text-[#17243A]">
                Recent deploys next to errors and traffic (24 hours)
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 text-[13px] text-[#30415D] tabular-nums">
              <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-white border border-[#DFE6F0] px-2.5 py-1">
                <GitCommitHorizontal className="h-3.5 w-3.5 text-[#5157D9]" aria-hidden="true" />
                Vercel live deploy at 14:10 UTC
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-white border border-[#DFE6F0] px-2.5 py-1">
                Sentry errors: <strong className="text-[#147D63]">0.02%</strong>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-white border border-[#DFE6F0] px-2.5 py-1">
                Response time: <strong className="text-[#17243A]">142ms</strong>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5 items-end min-h-[76px] pt-3 pb-1 px-2 bg-white rounded-[10px] border border-[#DFE6F0]">
            {[
              { time: "02:00", h: "h-7", deploy: false },
              { time: "04:00", h: "h-6", deploy: false },
              { time: "06:00", h: "h-8", deploy: false },
              { time: "08:00", h: "h-9", deploy: false },
              { time: "10:00", h: "h-10", deploy: false },
              { time: "12:00", h: "h-11", deploy: false },
              { time: "14:10", h: "h-12", deploy: true },
              { time: "16:00", h: "h-11", deploy: false },
              { time: "18:00", h: "h-10", deploy: false },
              { time: "20:00", h: "h-9", deploy: false },
              { time: "22:00", h: "h-8", deploy: false },
              { time: "00:00", h: "h-7", deploy: false },
            ].map((bar) => (
              <div key={bar.time} className="flex flex-col items-center gap-1">
                <div
                  className={`w-full rounded-t-[6px] ${bar.h} ${
                    bar.deploy
                      ? "bg-[#168E99] ring-2 ring-[#5157D9]/30"
                      : "bg-[#5157D9]/75 hover:bg-[#5157D9]"
                  }`}
                  title={
                    bar.deploy
                      ? `${bar.time} UTC — Live Vercel deploy · 0.02% errors · 142ms response time`
                      : `${bar.time} UTC — Normal traffic and uptime`
                  }
                />
                <span className="text-[11px] font-mono text-[#475569] tabular-nums">
                  {bar.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PricingSectionInteractive() {
  const [billingCycle, setBillingCycle] = React.useState<"monthly" | "annual">("annual");

  return (
    <section
      id="pricing"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F7F9FC] border-t border-[#DFE6F0]"
    >
      <div className="max-w-[1280px] mx-auto space-y-12">
        {/* Centered Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <SectionEyebrow className="justify-center">Pricing</SectionEyebrow>
          <h2 className="text-[32px] sm:text-[42px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#17243A] m-0">
            Start with a 14-day Pro trial. No credit card needed.
          </h2>
          <p className="text-[17px] leading-[1.65] text-[#30415D] m-0">
            Every new workspace gets 14 days of{" "}
            <strong className="font-semibold text-[#17243A]">Avenor Pro</strong> to try up to 5
            websites or apps and 20 connected tools. When the trial ends, you can upgrade or drop
            back to the <strong className="font-semibold text-[#17243A]">Free</strong> plan
            automatically with no charges.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="pt-3 flex items-center justify-center">
            <div
              role="tablist"
              aria-label="Billing interval toggle"
              className="inline-flex items-center p-1 rounded-[10px] bg-[#F0F4FA] border border-[#C7D2E3]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={billingCycle === "monthly"}
                onClick={() => setBillingCycle("monthly")}
                className={`min-h-[44px] px-4 py-2 rounded-[10px] text-[14px] font-medium transition-colors duration-150 cursor-pointer ${
                  billingCycle === "monthly"
                    ? "bg-[#FFFFFF] text-[#17243A] shadow-[0_1px_2px_rgba(23,36,58,0.04)] border border-[#DFE6F0]"
                    : "text-[#475569] hover:text-[#17243A] border border-transparent"
                }`}
              >
                Monthly billing
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={billingCycle === "annual"}
                onClick={() => setBillingCycle("annual")}
                className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[10px] text-[14px] font-medium transition-colors duration-150 cursor-pointer ${
                  billingCycle === "annual"
                    ? "bg-[#FFFFFF] text-[#17243A] shadow-[0_1px_2px_rgba(23,36,58,0.04)] border border-[#DFE6F0]"
                    : "text-[#475569] hover:text-[#17243A] border border-transparent"
                }`}
              >
                <span>Annual billing</span>
                <span className="text-[12px] font-semibold text-[#147D63] bg-[#E7F6EF] border border-[#B9E6D2] px-2 py-0.5 rounded-[10px] tabular-nums">
                  Save up to 21%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 3-Column Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Tier 1: Free */}
          <div className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE6F0] shadow-[0_1px_2px_rgba(23,36,58,0.04)] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-[22px] font-semibold text-[#17243A] m-0">Free</h3>
                  <span className="text-[13px] text-[#475569] bg-[#F0F4FA] border border-[#DFE6F0] px-2.5 py-0.5 rounded-[10px]">
                    Solo starter
                  </span>
                </div>
                <p className="text-[15px] leading-[1.55] text-[#30415D] m-0">
                  For solo builders tracking one live website or app.
                </p>
              </div>

              <div className="pt-3 border-t border-[#DFE6F0] tabular-nums">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[40px] font-semibold tracking-tight text-[#17243A]">
                    $0
                  </span>
                  <span className="text-[15px] text-[#475569]">
                    {billingCycle === "annual" ? "/ year" : "/ month"}
                  </span>
                </div>
                <p className="text-[14px] text-[#475569] mt-1 m-0">
                  Free forever. No credit card needed.
                </p>
              </div>

              <Link
                href="/signup"
                className="w-full inline-flex items-center justify-center h-11 px-4 rounded-[10px] bg-[#F0F4FA] hover:bg-[#E5ECF6] border border-[#C7D2E3] text-[#17243A] text-[15px] font-medium no-underline transition-colors duration-150"
              >
                Create free workspace
              </Link>

              <ul className="space-y-3 pt-4 border-t border-[#DFE6F0] text-[15px] text-[#30415D] list-none p-0 m-0 tabular-nums">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#147D63] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">1</strong> website or app
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#147D63] shrink-0 mt-1" />
                  <span>
                    Up to <strong className="text-[#17243A]">4</strong> connected read-only tools
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#147D63] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">1</strong> workspace member
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#147D63] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">30 days</strong> of saved history
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#147D63] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">Daily</strong> syncs (plus 1 manual refresh a
                    day)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#147D63] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">1</strong> uptime check (every 30 minutes)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#147D63] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">2</strong> alert rules (in-app and email)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#147D63] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">1</strong> saved report ·{" "}
                    <strong className="text-[#17243A]">2</strong> CSV exports/month
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#64748B] shrink-0 mt-1" />
                  <span>Rule-based summaries only (no AI add-on)</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Tier 2: Pro */}
          <div className="rounded-[16px] bg-[#FFFFFF] border-2 border-[#5157D9] shadow-[0_16px_40px_rgba(23,36,58,0.07)] p-6 sm:p-8 flex flex-col justify-between gap-6 relative">
            <div className="space-y-5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[22px] font-semibold text-[#17243A] m-0">Pro</h3>
                  <span className="text-[13px] font-semibold text-white bg-[#5157D9] px-2.5 py-0.5 rounded-[10px]">
                    Most popular
                  </span>
                </div>
                <p className="text-[15px] leading-[1.55] text-[#30415D] m-0">
                  For founders and small teams running several live products.
                </p>
              </div>

              <div className="pt-3 border-t border-[#DFE6F0] tabular-nums">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[40px] font-semibold tracking-tight text-[#17243A]">
                    {billingCycle === "annual" ? "$15" : "$19"}
                  </span>
                  <span className="text-[15px] text-[#475569]">/ month</span>
                </div>
                <p className="text-[14px] text-[#147D63] font-medium mt-1 m-0">
                  {billingCycle === "annual"
                    ? "$180 billed once a year (save 21%)"
                    : "Billed monthly, or $15/month billed yearly"}
                </p>
              </div>

              <Link
                href="/signup?plan=pro"
                className="w-full inline-flex items-center justify-center gap-2 h-11 px-4 rounded-[10px] bg-[#5157D9] hover:bg-[#4047BD] text-white text-[15px] font-medium no-underline transition-colors duration-150"
              >
                <span>Start 14-day Pro trial</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <ul className="space-y-3 pt-4 border-t border-[#DFE6F0] text-[15px] text-[#30415D] list-none p-0 m-0 tabular-nums">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5157D9] shrink-0 mt-1" />
                  <span>
                    Up to <strong className="text-[#17243A]">5</strong> websites or apps
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5157D9] shrink-0 mt-1" />
                  <span>
                    Up to <strong className="text-[#17243A]">20</strong> connected read-only tools
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5157D9] shrink-0 mt-1" />
                  <span>
                    Up to <strong className="text-[#17243A]">2</strong> workspace members
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5157D9] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">12 months</strong> of saved history
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5157D9] shrink-0 mt-1" />
                  <span>
                    Syncs <strong className="text-[#17243A]">every 6 hours</strong> (plus 5 manual
                    refreshes/day)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5157D9] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">5</strong> uptime checks (every 15 minutes)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5157D9] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">15</strong> alert rules ·{" "}
                    <strong className="text-[#17243A]">3</strong> scheduled email summaries
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5157D9] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">Unlimited</strong> saved reports ·{" "}
                    <strong className="text-[#17243A]">50</strong> CSV &amp;{" "}
                    <strong className="text-[#17243A]">20</strong> PDF exports/month
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5157D9] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">20</strong> optional AI summaries ·{" "}
                    <strong className="text-[#17243A]">2,000</strong> read-only API calls/month
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Tier 3: Team */}
          <div className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE6F0] shadow-[0_1px_2px_rgba(23,36,58,0.04)] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-[22px] font-semibold text-[#17243A] m-0">Team</h3>
                  <span className="text-[13px] text-[#168E99] bg-[#E7F6F7] border border-[#B8E5E8] px-2.5 py-0.5 rounded-[10px]">
                    Teams &amp; studios
                  </span>
                </div>
                <p className="text-[15px] leading-[1.55] text-[#30415D] m-0">
                  For product teams, studios, and agencies managing shared client work.
                </p>
              </div>

              <div className="pt-3 border-t border-[#DFE6F0] tabular-nums">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[40px] font-semibold tracking-tight text-[#17243A]">
                    {billingCycle === "annual" ? "$49" : "$59"}
                  </span>
                  <span className="text-[15px] text-[#475569]">/ month</span>
                </div>
                <p className="text-[14px] text-[#147D63] font-medium mt-1 m-0">
                  {billingCycle === "annual"
                    ? "$588 billed once a year (save 17%)"
                    : "Billed monthly, or $49/month billed yearly"}
                </p>
              </div>

              <Link
                href="/signup?plan=team"
                className="w-full inline-flex items-center justify-center h-11 px-4 rounded-[10px] bg-[#17243A] hover:bg-[#10192B] text-white text-[15px] font-medium no-underline transition-colors duration-150"
              >
                Start Team workspace
              </Link>

              <ul className="space-y-3 pt-4 border-t border-[#DFE6F0] text-[15px] text-[#30415D] list-none p-0 m-0 tabular-nums">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#168E99] shrink-0 mt-1" />
                  <span>
                    Up to <strong className="text-[#17243A]">20</strong> websites or apps
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#168E99] shrink-0 mt-1" />
                  <span>
                    Up to <strong className="text-[#17243A]">60</strong> connected read-only tools
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#168E99] shrink-0 mt-1" />
                  <span>
                    Up to <strong className="text-[#17243A]">10</strong> team members with
                    role-based access
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#168E99] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">24 months</strong> of saved history
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#168E99] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">Hourly</strong> syncs (plus 20 manual
                    refreshes/day)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#168E99] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">20</strong> uptime checks (every 10 minutes)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#168E99] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">75</strong> alert rules ·{" "}
                    <strong className="text-[#17243A]">20</strong> scheduled email summaries
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#168E99] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">Unlimited</strong> saved reports ·{" "}
                    <strong className="text-[#17243A]">250</strong> CSV &amp;{" "}
                    <strong className="text-[#17243A]">100</strong> PDF exports/month
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#168E99] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#17243A]">150</strong> optional AI summaries ·{" "}
                    <strong className="text-[#17243A]">25,000</strong> read-only API calls/month
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Downgrade Guarantee Footnote */}
        <div className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE6F0] p-6 flex items-start gap-3.5 text-[15px] leading-[1.65] text-[#30415D]">
          <Info className="h-5 w-5 text-[#5157D9] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="m-0">
            <strong className="font-semibold text-[#17243A]">
              Your history is never deleted on downgrade.
            </strong>{" "}
            If your 14-day Pro trial ends or you move to a smaller plan, your first product keeps
            updating and any extra products pause safely in read-only mode until you archive them or
            upgrade. Payments, receipts, and taxes are handled by{" "}
            <strong className="font-semibold text-[#17243A]">Lemon Squeezy</strong>.
          </p>
        </div>
      </div>
    </section>
  );
}
