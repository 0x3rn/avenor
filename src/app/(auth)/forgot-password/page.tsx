"use client";

import { Button, ErrorState, FormField, TextInput, WarningBanner } from "@avenor/ui";
import { Mail } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { AuthShell } from "@/components/auth/auth-shell";

export default function ForgotPasswordPage() {
  const [email, setEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (!email.trim().includes("@")) {
      setErrorMessage("That email address is missing an @. Check it and try again.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const payload = await res.json();
      if (!res.ok) {
        setErrorMessage(
          payload?.error?.message ??
            "We couldn't send a reset link. Check your email and try again.",
        );
        setLoading(false);
        return;
      }

      setSubmitted(true);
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
      variant="forgot-password"
      eyebrow="Password reset"
      title="Reset your password"
      subtitle="Enter the email address you use for Avenor and we’ll send you a reset link."
      footerSlot={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span>Remembered your password?</span>
          <Link href="/login" className="font-medium text-[#5157D9] hover:text-[#4047BD]">
            Back to sign in
          </Link>
        </div>
      }
    >
      {errorMessage ? (
        <ErrorState title="Could not send reset link" message={errorMessage} />
      ) : null}

      {submitted ? (
        <div className="space-y-4">
          <WarningBanner
            tone="signal"
            title="Check your email"
            description={`If an account exists for ${email}, we sent a one-time reset link that expires in 60 minutes.`}
          />
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/login"
              className="inline-flex items-center justify-center h-10 px-4 rounded-[10px] bg-[#5157D9] text-white text-[14px] font-medium no-underline hover:bg-[#4047BD]"
            >
              Back to sign in
            </Link>
            <Link
              href="/reset-password"
              className="inline-flex items-center justify-center h-10 px-4 rounded-[10px] border border-[#C7D2E3] bg-[#FFFFFF] text-[#17243A] text-[14px] font-medium no-underline hover:bg-[#F0F4FA]"
            >
              Have a reset code? Enter it here
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <FormField id="reset-email" label="Email address" required>
            <TextInput
              id="reset-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FormField>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            leftIcon={<Mail className="h-4 w-4" aria-hidden="true" />}
            className="w-full"
          >
            Send password reset link
          </Button>
        </form>
      )}
    </AuthShell>
  );
}
