"use client";

import { Badge, Button, Card, ErrorState, FormField, TextInput } from "@avenor/ui";
import { Check, Copy, KeyRound, Webhook } from "lucide-react";
import * as React from "react";
import type {
  ApiTokenMetadata,
  OutgoingWebhookEvent,
  OutgoingWebhookSubscriptionRecord,
  PublicApiScope,
} from "@/lib/public-api/tokens";

const TOKEN_SCOPE_OPTIONS: readonly PublicApiScope[] = [
  "projects:read",
  "metrics:read",
  "incidents:read",
  "deployments:read",
  "reports:read",
];

const WEBHOOK_EVENT_OPTIONS: readonly OutgoingWebhookEvent[] = [
  "incident.opened",
  "incident.resolved",
  "anomaly.detected",
  "deployment.recorded",
  "digest.completed",
];

export interface DeveloperSettingsClientProps {
  workspaceId: string;
  initialTokens: ApiTokenMetadata[];
  initialWebhooks: OutgoingWebhookSubscriptionRecord[];
  canManageDeveloper: boolean;
}

export function DeveloperSettingsClient({
  workspaceId,
  initialTokens,
  initialWebhooks,
  canManageDeveloper,
}: DeveloperSettingsClientProps) {
  const [tokens, setTokens] = React.useState(initialTokens);
  const [webhooks, setWebhooks] = React.useState(initialWebhooks);

  const [tokenName, setTokenName] = React.useState("");
  const [selectedScopes, setSelectedScopes] = React.useState<PublicApiScope[]>([
    "projects:read",
    "metrics:read",
  ]);
  const [expiresInDays, setExpiresInDays] = React.useState("90");
  const [creatingToken, setCreatingToken] = React.useState(false);
  const [plaintextToken, setPlaintextToken] = React.useState<string | null>(null);
  const [copiedToken, setCopiedToken] = React.useState(false);
  const [revokingId, setRevokingId] = React.useState<string | null>(null);

  const [webhookName, setWebhookName] = React.useState("");
  const [webhookUrl, setWebhookUrl] = React.useState("");
  const [selectedEvents, setSelectedEvents] = React.useState<OutgoingWebhookEvent[]>([
    "incident.opened",
    "incident.resolved",
  ]);
  const [creatingWebhook, setCreatingWebhook] = React.useState(false);
  const [webhookSecret, setWebhookSecret] = React.useState<string | null>(null);
  const [copiedSecret, setCopiedSecret] = React.useState(false);

  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  function toggleScope(scope: PublicApiScope) {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope],
    );
  }

  function toggleEvent(eventName: OutgoingWebhookEvent) {
    setSelectedEvents((prev) =>
      prev.includes(eventName) ? prev.filter((e) => e !== eventName) : [...prev, eventName],
    );
  }

  async function handleCreateToken(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage(null);
    setPlaintextToken(null);
    setCopiedToken(false);

    if (tokenName.trim().length < 2) {
      setErrorMessage("Enter a descriptive token name (at least 2 characters).");
      return;
    }
    if (selectedScopes.length === 0) {
      setErrorMessage("Select at least one read-only scope.");
      return;
    }

    setCreatingToken(true);
    try {
      const res = await fetch("/api/developer/tokens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workspaceId,
          name: tokenName.trim(),
          scopes: selectedScopes,
          expiresInDays: Number(expiresInDays) || 90,
        }),
      });
      const payload = (await res.json()) as {
        token?: ApiTokenMetadata;
        plaintextToken?: string;
        error?: { message?: string };
      };
      if (!res.ok || !payload.token) {
        setErrorMessage(payload.error?.message ?? "Unable to issue API token.");
        return;
      }
      const createdToken = payload.token;
      setTokens((prev) => [createdToken, ...prev]);
      setPlaintextToken(payload.plaintextToken ?? null);
      setTokenName("");
    } catch {
      setErrorMessage("Network error while creating API token.");
    } finally {
      setCreatingToken(false);
    }
  }

  async function handleRevokeToken(tokenId: string) {
    setRevokingId(tokenId);
    setErrorMessage(null);
    try {
      const res = await fetch(
        `/api/developer/tokens?tokenId=${encodeURIComponent(tokenId)}&workspaceId=${encodeURIComponent(workspaceId)}`,
        { method: "DELETE" },
      );
      if (!res.ok) {
        const payload = (await res.json()) as { error?: { message?: string } };
        setErrorMessage(payload.error?.message ?? "Unable to revoke API token.");
        return;
      }
      const revokedAt = new Date().toISOString();
      setTokens((prev) =>
        prev.map((tok) => (tok.id === tokenId ? { ...tok, revokedAtIso: revokedAt } : tok)),
      );
    } finally {
      setRevokingId(null);
    }
  }

  async function handleCreateWebhook(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage(null);
    setWebhookSecret(null);
    setCopiedSecret(false);

    if (webhookName.trim().length < 2) {
      setErrorMessage("Enter a webhook name (at least 2 characters).");
      return;
    }
    if (!webhookUrl.trim().startsWith("https://")) {
      setErrorMessage("Webhook URLs must use HTTPS.");
      return;
    }
    if (selectedEvents.length === 0) {
      setErrorMessage("Select at least one webhook event.");
      return;
    }

    setCreatingWebhook(true);
    try {
      const res = await fetch("/api/developer/tokens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_webhook",
          workspaceId,
          name: webhookName.trim(),
          targetUrl: webhookUrl.trim(),
          subscribedEvents: selectedEvents,
        }),
      });
      const payload = (await res.json()) as {
        subscription?: OutgoingWebhookSubscriptionRecord;
        signingSecretPlaintext?: string;
        error?: { message?: string };
      };
      if (!res.ok || !payload.subscription) {
        setErrorMessage(payload.error?.message ?? "Unable to register webhook.");
        return;
      }
      const createdSubscription = payload.subscription;
      setWebhooks((prev) => [createdSubscription, ...prev]);
      setWebhookSecret(payload.signingSecretPlaintext ?? null);
      setWebhookName("");
      setWebhookUrl("");
    } catch {
      setErrorMessage("Network error while registering webhook.");
    } finally {
      setCreatingWebhook(false);
    }
  }

  async function copyValue(value: string, setCopied: (v: boolean) => void) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-6" data-testid="developer-settings-client">
      {errorMessage ? <ErrorState title="Developer API error" message={errorMessage} /> : null}

      {/* API Tokens */}
      <Card className="p-5 sm:p-6 space-y-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-[#5157D9]" aria-hidden="true" />
            <h2 className="text-[17px] font-semibold text-[#17243A] m-0">Read-Only API Tokens</h2>
          </div>
          <p className="text-[13.5px] leading-[1.6] text-[#475569] m-0">
            Plaintext tokens (<code className="font-mono text-[12.5px]">avpat_*</code>) are shown
            once at creation and stored strictly as SHA-256 hashes.
          </p>
        </div>

        {plaintextToken ? (
          <div className="rounded-[10px] border border-[#CED3FF] bg-[#EEF0FF] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-[#17243A] m-0">
                Copy your new API token now — it won&apos;t be shown again
              </p>
              <p className="mt-1 mb-0 font-mono text-[12.5px] text-[#30415D] break-all">
                {plaintextToken}
              </p>
            </div>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => void copyValue(plaintextToken, setCopiedToken)}
              leftIcon={
                copiedToken ? (
                  <Check className="h-3.5 w-3.5 text-[#147D63]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )
              }
            >
              {copiedToken ? "Copied" : "Copy token"}
            </Button>
          </div>
        ) : null}

        {canManageDeveloper ? (
          <form
            onSubmit={handleCreateToken}
            className="rounded-[12px] border border-[#DFE6F0] bg-[#F7F9FC] p-4 space-y-4"
            data-testid="create-api-token-form"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_140px]">
              <FormField id="api-token-name" label="Token name" required>
                <TextInput
                  id="api-token-name"
                  value={tokenName}
                  onChange={(e) => setTokenName(e.target.value)}
                  placeholder="CI Metrics Reader"
                  required
                />
              </FormField>
              <FormField id="api-token-expiry" label="Expires (days)">
                <TextInput
                  id="api-token-expiry"
                  type="number"
                  min={1}
                  max={365}
                  value={expiresInDays}
                  onChange={(e) => setExpiresInDays(e.target.value)}
                />
              </FormField>
            </div>

            <div className="space-y-2">
              <p className="text-[13px] font-medium text-[#17243A] m-0">Read-only scopes</p>
              <div className="flex flex-wrap gap-3">
                {TOKEN_SCOPE_OPTIONS.map((scope) => (
                  <label
                    key={scope}
                    className="inline-flex items-center gap-1.5 text-[13px] text-[#30415D] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedScopes.includes(scope)}
                      onChange={() => toggleScope(scope)}
                    />
                    <code className="font-mono text-[12px]">{scope}</code>
                  </label>
                ))}
              </div>
            </div>

            <Button type="submit" variant="primary" loading={creatingToken}>
              Create API token
            </Button>
          </form>
        ) : null}

        {tokens.length === 0 ? (
          <p className="rounded-[10px] border border-[#DFE6F0] bg-[#F7F9FC] p-4 text-[14px] text-[#475569] m-0">
            No workspace API tokens issued yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] divide-y divide-[#DFE6F0] text-left text-[13px]">
              <thead className="bg-[#F0F4FA] font-semibold text-[#17243A]">
                <tr>
                  <th className="px-3 py-2.5">Name</th>
                  <th className="px-3 py-2.5">Prefix</th>
                  <th className="px-3 py-2.5">Scopes</th>
                  <th className="px-3 py-2.5">Status</th>
                  <th className="px-3 py-2.5">Expires</th>
                  <th className="px-3 py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F4FA]">
                {tokens.map((tok) => (
                  <tr key={tok.id}>
                    <td className="px-3 py-2.5 font-medium text-[#17243A]">{tok.name}</td>
                    <td className="px-3 py-2.5 font-mono">{tok.tokenPrefix}...</td>
                    <td className="px-3 py-2.5 font-mono text-[12px]">{tok.scopes.join(", ")}</td>
                    <td className="px-3 py-2.5">
                      <Badge tone={tok.revokedAtIso ? "neutral" : "success"}>
                        {tok.revokedAtIso ? "Revoked" : "Active"}
                      </Badge>
                    </td>
                    <td className="px-3 py-2.5 tabular-nums">
                      {tok.expiresAtIso ? tok.expiresAtIso.slice(0, 10) : "Never"}
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      {!tok.revokedAtIso && canManageDeveloper ? (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          loading={revokingId === tok.id}
                          onClick={() => void handleRevokeToken(tok.id)}
                        >
                          Revoke
                        </Button>
                      ) : (
                        <span className="text-[12px] text-[#94A3B8]">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Outgoing Webhooks */}
      <Card className="p-5 sm:p-6 space-y-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Webhook className="h-4 w-4 text-[#5157D9]" aria-hidden="true" />
            <h2 className="text-[17px] font-semibold text-[#17243A] m-0">
              Signed Outgoing Webhooks
            </h2>
          </div>
          <p className="text-[13.5px] leading-[1.6] text-[#475569] m-0">
            Receive HMAC-SHA256 signed POST notifications at HTTPS endpoints whenever incidents,
            anomalies, deployments, or digests occur.
          </p>
        </div>

        {webhookSecret ? (
          <div className="rounded-[10px] border border-[#CED3FF] bg-[#EEF0FF] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-[#17243A] m-0">
                Save your signing secret now — it won&apos;t be shown again
              </p>
              <p className="mt-1 mb-0 font-mono text-[12.5px] text-[#30415D] break-all">
                {webhookSecret}
              </p>
            </div>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => void copyValue(webhookSecret, setCopiedSecret)}
              leftIcon={
                copiedSecret ? (
                  <Check className="h-3.5 w-3.5 text-[#147D63]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )
              }
            >
              {copiedSecret ? "Copied" : "Copy secret"}
            </Button>
          </div>
        ) : null}

        {canManageDeveloper ? (
          <form
            onSubmit={handleCreateWebhook}
            className="rounded-[12px] border border-[#DFE6F0] bg-[#F7F9FC] p-4 space-y-4"
            data-testid="create-webhook-form"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormField id="webhook-name" label="Subscription name" required>
                <TextInput
                  id="webhook-name"
                  value={webhookName}
                  onChange={(e) => setWebhookName(e.target.value)}
                  placeholder="Ops Incident Receiver"
                  required
                />
              </FormField>
              <FormField id="webhook-url" label="HTTPS target URL" required>
                <TextInput
                  id="webhook-url"
                  type="url"
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                  placeholder="https://example.com/webhooks/avenor"
                  required
                />
              </FormField>
            </div>

            <div className="space-y-2">
              <p className="text-[13px] font-medium text-[#17243A] m-0">Subscribed events</p>
              <div className="flex flex-wrap gap-3">
                {WEBHOOK_EVENT_OPTIONS.map((ev) => (
                  <label
                    key={ev}
                    className="inline-flex items-center gap-1.5 text-[13px] text-[#30415D] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedEvents.includes(ev)}
                      onChange={() => toggleEvent(ev)}
                    />
                    <code className="font-mono text-[12px]">{ev}</code>
                  </label>
                ))}
              </div>
            </div>

            <Button type="submit" variant="primary" loading={creatingWebhook}>
              Register webhook
            </Button>
          </form>
        ) : null}

        {webhooks.length === 0 ? (
          <p className="rounded-[10px] border border-[#DFE6F0] bg-[#F7F9FC] p-4 text-[14px] text-[#475569] m-0">
            No outgoing webhook subscriptions registered yet.
          </p>
        ) : (
          <div className="space-y-2">
            {webhooks.map((wh) => (
              <div
                key={wh.id}
                className="rounded-[10px] border border-[#DFE6F0] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[13px]"
              >
                <div className="min-w-0 space-y-0.5">
                  <p className="font-semibold text-[#17243A] m-0">{wh.name}</p>
                  <p className="font-mono text-[12px] text-[#475569] break-all m-0">
                    {wh.targetUrl}
                  </p>
                  <p className="text-[12px] text-[#64748B] m-0">
                    Events: {wh.subscribedEvents.join(", ")}
                  </p>
                </div>
                <Badge tone={wh.enabled ? "success" : "neutral"}>
                  {wh.enabled ? "Enabled" : "Disabled"}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
