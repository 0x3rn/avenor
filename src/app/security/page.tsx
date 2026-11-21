import type { Metadata } from "next";
import Link from "next/link";
import { PublicSiteShell } from "@/components/marketing/public-site-shell";
import {
  evaluateSecurityReleaseGate,
  OWASP_ASVS_5_CONTROLS,
  PROVIDER_PRIVILEGE_MATRIX,
} from "@/lib/ops/security-audit";

export const metadata: Metadata = {
  title: "Security",
  description:
    "How Avenor keeps connected accounts read-only, encrypts saved tokens, isolates workspaces, and handles security reports.",
};

export default function SecurityPage() {
  const gate = evaluateSecurityReleaseGate();

  return (
    <PublicSiteShell>
      <div className="mx-auto max-w-[1280px] space-y-12 px-4 sm:px-6 py-14 sm:py-20 text-[#17243A]">
        <div className="border-b border-[#DFE6F0] pb-8">
          <div className="space-y-4 max-w-3xl">
            <p className="text-[14px] font-semibold text-[#147D63] m-0">Security</p>
            <h1 className="text-[36px] sm:text-[42px] font-semibold leading-[1.15] tracking-[-0.025em] m-0">
              How Avenor protects your accounts and data.
            </h1>
            <p className="text-[17px] leading-[1.65] text-[#30415D] m-0">
              Avenor is built to be strictly read-only. It can read traffic, costs, usage, and
              uptime from the tools you connect, but it can never deploy code, change DNS, edit
              databases, change cloud budgets, or modify settings in your accounts.
            </p>
          </div>
        </div>

        <section className="rounded-[16px] border border-[#F5D9A6] bg-[#FFF5E5] p-6 sm:p-7 text-[16px] leading-[1.65] text-[#5C3A08] space-y-2">
          <h2 className="text-[18px] font-semibold text-[#17243A] m-0">Honest audit status</h2>
          <p className="m-0">
            We follow OWASP security engineering practices and test our read-only boundaries
            automatically. Avenor does not currently hold SOC 2 or ISO 27001 certification, and an
            independent third-party security review is planned before general release.
          </p>
          <p className="text-[14px] text-[#5C3A08] m-0">
            Internal automated security checks:{" "}
            <strong>
              {gate.internalAuditPassed
                ? "Passing (no open high or critical issues)"
                : "Action required"}
            </strong>{" "}
            · External security review: <strong>Planned before general release</strong>.
          </p>
        </section>

        <section className="space-y-5">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-[24px] font-semibold m-0">Core protections</h2>
            <p className="text-[16px] leading-[1.65] text-[#30415D] m-0">
              These safeguards run across every workspace to keep accounts isolated and credentials
              private.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {OWASP_ASVS_5_CONTROLS.map((ctrl) => (
              <div
                key={ctrl.asvsRef}
                className="rounded-[16px] border border-[#DFE6F0] bg-[#FFFFFF] p-6 shadow-[0_1px_2px_rgba(23,36,58,0.04)]"
              >
                <p className="text-[14px] font-medium text-[#5157D9] m-0">{ctrl.domain}</p>
                <h3 className="mt-1.5 text-[17px] font-semibold text-[#17243A] m-0">
                  {ctrl.asvsRef}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-[#30415D] m-0">
                  {ctrl.controlSummary}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-[24px] font-semibold m-0">
              What Avenor can read—and cannot change—for each tool
            </h2>
            <p className="text-[16px] leading-[1.65] text-[#30415D] m-0">
              Every integration requests only the minimum read-only permissions needed and blocks
              write actions by design.
            </p>
          </div>
          <div className="overflow-x-auto rounded-[16px] border border-[#DFE6F0] bg-[#FFFFFF] shadow-[0_1px_2px_rgba(23,36,58,0.04)]">
            <table className="w-full min-w-[720px] divide-y divide-[#DFE6F0] text-left text-[14px]">
              <thead className="bg-[#F0F4FA] font-semibold text-[#17243A]">
                <tr>
                  <th className="px-4 py-3.5">Connected tool</th>
                  <th className="px-4 py-3.5">Read-only access requested</th>
                  <th className="px-4 py-3.5">Blocked actions</th>
                  <th className="px-4 py-3.5">Data boundary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F4FA] text-[#30415D]">
                {PROVIDER_PRIVILEGE_MATRIX.map((row) => (
                  <tr key={row.providerKey}>
                    <td className="px-4 py-3.5 font-semibold text-[#17243A]">{row.displayName}</td>
                    <td className="px-4 py-3.5 font-mono text-[13px]">
                      {row.requestedScopes.join(", ")}
                    </td>
                    <td className="px-4 py-3.5 leading-[1.5]">{row.blockedMutationSurface}</td>
                    <td className="px-4 py-3.5 leading-[1.5]">{row.residualRiskNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-[16px] border border-[#DFE6F0] bg-[#FFFFFF] p-6 sm:p-7 text-[16px] leading-[1.65] text-[#30415D] space-y-2 max-w-3xl shadow-[0_1px_2px_rgba(23,36,58,0.04)]">
          <h2 className="text-[19px] font-semibold text-[#17243A] m-0">Report a security issue</h2>
          <p className="m-0">
            If you spot a security problem, let us know through the{" "}
            <Link href="/contact" className="font-medium text-[#5157D9] underline">
              support form
            </Link>{" "}
            and choose <strong>Security report</strong> as the topic. Please do not paste live API
            keys, passwords, or database links—our form removes secret patterns automatically before
            saving your message.
          </p>
        </section>
      </div>
    </PublicSiteShell>
  );
}
