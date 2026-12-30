"use client";

import { Badge, Button, Card, ErrorState, FormField, TextInput, WarningBanner } from "@avenor/ui";
import { AlertTriangle, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import * as React from "react";
import type { PrivacyConsentRecord } from "@/lib/privacy/compliance";

export interface PrivacyControlsClientProps {
  workspaceId: string;
  workspaceName: string;
  workspaceSlug: string;
  userEmail: string;
  isOwner: boolean;
  initialConsents: PrivacyConsentRecord[];
}

export function PrivacyControlsClient({
  workspaceId,
  workspaceName,
  workspaceSlug,
  userEmail,
  isOwner,
  initialConsents,
}: PrivacyControlsClientProps) {
  const router = useRouter();
  const [consents, setConsents] = React.useState(initialConsents);
  const [updatingConsent, setUpdatingConsent] = React.useState(false);

  const [wsConfirmSlug, setWsConfirmSlug] = React.useState("");
  const [deletingWs, setDeletingWs] = React.useState(false);

  const [accountConfirmEmail, setAccountConfirmEmail] = React.useState("");
  const [deleteEmptyWorkspaces, setDeleteEmptyWorkspaces] = React.useState(true);
  const [deletingAccount, setDeletingAccount] = React.useState(false);

  const [feedback, setFeedback] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  async function handleRecordConsent(
    consentType: "TERMS" | "PRIVACY_POLICY" | "PRODUCT_UPDATES",
    granted: boolean,
  ) {
    setUpdatingConsent(true);
    setErrorMessage(null);
    setFeedback(null);
    try {
      const res = await fetch("/api/privacy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          consentType,
          policyVersion: "2026-11-v1",
          granted,
        }),
      });
      const payload = (await res.json()) as {
        consent?: PrivacyConsentRecord;
        error?: { message?: string };
      };
      if (!res.ok || !payload.consent) {
        setErrorMessage(payload.error?.message ?? "Could not record consent preference.");
        return;
      }
      const recordedConsent = payload.consent;
      setConsents((prev) => [recordedConsent, ...prev]);
      setFeedback("Consent preference recorded.");
    } catch {
      setErrorMessage("Network error while recording consent.");
    } finally {
      setUpdatingConsent(false);
    }
  }

  async function handleDeleteWorkspace(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage(null);
    setFeedback(null);
    if (wsConfirmSlug.trim() !== workspaceSlug) {
      setErrorMessage(`Type "${workspaceSlug}" exactly to confirm workspace deletion.`);
      return;
    }
    setDeletingWs(true);
    try {
      const res = await fetch("/api/privacy", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scope: "workspace",
          workspaceId,
          confirmationSlug: wsConfirmSlug.trim(),
        }),
      });
      const payload = (await res.json()) as { error?: { message?: string } };
      if (!res.ok) {
        setErrorMessage(payload.error?.message ?? "Unable to delete workspace.");
        return;
      }
      setFeedback(`Workspace "${workspaceName}" deleted.`);
      router.push("/dashboard");
      router.refresh();
    } catch {
      setErrorMessage("Network error while deleting workspace.");
    } finally {
      setDeletingWs(false);
    }
  }

  async function handleDeleteAccount(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage(null);
    setFeedback(null);
    if (accountConfirmEmail.trim().toLowerCase() !== userEmail.toLowerCase()) {
      setErrorMessage(`Type "${userEmail}" exactly to confirm account deletion.`);
      return;
    }
    setDeletingAccount(true);
    try {
      const res = await fetch("/api/privacy", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scope: "account",
          confirmationEmail: accountConfirmEmail.trim(),
          deleteSoleOwnedEmptyWorkspaces: deleteEmptyWorkspaces,
        }),
      });
      const payload = (await res.json()) as { error?: { message?: string } };
      if (!res.ok) {
        setErrorMessage(payload.error?.message ?? "Unable to delete personal account.");
        return;
      }
      await fetch("/api/auth/signout", { method: "POST" });
      window.location.assign("/login");
    } catch {
      setErrorMessage("Network error while deleting account.");
    } finally {
      setDeletingAccount(false);
    }
  }

  return (
    <div className="space-y-6" data-testid="privacy-controls-client">
      {feedback ? (
        <WarningBanner tone="signal" title="Privacy update" description={feedback} />
      ) : null}
      {errorMessage ? <ErrorState title="Privacy action failed" message={errorMessage} /> : null}

      {/* Consent Ledger */}
      <Card className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#5157D9]" aria-hidden="true" />
            <h2 className="text-[16px] font-semibold text-[#17243A] m-0">
              Recorded Consent Ledger ({consents.length})
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={updatingConsent}
              onClick={() => void handleRecordConsent("PRODUCT_UPDATES", true)}
            >
              Opt in to product updates
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={updatingConsent}
              onClick={() => void handleRecordConsent("PRODUCT_UPDATES", false)}
            >
              Withdraw product updates
            </Button>
          </div>
        </div>

        {consents.length === 0 ? (
          <p className="text-[13.5px] text-[#64748B] m-0">
            No explicit consent records logged yet.
          </p>
        ) : (
          <div className="space-y-2">
            {consents.map((c) => (
              <div
                key={c.id}
                className="rounded-[8px] border border-[#DFE6F0] px-4 py-2.5 flex items-center justify-between text-[13px]"
              >
                <span className="font-medium text-[#17243A]">
                  {c.consentType} ({c.policyVersion})
                </span>
                <Badge tone={c.granted ? "success" : "neutral"}>
                  {c.granted ? "Granted" : "Withdrawn"}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Danger Zone: Delete Workspace */}
      {isOwner ? (
        <Card
          className="p-5 sm:p-6 space-y-4 border-[#BF4256]/30 bg-[#FFF8F9]"
          data-testid="delete-workspace-card"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="h-5 w-5 text-[#BF4256] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <h2 className="text-[16px] font-semibold text-[#17243A] m-0">
                Delete workspace: {workspaceName}
              </h2>
              <p className="text-[13.5px] text-[#475569] m-0">
                Permanently deletes this workspace, its projects, metrics, and stored provider
                tokens from the live database. This cannot be undone.
              </p>
            </div>
          </div>

          <form onSubmit={handleDeleteWorkspace} className="space-y-3 max-w-md">
            <FormField
              id="confirm-workspace-slug"
              label={`Type "${workspaceSlug}" to confirm`}
              required
            >
              <TextInput
                id="confirm-workspace-slug"
                value={wsConfirmSlug}
                onChange={(e) => setWsConfirmSlug(e.target.value)}
                placeholder={workspaceSlug}
                required
              />
            </FormField>
            <Button
              type="submit"
              variant="destructive-avenor-only"
              loading={deletingWs}
              disabled={wsConfirmSlug.trim() !== workspaceSlug}
            >
              Delete workspace permanently
            </Button>
          </form>
        </Card>
      ) : null}

      {/* Danger Zone: Delete Personal Account */}
      <Card
        className="p-5 sm:p-6 space-y-4 border-[#BF4256]/30 bg-[#FFF8F9]"
        data-testid="delete-account-card"
      >
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="h-5 w-5 text-[#BF4256] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="text-[16px] font-semibold text-[#17243A] m-0">
              Delete personal account
            </h2>
            <p className="text-[13.5px] text-[#475569] m-0">
              Removes your account credentials and active sessions permanently. Transfer ownership
              first if you are the sole owner of any shared workspace with teammates.
            </p>
          </div>
        </div>

        <form onSubmit={handleDeleteAccount} className="space-y-3 max-w-md">
          <label className="flex items-center gap-2 text-[13px] text-[#30415D] cursor-pointer">
            <input
              type="checkbox"
              checked={deleteEmptyWorkspaces}
              onChange={(e) => setDeleteEmptyWorkspaces(e.target.checked)}
            />
            <span>Also delete empty workspaces where I am the only member</span>
          </label>
          <FormField id="confirm-account-email" label={`Type "${userEmail}" to confirm`} required>
            <TextInput
              id="confirm-account-email"
              type="email"
              value={accountConfirmEmail}
              onChange={(e) => setAccountConfirmEmail(e.target.value)}
              placeholder={userEmail}
              required
            />
          </FormField>
          <Button
            type="submit"
            variant="destructive-avenor-only"
            loading={deletingAccount}
            disabled={accountConfirmEmail.trim().toLowerCase() !== userEmail.toLowerCase()}
          >
            Delete my account permanently
          </Button>
        </form>
      </Card>
    </div>
  );
}
