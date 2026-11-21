"use client";

import { Button, ErrorState, FormField, TextInput } from "@avenor/ui";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { AuthShell } from "@/components/auth/auth-shell";

export default function LoginPage() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (!email.trim().includes("@")) {
      setErrorMessage("That email address is missing an @. Check it and try again.");
      return;
    }
    if (!password) {
      setErrorMessage("Enter your password to sign in.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const payload = await res.json();
      if (!res.ok) {
        setErrorMessage(
          payload?.error?.message ??
            "We couldn't sign you in with that email and password. Check them and try again.",
        );
        setLoading(false);
        return;
      }

      window.location.assign("/dashboard");
    } catch {
      setErrorMessage(
        "We couldn't reach Avenor right now. Check your internet connection and try again.",
      );
      setLoading(false);
    }
  }

  return (
    <AuthShell
      variant="login"
      eyebrow="Sign in"
      title="Sign in to Avenor"
      subtitle="Enter your email and password to open your workspace."
      footerSlot={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span>New to Avenor?</span>
          <Link href="/signup" className="font-medium text-[#5157D9] hover:text-[#4047BD]">
            Create a free workspace
          </Link>
        </div>
      }
    >
      {errorMessage ? <ErrorState title="Could not sign in" message={errorMessage} /> : null}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <FormField id="login-email" label="Email address" required>
          <TextInput
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </FormField>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="login-password" className="text-[14px] font-medium text-[#17243A]">
              Password
              <span className="text-[#BF4256] ml-1" aria-hidden="true">
                *
              </span>
            </label>
            <Link
              href="/forgot-password"
              className="text-[14px] font-medium text-[#5157D9] hover:text-[#4047BD] no-underline"
            >
              Forgot password?
            </Link>
          </div>
          <TextInput
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={loading}
          rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
          className="w-full"
        >
          Sign in to workspace
        </Button>
      </form>
    </AuthShell>
  );
}
