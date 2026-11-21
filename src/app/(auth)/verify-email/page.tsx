"use client";

import { Button, ErrorState, FormField, TextInput, WarningBanner } from "@avenor/ui";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { AuthShell } from "@/components/auth/auth-shell";

export default function VerifyEmailPage() {
  const [email, setEmail] = React.useState("");
  const [token, setToken] = React.useState("");
  const [verified, setVerified] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tokenParam = params.get("token");
    const emailParam = params.get("email");
    if (tokenParam) {
      setToken(tokenParam);
    }
    if (emailParam) {
      setEmail(emailParam);
    }
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (!email.trim().includes("@")) {
      setErrorMessage("That email address is missing an @. Check it and try again.");
      return;
    }
    if (!token.trim()) {
      setErrorMessage("Paste the verification code from your email to continue.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token }),
      });

      const payload = await res.json();
      if (!res.ok) {
        setErrorMessage(
          payload?.error?.message ??
            "We couldn't verify that code. Check that it wasn't expired or mistyped, then try again.",
        );
        setLoading(false);
        return;
      }

      setVerified(true);
      setLoading(false);
    } catch {
      setErrorMessage(
        "We couldn't reach Avenor right now. Check your internet connection and try again.",
      );
      setLoading(false);
    }
  }

  return (
    <AuthShell
      variant="verify-email"
      eyebrow="Email verification"
      title="Verify your email address"
      subtitle="Open the link we emailed you, or paste your verification code below."
      footerSlot={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link href="/dashboard" className="font-medium text-[#5157D9] hover:text-[#4047BD]">
            Open workspace
          </Link>
          <span>·</span>
          <Link href="/login" className="font-medium text-[#5157D9] hover:text-[#4047BD]">
            Back to sign in
          </Link>
        </div>
      }
    >
      {errorMessage ? <ErrorState title="Could not verify email" message={errorMessage} /> : null}

      {verified ? (
        <div className="space-y-4">
          <WarningBanner
            tone="signal"
            title="Email verified"
            description="Your email address is confirmed. You can now receive alerts and weekly summaries."
          />
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center h-10 px-4 rounded-[10px] bg-[#5157D9] text-white text-[14px] font-medium no-underline hover:bg-[#4047BD]"
          >
            Open workspace
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <FormField id="verify-email" label="Email address" required>
            <TextInput
              id="verify-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FormField>

          <FormField id="verify-token" label="Verification code" required>
            <TextInput
              id="verify-token"
              name="token"
              type="text"
              required
              placeholder="Paste the code from your email"
              value={token}
              onChange={(e) => setToken(e.target.value)}
            />
          </FormField>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            leftIcon={<CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
            className="w-full"
          >
            Confirm email address
          </Button>
        </form>
      )}
    </AuthShell>
  );
}
