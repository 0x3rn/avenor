import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/auth-server";
import {
  listWorkspaceApiTokens,
  OUTGOING_WEBHOOK_EVENTS,
  PUBLIC_API_SCOPES,
} from "@/lib/public-api/tokens";

export default async function DeveloperSettingsPage() {
  const session = await getServerSession();
  if (!session) {
    redirect("/login");
  }

  const tokens = await listWorkspaceApiTokens(session);

  return (
    <div className="mx-auto max-w-5xl min-w-0 space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFE6F0] pb-5">
        <div className="min-w-0 space-y-1">
          <p className="text-[13px] font-semibold text-[#147D63] m-0">Read-Only Developer API</p>
          <h1 className="text-[26px] font-semibold text-[#17243A] m-0">
            API Tokens &amp; Outgoing Webhooks
          </h1>
          <p className="text-[14px] leading-[1.6] text-[#475569] max-w-2xl m-0">
            Scoped workspace tokens grant read-only access to projects, metrics, and incidents via{" "}
            <code className="font-mono text-[13px] break-all">/api/v1/*</code>. No connected
            provider write endpoints exist.
          </p>
        </div>
        <Link
          href="/api/v1/openapi.json"
          className="inline-flex h-10 shrink-0 items-center rounded-[10px] border border-[#C7D2E3] bg-[#FFFFFF] px-4 text-[13px] font-semibold text-[#17243A] no-underline hover:bg-[#F0F4FA] transition-colors"
        >
          View OpenAPI 3.1 Spec
        </Link>
      </header>

      <section className="min-w-0 rounded-[16px] border border-[#DFE6F0] bg-[#FFFFFF] p-5 sm:p-6 shadow-[0_1px_2px_rgba(23,36,58,0.04)]">
        <h2 className="text-[17px] font-semibold text-[#17243A] m-0">
          Active &amp; Revoked Tokens
        </h2>
        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#475569] m-0">
          Plaintext tokens (<code className="font-mono text-[12.5px]">avpat_*</code>) are shown once
          at creation and stored strictly as SHA-256 hashes. Available scopes:{" "}
          <code className="font-mono text-[12.5px] break-words">
            {PUBLIC_API_SCOPES.join(", ")}
          </code>
          .
        </p>

        {tokens.length === 0 ? (
          <p className="mt-4 rounded-[10px] border border-[#DFE6F0] bg-[#F7F9FC] p-4 text-[14px] text-[#475569] m-0">
            No workspace API tokens issued yet. Create a scoped read-only token via{" "}
            <code className="font-mono text-[13px] break-all">POST /api/developer/tokens</code>.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[540px] divide-y divide-[#DFE6F0] text-left text-[13px]">
              <thead className="bg-[#F0F4FA] font-semibold text-[#17243A]">
                <tr>
                  <th className="px-3 py-2.5">Name</th>
                  <th className="px-3 py-2.5">Prefix</th>
                  <th className="px-3 py-2.5">Scopes</th>
                  <th className="px-3 py-2.5">Status</th>
                  <th className="px-3 py-2.5">Expires</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F4FA]">
                {tokens.map((tok) => (
                  <tr key={tok.id}>
                    <td className="px-3 py-2.5 font-medium text-[#17243A]">{tok.name}</td>
                    <td className="px-3 py-2.5 font-mono">{tok.tokenPrefix}...</td>
                    <td className="px-3 py-2.5 font-mono">{tok.scopes.join(", ")}</td>
                    <td className="px-3 py-2.5">{tok.revokedAtIso ? "Revoked" : "Active"}</td>
                    <td className="px-3 py-2.5">{tok.expiresAtIso ?? "Never"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="min-w-0 rounded-[16px] border border-[#DFE6F0] bg-[#FFFFFF] p-5 sm:p-6 shadow-[0_1px_2px_rgba(23,36,58,0.04)]">
          <h3 className="text-[15px] font-semibold text-[#17243A] m-0">Quickstart Read Request</h3>
          <pre className="mt-3 max-w-full overflow-x-auto rounded-[10px] bg-[#10192B] p-3.5 text-[12px] leading-relaxed text-[#6EE7B7]">
            {`curl -H "Authorization: Bearer avpat_..." \\
  "${process.env.NEXT_PUBLIC_APP_URL || "https://app.avenor.dev"}/api/v1/projects?limit=20"`}
          </pre>
        </div>
        <div className="min-w-0 rounded-[16px] border border-[#DFE6F0] bg-[#FFFFFF] p-5 sm:p-6 text-[13.5px] leading-[1.6] text-[#30415D] shadow-[0_1px_2px_rgba(23,36,58,0.04)]">
          <h3 className="text-[15px] font-semibold text-[#17243A] m-0">
            Signed Outgoing Webhook Events
          </h3>
          <p className="mt-2 m-0 break-words">
            Supported events:{" "}
            <code className="font-mono text-[12.5px] break-all">
              {OUTGOING_WEBHOOK_EVENTS.join(", ")}
            </code>
            .
          </p>
          <p className="mt-2.5 m-0 break-words">
            Every delivery is HTTPS-only (SSRF-guarded) and signed with{" "}
            <code className="font-mono text-[12.5px] break-all">
              X-Avenor-Signature: t=&lt;unix&gt;,v1=&lt;hmac-sha256&gt;
            </code>{" "}
            over{" "}
            <code className="font-mono text-[12.5px] break-all">
              {`\${timestamp}.\${deliveryId}.\${rawBody}`}
            </code>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
