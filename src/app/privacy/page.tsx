import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How Avenor reads data from connected tools, encrypts your credentials, and lets you export or delete your account.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-[#17243A] space-y-10">
      <div className="space-y-3">
        <p className="text-[14px] font-semibold text-[#5157D9] m-0">Privacy policy</p>
        <h1 className="text-[36px] font-semibold leading-[1.15] tracking-tight m-0">
          How Avenor handles your data
        </h1>
        <p className="text-[15px] text-[#475569] m-0">
          Version 2026-11-v1 · [CONFIRM: Company legal name and contact address]
        </p>
      </div>

      <section className="space-y-4 text-[16px] leading-[1.7] text-[#30415D] max-w-[68ch]">
        <h2 className="text-[21px] font-semibold text-[#17243A] pt-2 m-0">
          1. What Avenor reads from your connected tools
        </h2>
        <p className="m-0">
          When you connect a service—such as Google Analytics 4, Google Search Console, Google Cloud
          Billing, Neon, Supabase, Firebase, Cloudflare, Vercel, GitHub, Sentry, or PostHog—Avenor
          requests read-only access.
        </p>
        <p className="m-0">
          We never run queries against your customer database tables, never read your end users’
          emails or passwords, and strip out sensitive headers, cookies, IP addresses, and tokens
          before saving summary metrics.
        </p>

        <h2 className="text-[21px] font-semibold text-[#17243A] pt-4 m-0">
          2. How your credentials are stored and removed
        </h2>
        <p className="m-0">
          Saved OAuth tokens and API keys are encrypted before they are stored in our database. They
          are never sent back to your browser in plain text and are scrubbed from server logs.
        </p>
        <p className="m-0">
          If you disconnect a tool, Avenor stops syncing it right away, deletes its saved
          credentials from our database, and clears cached reports for that workspace.
        </p>

        <h2 className="text-[21px] font-semibold text-[#17243A] pt-4 m-0">
          3. Exporting or deleting your data
        </h2>
        <p className="m-0">
          You can download a copy of your account profile, workspace memberships, and consent
          history from Privacy Settings at any time. Workspace owners can delete a workspace and its
          saved credentials and metrics.
        </p>
        <p className="m-0">
          Deleting data removes it from our live database immediately. Automated database backups
          expire on their normal schedule, and Lemon Squeezy keeps payment invoices and tax records
          as required by accounting law.
        </p>
      </section>

      <nav
        aria-label="Privacy policy links"
        className="pt-6 border-t border-[#DFE6F0] flex flex-wrap gap-6 text-[15px]"
      >
        <Link href="/" className="text-[#5157D9] hover:underline">
          Back to homepage
        </Link>
        <Link href="/terms" className="text-[#5157D9] hover:underline">
          Terms of service
        </Link>
        <Link href="/security" className="text-[#5157D9] hover:underline">
          Security overview
        </Link>
      </nav>
    </main>
  );
}
