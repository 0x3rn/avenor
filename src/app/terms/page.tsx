import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of service",
  description:
    "Clear rules for using Avenor workspaces, connecting accounts you own, managing trials, and cancelling subscriptions.",
};

export default function TermsOfServicePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-[#17243A] space-y-10">
      <div className="space-y-3">
        <p className="text-[14px] font-semibold text-[#5157D9] m-0">Terms of service</p>
        <h1 className="text-[36px] font-semibold leading-[1.15] tracking-tight m-0">
          Rules for using Avenor
        </h1>
        <p className="text-[15px] text-[#475569] m-0">
          Version 2026-11-v1 · [CONFIRM: Company legal name and governing jurisdiction]
        </p>
      </div>

      <section className="space-y-4 text-[16px] leading-[1.7] text-[#30415D] max-w-[68ch]">
        <h2 className="text-[21px] font-semibold text-[#17243A] pt-2 m-0">
          1. Only connect accounts you own or have permission to monitor
        </h2>
        <p className="m-0">
          You may only connect analytics, cloud, database, hosting, and code accounts that belong to
          you or that you have clear permission to view. Uptime checks may only point to public
          HTTPS websites you are allowed to monitor; private or internal network addresses are
          blocked.
        </p>

        <h2 className="text-[21px] font-semibold text-[#17243A] pt-4 m-0">
          2. Trials, subscriptions, and cancellation
        </h2>
        <p className="m-0">
          Paid plans are billed per workspace through Lemon Squeezy and are separate from bills
          charged by your connected cloud or hosting providers. New eligible workspaces receive one
          14-day Pro trial with no credit card needed, and switch to the Free plan automatically if
          you do not upgrade.
        </p>
        <p className="m-0">
          If you cancel a paid plan, you keep paid features until the end of your current paid
          period, and we do not delete your historical data when your workspace moves back to Free.
        </p>

        <h2 className="text-[21px] font-semibold text-[#17243A] pt-4 m-0">
          3. Third-party data delays and summaries
        </h2>
        <p className="m-0">
          Avenor displays metrics, alerts, and optional summaries based on data reported by the
          external tools you connect. Delays, sampling, or outages at those providers are outside
          our control, and events shown near each other on a timeline do not prove one caused the
          other.
        </p>
      </section>

      <nav
        aria-label="Terms of service links"
        className="pt-6 border-t border-[#DFE6F0] flex flex-wrap gap-6 text-[15px]"
      >
        <Link href="/" className="text-[#5157D9] hover:underline">
          Back to homepage
        </Link>
        <Link href="/privacy" className="text-[#5157D9] hover:underline">
          Privacy policy
        </Link>
        <Link href="/pricing" className="text-[#5157D9] hover:underline">
          Pricing
        </Link>
      </nav>
    </main>
  );
}
