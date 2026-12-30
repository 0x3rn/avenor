"use client";

import { Button, ErrorState, FormField, TextInput, WarningBanner } from "@avenor/ui";
import { KeyRound } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { AuthShell } from "@/components/auth/auth-shell";

export default function ResetPasswordPage() {
  const [email, setEmail] = React.useState("");
  const [token, setToken] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [completed, setCompleted] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const emailParam = params.get("email");
    const tokenParam = params.get("token");
    if (emailParam) {
      setEmail(emailParam);
    }
    if (tokenParam) {
      setToken(tokenParam);
    }
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (!email.trim().includes("@")) {
      setErrorMessage("Enter a valid email address.");
      return;
    }
    if (!token.trim()) {
      setErrorMessage("Paste the reset code from your email.");
      return;
    }
    if (newPassword.length < 8) {
      setErrorMessage("Choose a password with at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMessage("Your two passwords don't match yet.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          token: token.trim(),
          newPassword,
        }),
      });
      const payload = (await res.json()) as { error?: { message?: string } };
      if (!res.ok) {
        setErrorMessage(
          payload.error?.message ??
            "That reset link is invalid or expired. Request a fresh link and try again.",
        );
        return;
      }
      setCompleted(true);
    } catch {
      setErrorMessage(
        "We couldn't reach Avenor right now. Check your internet connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      variant="reset-password"
      eyebrow="Password reset"
      title="Choose a new password"
      subtitle="Enter your reset code and pick a new password. Older sessions sign out automatically."
      footerSlot={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link href="/forgot-password" className="font-medium text-[#5157D9] hover:text-[#4047BD]">
            Request a new link
          </Link>
          <Link href="/login" className="font-medium text-[#5157D9] hover:text-[#4047BD]">
            Back to sign in
          </Link>
        </div>
      }
    >
      {errorMessage ? <ErrorState title="Could not reset password" message={errorMessage} /> : null}

      {completed ? (
        <div className="space-y-4">
          <WarningBanner
            tone="signal"
            title="Password updated"
            description="Your password has been changed and all older browser sessions have been signed out. Sign in with your new password."
          />
          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center rounded-[10px] bg-[#5157D9] px-4 text-[14px] font-medium text-white no-underline hover:bg-[#4047BD]"
          >
            Sign in with new password
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <FormField id="reset-account-email" label="Email address" required>
            <TextInput
              id="reset-account-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FormField>

          <FormField id="reset-token" label="Reset code" required>
            <TextInput
              id="reset-token"
              name="token"
              type="text"
              required
              placeholder="Paste the code from your reset email"
              value={token}
              onChange={(e) => setToken(e.target.value)}
            />
          </FormField>

          <FormField
            id="reset-new-password"
            label="New password"
            hint="At least 8 characters."
            required
          >
            <TextInput
              id="reset-new-password"
              name="newPassword"
              type="password"
              autoComplete="new-password"
              required
              placeholder="Enter a new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </FormField>

          <FormField id="reset-confirm-password" label="Confirm new password" required>
            <TextInput
              id="reset-confirm-password"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              required
              placeholder="Re-enter your new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </FormField>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            leftIcon={<KeyRound className="h-4 w-4" aria-hidden="true" />}
            className="w-full"
          >
            Update password
          </Button>
        </form>
      )}
    </AuthShell>
  );
}
