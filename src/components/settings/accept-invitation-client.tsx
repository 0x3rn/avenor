"use client";

import { Button, Card, ErrorState, FormField, TextInput, WarningBanner } from "@avenor/ui";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";

export function AcceptInvitationClient({ userEmail }: { userEmail: string }) {
  const router = useRouter();
  const [token, setToken] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [accepted, setAccepted] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tokenParam = params.get("token");
    if (tokenParam) {
      setToken(tokenParam);
    }
  }, []);

  async function handleAccept(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage(null);
    if (!token.trim()) {
      setErrorMessage("Paste your invitation token to join the workspace.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/team/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "accept", token: token.trim() }),
      });
      const payload = (await res.json()) as { error?: { message?: string } };
      if (!res.ok) {
        setErrorMessage(
          payload.error?.message ?? "This invitation link is invalid, expired, or already used.",
        );
        return;
      }
      setAccepted(true);
      router.refresh();
    } catch {
      setErrorMessage("Network error while accepting invitation.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="mx-auto max-w-lg p-6 space-y-5" data-testid="accept-invitation-card">
      <div className="space-y-1">
        <h1 className="text-[22px] font-semibold text-[#17243A] m-0">Accept workspace invite</h1>
        <p className="text-[14px] text-[#475569] m-0">
          Signed in as <strong className="text-[#17243A]">{userEmail}</strong>. Confirm the invite
          token below to join the workspace.
        </p>
      </div>

      {errorMessage ? <ErrorState title="Could not accept invite" message={errorMessage} /> : null}

      {accepted ? (
        <div className="space-y-4">
          <WarningBanner
            tone="signal"
            title="Invitation accepted"
            description="You now have access to the workspace. Switch workspaces anytime from the sidebar."
          />
          <Link
            href="/dashboard"
            className="inline-flex h-10 items-center rounded-[10px] bg-[#5157D9] px-4 text-[14px] font-medium text-white no-underline hover:bg-[#4047BD]"
          >
            Go to dashboard
          </Link>
        </div>
      ) : (
        <form onSubmit={handleAccept} className="space-y-4">
          <FormField id="invite-token-input" label="Invitation token" required>
            <TextInput
              id="invite-token-input"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Paste the invite token from your email"
              required
            />
          </FormField>
          <Button
            type="submit"
            variant="primary"
            loading={submitting}
            leftIcon={<CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
            className="w-full"
          >
            Accept invitation
          </Button>
        </form>
      )}
    </Card>
  );
}
