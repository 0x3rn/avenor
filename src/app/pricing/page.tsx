import { CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PublicSiteShell } from "@/components/marketing/public-site-shell";
import { AVENOR_PLAN_CATALOG } from "@/lib/billing/plan-catalog";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple per-workspace pricing for Avenor: Free ($0), Pro ($19/month), and Team ($59/month), with a 14-day Pro trial and no surprise overage bills.",
};

export default function PublicPricingPage() {
  const plans = [AVENOR_PLAN_CATALOG.FREE, AVENOR_PLAN_CATALOG.PRO, AVENOR_PLAN_CATALOG.TEAM];

  return (
    <PublicSiteShell>
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-14 sm:py-20 text-[#17243A] space-y-12">
        <div className="max-w-2xl space-y-4">
          <p className="text-[14px] font-semibold text-[#5157D9] m-0">Pricing</p>
          <h1 className="text-[36px] sm:text-[42px] font-semibold leading-[1.15] tracking-[-0.025em] m-0">
            Simple plans for the websites and apps you run.
          </h1>
          <p className="text-[17px] leading-[1.65] text-[#30415D] m-0">
            You pay one flat price per workspace. Every new workspace starts with a free 14-day Pro
            trial with no credit card needed. If you do not upgrade, your workspace switches back to
            the Free plan automatically with no charge.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 items-stretch">
          {plans.map((plan) => {
            const isPro = plan.planCode === "PRO";
            return (
              <div
                key={plan.planCode}
                className={`rounded-[16px] bg-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between space-y-6 ${
                  isPro
                    ? "border-2 border-[#5157D9] shadow-[0_16px_40px_rgba(23,36,58,0.07)]"
                    : "border border-[#DFE6F0] shadow-[0_1px_2px_rgba(23,36,58,0.04)]"
                }`}
              >
                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-[22px] font-semibold m-0">{plan.displayName}</h2>
                      {isPro ? (
                        <span className="rounded-[10px] bg-[#5157D9] px-2.5 py-0.5 text-[13px] font-semibold text-white">
                          Most popular
                        </span>
                      ) : null}
                    </div>
                    <p className="text-[15px] leading-[1.55] text-[#475569] m-0">
                      {plan.audienceLabel}
                    </p>
                  </div>

                  <div className="space-y-1 pt-3 border-t border-[#DFE6F0] tabular-nums">
                    <p className="text-[38px] font-semibold font-mono leading-tight m-0">
                      ${plan.monthlyPriceUsd}
                      <span className="text-[15px] font-sans font-normal text-[#475569]">
                        {" "}
                        /month
                      </span>
                    </p>
                    {plan.annualTotalUsd > 0 ? (
                      <p className="text-[14px] text-[#147D63] font-medium m-0">
                        Or ${plan.annualTotalUsd}/year (${plan.annualMonthlyEquivalentUsd}/month —
                        save ${plan.annualSavingsUsd} a year)
                      </p>
                    ) : (
                      <p className="text-[14px] text-[#475569] m-0">
                        Free forever. No credit card required.
                      </p>
                    )}
                  </div>

                  <ul className="space-y-2.5 text-[15px] leading-[1.5] text-[#30415D] border-t border-[#DFE6F0] pt-4 list-none p-0 m-0 tabular-nums">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-[#147D63] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>
                        Up to {plan.limits.maxProjects}{" "}
                        {plan.limits.maxProjects === 1 ? "website or app" : "websites or apps"}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-[#147D63] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Up to {plan.limits.maxMappedSources} connected read-only tools</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-[#147D63] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>
                        Up to {plan.limits.maxMembers}{" "}
                        {plan.limits.maxMembers === 1 ? "team member" : "team members"}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-[#147D63] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{plan.limits.retentionDays} days of saved history</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-[#147D63] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>
                        {plan.limits.maxUptimeMonitors} uptime{" "}
                        {plan.limits.maxUptimeMonitors === 1 ? "check" : "checks"} (every{" "}
                        {plan.limits.uptimePollingMinutes} minutes)
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-[#147D63] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>
                        {plan.limits.csvExportsPerMonth} CSV and {plan.limits.pdfExportsPerMonth}{" "}
                        PDF exports each month
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-[#147D63] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>
                        {plan.limits.aiInsightsPerMonth === 0
                          ? "Rule-based summaries only (no AI add-on)"
                          : `${plan.limits.aiInsightsPerMonth} optional AI summaries each month`}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-[#147D63] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>
                        {plan.limits.publicApiRequestsPerMonth.toLocaleString("en-US")} read-only
                        API requests each month
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-[#147D63] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>Support: {plan.limits.supportTier}</span>
                    </li>
                  </ul>
                </div>

                <Link
                  href={plan.planCode === "FREE" ? "/signup" : "/billing"}
                  className={`inline-flex h-11 w-full items-center justify-center rounded-[10px] px-4 text-[15px] font-medium no-underline transition-colors duration-150 ${
                    isPro
                      ? "bg-[#5157D9] text-white hover:bg-[#4047BD]"
                      : plan.planCode === "TEAM"
                        ? "bg-[#17243A] text-white hover:bg-[#10192B]"
                        : "bg-[#F0F4FA] border border-[#C7D2E3] text-[#17243A] hover:bg-[#E5ECF6]"
                  }`}
                >
                  {plan.planCode === "FREE"
                    ? "Create free workspace"
                    : `Choose ${plan.displayName}`}
                </Link>
              </div>
            );
          })}
        </div>

        <div className="rounded-[16px] border border-[#DFE6F0] bg-[#FFFFFF] p-6 sm:p-8 text-[16px] leading-[1.65] text-[#30415D] space-y-2 max-w-4xl shadow-[0_1px_2px_rgba(23,36,58,0.04)]">
          <h2 className="text-[18px] font-semibold text-[#17243A] m-0">
            No surprise overages, and separate from your cloud bills
          </h2>
          <p className="m-0">
            Every plan has clear built-in limits, so we never send automatic overage charges. Your
            Avenor subscription is billed in USD through Lemon Squeezy, which handles payments,
            receipts, and sales tax. It is completely separate from the bills you pay to Google
            Cloud, Vercel, Neon, or other tools you connect.
          </p>
        </div>
      </div>
    </PublicSiteShell>
  );
}
