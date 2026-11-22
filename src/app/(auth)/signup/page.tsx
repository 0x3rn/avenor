"use client";

import { Button, ErrorState, FormField, TextInput } from "@avenor/ui";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { AuthShell } from "@/components/auth/auth-shell";

export default function SignupPage() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [organizationName, setOrganizationName] = React.useState("");
  const [workspaceName, setWorkspaceName] = React.useState("");
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string[]>>({});
  const [loading, setLoading] = React.useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});
    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          organizationName: organizationName.trim() || undefined,
          workspaceName: workspaceName.trim() || undefined,
        }),
      });

      const payload = await res.json();
      if (!res.ok) {
        setErrorMessage(
          payload?.error?.message ??
            "We couldn't create your account. Check the fields below and try again.",
        );
        if (payload?.error?.details) {
          setFieldErrors(payload.error.details);
        }
        setLoading(false);
        return;
      }

      window.location.assign("/onboarding");
    } catch {
      setErrorMessage(
        "We couldn't reach Avenor right now. Check your internet connection and try again.",
      );
      setLoading(false);
    }
  }

  return (
    <AuthShell
      variant="signup"
      eyebrow="14-day Pro trial · No credit card needed"
      title="Create your Avenor workspace"
      subtitle="Add your first website or app and connect your tools in read-only mode in a few minutes."
      footerSlot={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span>Already have an account?</span>
          <Link href="/login" className="font-medium text-[#5157D9] hover:text-[#4047BD]">
            Sign in
          </Link>
        </div>
      }
    >
      {errorMessage ? <ErrorState title="Could not create account" message={errorMessage} /> : null}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <FormField id="signup-name" label="Your name" required error={fieldErrors.name?.[0]}>
          <TextInput
            id="signup-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            hasError={Boolean(fieldErrors.name)}
            placeholder="Ada Lovelace"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </FormField>

        <FormField id="signup-email" label="Email address" required error={fieldErrors.email?.[0]}>
          <TextInput
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            hasError={Boolean(fieldErrors.email)}
            placeholder="ada@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </FormField>

        <FormField
          id="signup-password"
          label="Password"
          required
          hint="Use at least 8 characters. Saved tokens and credentials are encrypted."
          error={fieldErrors.password?.[0]}
        >
          <TextInput
            id="signup-password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            hasError={Boolean(fieldErrors.password)}
            placeholder="At least 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </FormField>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <FormField
            id="signup-organization"
            label="Company or team name"
            hint="Optional. You can change this later."
          >
            <TextInput
              id="signup-organization"
              name="organizationName"
              type="text"
              placeholder="Harbor Digital"
              value={organizationName}
              onChange={(e) => setOrganizationName(e.target.value)}
            />
          </FormField>

          <FormField
            id="signup-workspace"
            label="Workspace name"
            hint="Groups your websites and apps together."
          >
            <TextInput
              id="signup-workspace"
              name="workspaceName"
              type="text"
              placeholder="Main Products"
              value={workspaceName}
              onChange={(e) => setWorkspaceName(e.target.value)}
            />
          </FormField>
        </div>

        <div className="space-y-2.5 pt-1">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            className="w-full"
          >
            Create workspace &amp; start 14-day Pro preview
          </Button>
          <p className="text-[14px] leading-[1.5] text-[#475569] text-center m-0">
            No credit card needed. Switches to the Free plan ($0/month) after 14 days unless you
            upgrade.
          </p>
        </div>
      </form>
    </AuthShell>
  );
}
