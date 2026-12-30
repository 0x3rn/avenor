import { roleHasPermission } from "@avenor/types";
import Link from "next/link";
import { redirect } from "next/navigation";
import { DeveloperSettingsClient } from "@/components/developer/developer-settings-client";
import { getServerSession } from "@/lib/auth-server";
import {
  listOutgoingWebhookSubscriptions,
  listWorkspaceApiTokens,
  OUTGOING_WEBHOOK_EVENTS,
} from "@/lib/public-api/tokens";

export default async function DeveloperSettingsPage() {
  const session = await getServerSession();
  if (!session) {
    redirect("/login");
  }

  const [tokens, webhooks] = await Promise.all([
    listWorkspaceApiTokens(session),
    listOutgoingWebhookSubscriptions(session),
  ]);
  const canManageDeveloper = roleHasPermission(session.activeWorkspace.role, "workspace:update");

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

      <DeveloperSettingsClient
        workspaceId={session.activeWorkspace.id}
        initialTokens={tokens}
        initialWebhooks={webhooks}
        canManageDeveloper={canManageDeveloper}
      />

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
            Webhook Signature Verification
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
