import type { Metadata } from "next";
import Link from "next/link";
import { SupportRequestForm } from "@/components/support/support-request-form";

export const metadata: Metadata = {
  title: "Help & support",
  description:
    "Plain answers to common questions about connecting tools, billing, and privacy in Avenor, plus a direct support form.",
};

export default function HelpCenterPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 text-[#17243A] space-y-10">
      <div className="space-y-3 max-w-2xl">
        <p className="text-[14px] font-semibold text-[#5157D9] m-0">Help and support</p>
        <h1 className="text-[36px] font-semibold leading-[1.15] tracking-tight m-0">
          Get help with Avenor
        </h1>
        <p className="text-[17px] leading-[1.65] text-[#30415D] m-0">
          Read quick answers below, or send us a message about setup, billing, or a bug. [CONFIRM:
          support hours and typical reply time, e.g., Monday to Friday within 1 business day.]
        </p>
      </div>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 text-[15px] leading-[1.6]">
        <div className="rounded-[12px] border border-[#DFE6F0] bg-[#FFFFFF] p-6 space-y-2">
          <h2 className="text-[17px] font-semibold text-[#17243A] m-0">
            Can Avenor change my cloud, site, or database?
          </h2>
          <p className="text-[#30415D] m-0">
            No. Every connection is strictly read-only. Avenor never runs queries on your customer
            tables, changes DNS settings, edits cloud budgets, or deploys code.
          </p>
        </div>
        <div className="rounded-[12px] border border-[#DFE6F0] bg-[#FFFFFF] p-6 space-y-2">
          <h2 className="text-[17px] font-semibold text-[#17243A] m-0">
            Are Avenor bills mixed with my cloud bills?
          </h2>
          <p className="text-[#30415D] m-0">
            Never. Your Avenor plan is billed separately through Lemon Squeezy. The cloud spending
            screens only show read-only cost reports from providers like Google Cloud or Vercel.
          </p>
        </div>
        <div className="rounded-[12px] border border-[#DFE6F0] bg-[#FFFFFF] p-6 space-y-2">
          <h2 className="text-[17px] font-semibold text-[#17243A] m-0">
            Why does a metric say “Not connected” instead of 0?
          </h2>
          <p className="text-[#30415D] m-0">
            Avenor only shows 0 when a connected tool genuinely reported zero. If a tool is not
            connected, delayed, or needs permission, we label it clearly so you are never misled.
          </p>
        </div>
        <div className="rounded-[12px] border border-[#DFE6F0] bg-[#FFFFFF] p-6 space-y-2">
          <h2 className="text-[17px] font-semibold text-[#17243A] m-0">
            What happens if I cancel or downgrade?
          </h2>
          <p className="text-[#30415D] m-0">
            You keep paid features until the end of your current billing period, and we never delete
            your saved history when you move to the Free plan.
          </p>
        </div>
      </section>

      <SupportRequestForm />

      <nav aria-label="Help footer links" className="flex flex-wrap gap-6 text-[15px]">
        <Link href="/" className="text-[#5157D9] hover:underline">
          Back to homepage
        </Link>
        <Link href="/pricing" className="text-[#5157D9] hover:underline">
          Pricing
        </Link>
        <Link href="/security" className="text-[#5157D9] hover:underline">
          Security
        </Link>
        <Link href="/privacy" className="text-[#5157D9] hover:underline">
          Privacy policy
        </Link>
      </nav>
    </main>
  );
}
