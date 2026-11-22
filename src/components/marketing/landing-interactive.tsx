"use client";

import { ArrowRight, CheckCircle2, Clock3, Info } from "lucide-react";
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

  const tabs: { id: CommandTab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "audience", label: "Traffic & search" },
    { id: "spend", label: "Cloud spend" },
    { id: "reliability", label: "Database & uptime" },
  ];

  return (
    <div className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE6F0] shadow-[0_16px_40px_rgba(23,36,58,0.07)] overflow-hidden">
      {/* Top Workspace Bar */}
      <div className="bg-[#F7F9FC] border-b border-[#DFE6F0] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-[14px]">
          <span className="font-semibold text-[#17243A]">Checkout Web App</span>
          <span className="text-[#94A3B8]" aria-hidden="true">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#E7F6EF] border border-[#B9E6D2] px-2.5 py-0.5 text-[13px] font-medium text-[#147D63]">
            Live (Production)
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#475569] tabular-nums">
          <span>Sample preview · Last 30 days</span>
          <span className="inline-flex items-center gap-1 text-[#147D63] font-medium">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            Synced 14m ago
          </span>
        </div>
      </div>

      {/* Interactive Tabs */}
      <div className="border-b border-[#DFE6F0] bg-[#FFFFFF] px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Example dashboard views"
          className="flex flex-wrap items-center gap-1.5"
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
                className={`inline-flex items-center min-h-[44px] px-3.5 py-2 rounded-[10px] text-[14px] font-medium transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? "bg-[#EEF0FF] text-[#5157D9]"
                    : "text-[#475569] hover:text-[#17243A] hover:bg-[#F7F9FC]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <span className="text-[13px] text-[#475569]">6 read-only tools connected</span>
      </div>

      {/* 4 Calm KPI Cards */}
      <div className="p-5 sm:p-6 bg-[#FFFFFF]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            className={`rounded-[16px] border p-5 flex flex-col justify-between gap-4 transition-colors duration-150 ${
              activeTab === "audience"
                ? "border-[#5157D9] bg-[#F7F9FC]"
                : "border-[#DFE6F0] bg-[#FFFFFF]"
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-medium text-[#475569]">Active visitors</span>
                <GA4Icon className="h-4 w-4 text-[#5157D9]" />
              </div>
              <div className="text-[30px] leading-tight font-semibold tracking-tight text-[#17243A] tabular-nums">
                48,920
              </div>
              <p className="text-[14px] font-medium text-[#147D63] tabular-nums">
                +14.2% vs prior 30d
              </p>
            </div>
            <div className="pt-3 border-t border-[#DFE6F0] text-[13px] text-[#475569]">
              Google Analytics 4
            </div>
          </div>

          <div
            className={`rounded-[16px] border p-5 flex flex-col justify-between gap-4 transition-colors duration-150 ${
              activeTab === "audience"
                ? "border-[#5157D9] bg-[#F7F9FC]"
                : "border-[#DFE6F0] bg-[#FFFFFF]"
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-medium text-[#475569]">Search clicks</span>
                <GSCIcon className="h-4 w-4 text-[#168E99]" />
              </div>
              <div className="text-[30px] leading-tight font-semibold tracking-tight text-[#17243A] tabular-nums">
                19,410
              </div>
              <p className="text-[14px] text-[#475569] tabular-nums">4.8% CTR · Avg pos 6.4</p>
            </div>
            <div className="pt-3 border-t border-[#DFE6F0] text-[13px] text-[#475569]">
              Search Console · 48h lag noted
            </div>
          </div>

          <div
            className={`rounded-[16px] border p-5 flex flex-col justify-between gap-4 transition-colors duration-150 ${
              activeTab === "spend"
                ? "border-[#5157D9] bg-[#F7F9FC]"
                : "border-[#DFE6F0] bg-[#FFFFFF]"
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-medium text-[#475569]">Cloud spend</span>
                <GCPIcon className="h-4 w-4 text-[#5157D9]" />
              </div>
              <div className="text-[30px] leading-tight font-semibold tracking-tight text-[#17243A] tabular-nums">
                $1,284.60
              </div>
              <p className="text-[14px] text-[#475569] tabular-nums">After $140.00 credits</p>
            </div>
            <div className="pt-3 border-t border-[#DFE6F0] text-[13px] text-[#475569]">
              Google Cloud Billing · USD
            </div>
          </div>

          <div
            className={`rounded-[16px] border p-5 flex flex-col justify-between gap-4 transition-colors duration-150 ${
              activeTab === "reliability"
                ? "border-[#5157D9] bg-[#F7F9FC]"
                : "border-[#DFE6F0] bg-[#FFFFFF]"
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-medium text-[#475569]">Uptime &amp; DB</span>
                <span className="inline-flex items-center gap-1.5 text-[#147D63]">
                  <NeonIcon className="h-3.5 w-3.5" />
                  <VercelIcon className="h-3 w-3 text-[#17243A]" />
                  <SentryIcon className="h-3.5 w-3.5 text-[#BF4256]" />
                </span>
              </div>
              <div className="text-[30px] leading-tight font-semibold tracking-tight text-[#17243A] tabular-nums">
                99.98%
              </div>
              <p className="text-[14px] font-medium text-[#147D63] tabular-nums">
                18.4 GB Neon · 0 critical errors
              </p>
            </div>
            <div className="pt-3 border-t border-[#DFE6F0] flex items-center gap-1.5 text-[13px] text-[#475569]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#147D63] shrink-0" aria-hidden="true" />
              <span>Checked every 15 min</span>
            </div>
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
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F7F9FC] border-t border-[#DFE6F0]"
    >
      <div className="max-w-[1280px] mx-auto space-y-10">
        <div className="max-w-2xl space-y-3">
          <SectionEyebrow>Pricing</SectionEyebrow>
          <h2 className="text-[30px] sm:text-[38px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#17243A]">
            Simple per-workspace plans. Free 14-day Pro trial.
          </h2>
          <p className="text-[17px] leading-[1.65] text-[#30415D]">
            No credit card needed to start. If you do not upgrade after 14 days, your workspace
            switches back to Free automatically with no data deleted.
          </p>

          <div className="pt-2">
            <div
              role="tablist"
              aria-label="Billing interval toggle"
              className="inline-flex items-center p-1 rounded-[10px] bg-[#FFFFFF] border border-[#DFE6F0]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={billingCycle === "monthly"}
                onClick={() => setBillingCycle("monthly")}
                className={`min-h-[44px] px-4 py-2 rounded-[10px] text-[14px] font-medium transition-colors duration-150 cursor-pointer ${
                  billingCycle === "monthly"
                    ? "bg-[#EEF0FF] text-[#5157D9]"
                    : "text-[#475569] hover:text-[#17243A]"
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
                    ? "bg-[#EEF0FF] text-[#5157D9]"
                    : "text-[#475569] hover:text-[#17243A]"
                }`}
              >
                <span>Annual billing</span>
                <span className="text-[12px] font-semibold text-[#147D63] bg-[#E7F6EF] px-2 py-0.5 rounded-[10px] tabular-nums">
                  Save up to 21%
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Free */}
          <div className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE6F0] shadow-[0_1px_2px_rgba(23,36,58,0.04)] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="space-y-1">
                <h3 className="text-[20px] font-semibold text-[#17243A]">Free</h3>
                <p className="text-[15px] text-[#475569]">
                  For solo builders tracking one live site or app.
                </p>
              </div>

              <div className="pt-4 border-t border-[#DFE6F0] tabular-nums">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[38px] font-semibold tracking-tight text-[#17243A]">
                    $0
                  </span>
                  <span className="text-[15px] text-[#475569]">/ month</span>
                </div>
                <p className="text-[14px] text-[#475569] mt-1">Free forever. No card needed.</p>
              </div>

              <Link
                href="/signup"
                className="w-full inline-flex items-center justify-center h-11 px-4 rounded-[10px] bg-[#F0F4FA] hover:bg-[#E5ECF6] border border-[#C7D2E3] text-[#17243A] text-[15px] font-medium no-underline transition-colors duration-150"
              >
                Create free workspace
              </Link>

              <ul className="space-y-2.5 pt-4 border-t border-[#DFE6F0] text-[15px] text-[#30415D] list-none p-0 m-0 tabular-nums">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#147D63] shrink-0 mt-1" />
                  <span>1 website or app · up to 4 connected tools</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#147D63] shrink-0 mt-1" />
                  <span>1 workspace member · 30 days of history</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#147D63] shrink-0 mt-1" />
                  <span>Daily background syncs + 1 manual refresh/day</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#147D63] shrink-0 mt-1" />
                  <span>1 uptime check · 2 alert rules</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#147D63] shrink-0 mt-1" />
                  <span>2 CSV exports/month · rule-based summaries</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Pro */}
          <div className="rounded-[16px] bg-[#FFFFFF] border-2 border-[#5157D9] shadow-[0_16px_40px_rgba(23,36,58,0.07)] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[20px] font-semibold text-[#17243A]">Pro</h3>
                  <span className="text-[12.5px] font-semibold text-white bg-[#5157D9] px-2.5 py-0.5 rounded-[10px]">
                    Most popular
                  </span>
                </div>
                <p className="text-[15px] text-[#475569]">
                  For founders and small teams running several live products.
                </p>
              </div>

              <div className="pt-4 border-t border-[#DFE6F0] tabular-nums">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[38px] font-semibold tracking-tight text-[#17243A]">
                    {billingCycle === "annual" ? "$15" : "$19"}
                  </span>
                  <span className="text-[15px] text-[#475569]">/ month</span>
                </div>
                <p className="text-[14px] text-[#147D63] font-medium mt-1">
                  {billingCycle === "annual"
                    ? "$180 billed yearly (save 21%)"
                    : "Billed monthly, or $15/mo yearly"}
                </p>
              </div>

              <Link
                href="/signup?plan=pro"
                className="w-full inline-flex items-center justify-center gap-2 h-11 px-4 rounded-[10px] bg-[#5157D9] hover:bg-[#4047BD] text-white text-[15px] font-medium no-underline transition-colors duration-150"
              >
                <span>Start 14-day Pro trial</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <ul className="space-y-2.5 pt-4 border-t border-[#DFE6F0] text-[15px] text-[#30415D] list-none p-0 m-0 tabular-nums">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5157D9] shrink-0 mt-1" />
                  <span>Up to 5 websites or apps · 20 connected tools</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5157D9] shrink-0 mt-1" />
                  <span>Up to 2 members · 12 months of history</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5157D9] shrink-0 mt-1" />
                  <span>Syncs every 6 hours + 5 manual refreshes/day</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5157D9] shrink-0 mt-1" />
                  <span>5 uptime checks · 15 alert rules · email digests</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5157D9] shrink-0 mt-1" />
                  <span>CSV &amp; PDF exports · optional AI summaries · read-only API</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Team */}
          <div className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE6F0] shadow-[0_1px_2px_rgba(23,36,58,0.04)] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="space-y-1">
                <h3 className="text-[20px] font-semibold text-[#17243A]">Team</h3>
                <p className="text-[15px] text-[#475569]">
                  For product teams, studios, and agencies managing shared work.
                </p>
              </div>

              <div className="pt-4 border-t border-[#DFE6F0] tabular-nums">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[38px] font-semibold tracking-tight text-[#17243A]">
                    {billingCycle === "annual" ? "$49" : "$59"}
                  </span>
                  <span className="text-[15px] text-[#475569]">/ month</span>
                </div>
                <p className="text-[14px] text-[#147D63] font-medium mt-1">
                  {billingCycle === "annual"
                    ? "$588 billed yearly (save 17%)"
                    : "Billed monthly, or $49/mo yearly"}
                </p>
              </div>

              <Link
                href="/signup?plan=team"
                className="w-full inline-flex items-center justify-center h-11 px-4 rounded-[10px] bg-[#17243A] hover:bg-[#0F172A] text-white text-[15px] font-medium no-underline transition-colors duration-150"
              >
                Start Team workspace
              </Link>

              <ul className="space-y-2.5 pt-4 border-t border-[#DFE6F0] text-[15px] text-[#30415D] list-none p-0 m-0 tabular-nums">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#168E99] shrink-0 mt-1" />
                  <span>Up to 20 websites or apps · 60 connected tools</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#168E99] shrink-0 mt-1" />
                  <span>Up to 10 members with role-based access · 24 months history</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#168E99] shrink-0 mt-1" />
                  <span>Hourly syncs + 20 manual refreshes/day</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#168E99] shrink-0 mt-1" />
                  <span>20 uptime checks · 75 alert rules · 20 email digests</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#168E99] shrink-0 mt-1" />
                  <span>250 CSV &amp; 100 PDF exports · 25,000 API calls/month</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE6F0] px-6 py-4 flex items-start gap-3 text-[15px] leading-[1.6] text-[#475569]">
          <Info className="h-5 w-5 text-[#5157D9] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="m-0">
            <strong className="font-semibold text-[#17243A]">
              History is never deleted on downgrade.
            </strong>{" "}
            Paid plans are billed in USD through Lemon Squeezy and are completely separate from your
            cloud provider bills.{" "}
            <Link href="/pricing" className="font-medium text-[#5157D9] hover:underline">
              See full plan limits
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
