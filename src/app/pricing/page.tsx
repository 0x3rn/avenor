import type { Metadata } from "next";
import Link from "next/link";
import { AVENOR_PLAN_CATALOG } from "@/lib/billing/plan-catalog";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple per-workspace pricing for Avenor: Free ($0), Pro ($19/month), and Team ($59/month), with a 14-day Pro trial and no surprise overage bills.",
};

export default function PublicPricingPage() {
  const plans = [AVENOR_PLAN_CATALOG.FREE, AVENOR_PLAN_CATALOG.PRO, AVENOR_PLAN_CATALOG.TEAM];

  return (
    <main className="mx-auto max-w-6xl px-6 py-16 text-[#17243A] space-y-12">
      <div className="max-w-2xl space-y-4">
        <p className="text-[14px] font-semibold text-[#5157D9] m-0">Pricing</p>
        <h1 className="text-[36px] sm:text-[42px] font-semibold leading-[1.15] tracking-tight m-0">
          Simple plans for the websites and apps you run.
        </h1>
        <p className="text-[17px] leading-[1.65] text-[#30415D] m-0">
          You pay one flat price per workspace. Every new workspace starts with a free 14-day Pro
          trial with no credit card needed. If you do not upgrade, your workspace switches back to
          the Free plan automatically with no charge.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.planCode}
            className="rounded-[14px] border border-[#DFE6F0] bg-[#FFFFFF] p-6 sm:p-7 flex flex-col justify-between space-y-6 shadow-xs"
          >
            <div className="space-y-4">
              <div>
                <h2 className="text-[22px] font-semibold m-0">{plan.displayName}</h2>
                <p className="text-[15px] leading-[1.55] text-[#475569] mt-1.5 mb-0">
                  {plan.audienceLabel}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[36px] font-semibold font-mono m-0">
                  ${plan.monthlyPriceUsd}
                  <span className="text-[15px] font-sans font-normal text-[#475569]"> /month</span>
                </p>
                {plan.annualTotalUsd > 0 ? (
                  <p className="text-[14px] text-[#5157D9] font-medium m-0">
                    Or ${plan.annualTotalUsd}/year (${plan.annualMonthlyEquivalentUsd}/month — save
                    ${plan.annualSavingsUsd} a year)
                  </p>
                ) : (
                  <p className="text-[14px] text-[#475569] m-0">
                    Free forever. No credit card required.
                  </p>
                )}
              </div>

              <ul className="space-y-2.5 text-[15px] leading-[1.5] text-[#30415D] border-t border-[#F1F5F9] pt-4 list-disc pl-5 m-0">
                <li>
                  Up to {plan.limits.maxProjects}{" "}
                  {plan.limits.maxProjects === 1 ? "website or app" : "websites or apps"}
                </li>
                <li>Up to {plan.limits.maxMappedSources} connected read-only tools</li>
                <li>
                  Up to {plan.limits.maxMembers}{" "}
                  {plan.limits.maxMembers === 1 ? "team member" : "team members"}
                </li>
                <li>{plan.limits.retentionDays} days of saved history</li>
                <li>
                  {plan.limits.maxUptimeMonitors} uptime{" "}
                  {plan.limits.maxUptimeMonitors === 1 ? "check" : "checks"} (every{" "}
                  {plan.limits.uptimePollingMinutes} minutes)
                </li>
                <li>
                  {plan.limits.csvExportsPerMonth} CSV and {plan.limits.pdfExportsPerMonth} PDF
                  exports each month
                </li>
                <li>
                  {plan.limits.aiInsightsPerMonth === 0
                    ? "Deterministic summaries only (no AI add-on)"
                    : `${plan.limits.aiInsightsPerMonth} optional AI summaries each month`}
                </li>
                <li>
                  {plan.limits.publicApiRequestsPerMonth.toLocaleString("en-US")} read-only API
                  requests each month
                </li>
                <li>Support: {plan.limits.supportTier}</li>
              </ul>
            </div>

            <Link
              href={plan.planCode === "FREE" ? "/signup" : "/billing"}
              className="inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-[#5157D9] px-4 text-[15px] font-medium text-white no-underline hover:bg-[#4348C7] transition-colors"
            >
              {plan.planCode === "FREE" ? "Create free workspace" : `Choose ${plan.displayName}`}
            </Link>
          </div>
        ))}
      </div>

      <div className="rounded-[12px] border border-[#DFE6F0] bg-[#FFFFFF] p-6 text-[16px] leading-[1.65] text-[#30415D] space-y-2 max-w-4xl">
        <h2 className="text-[18px] font-semibold text-[#17243A] m-0">
          No surprise overages, and separate from your cloud bills
        </h2>
        <p className="m-0">
          Every plan has clear built-in limits, so we never send automatic overage charges. Your
          Avenor subscription is billed in USD through Lemon Squeezy, which handles payments,
          receipts, and sales tax. It is completely separate from the bills you pay to Google Cloud,
          Vercel, Neon, or other tools you connect.
        </p>
      </div>

      <nav aria-label="Pricing footer links" className="flex flex-wrap gap-6 text-[15px]">
        <Link href="/" className="text-[#5157D9] hover:underline">
          Back to homepage
        </Link>
        <Link href="/security" className="text-[#5157D9] hover:underline">
          Read how we keep your data safe
        </Link>
        <Link href="/help" className="text-[#5157D9] hover:underline">
          Help and FAQ
        </Link>
        <Link href="/privacy" className="text-[#5157D9] hover:underline">
          Privacy policy
        </Link>
        <Link href="/terms" className="text-[#5157D9] hover:underline">
          Terms of service
        </Link>
      </nav>
    </main>
  );
}
