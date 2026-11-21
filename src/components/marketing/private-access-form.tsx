"use client";

import { Badge, Button, TextInput } from "@avenor/ui";
import { CheckCircle2, Lock } from "lucide-react";
import * as React from "react";

export function PrivateAccessRequestForm() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [productCountHint, setProductCountHint] = React.useState("2-5 products");
  const [submitting, setSubmitting] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [confirmationMessage, setConfirmationMessage] = React.useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage(null);
    setConfirmationMessage(null);

    if (name.trim().length < 2) {
      setErrorMessage("Please enter your name (at least 2 characters).");
      return;
    }
    if (!email.includes("@")) {
      setErrorMessage("That email address is missing an @. Check it and try again.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/access-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          productCountHint,
        }),
      });
      const data = (await response.json()) as {
        confirmationMessage?: string;
        error?: { message?: string };
      };
      if (!response.ok) {
        setErrorMessage(
          data.error?.message ?? "We couldn't save your request. Check your details and try again.",
        );
        return;
      }
      setConfirmationMessage(
        data.confirmationMessage ??
          "Request saved. We will email you as soon as your invite is ready.",
      );
      setName("");
      setEmail("");
    } catch {
      setErrorMessage(
        "We couldn't reach Avenor right now. Check your internet connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      id="request-access"
      data-testid="private-access-request-card"
      className="mx-auto mt-8 max-w-xl rounded-[16px] border border-[#2E4066] bg-[#162138] p-6 text-left space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[16px] font-semibold text-[#F8FAFC]">
          <Lock className="h-4 w-4 text-[#7C83FF]" aria-hidden="true" />
          <span>Request early access</span>
        </div>
        <Badge tone="indigo">Early preview</Badge>
      </div>

      {confirmationMessage ? (
        <div
          role="status"
          data-testid="private-access-confirmation"
          className="flex items-start gap-2.5 rounded-[10px] border border-[#147D63] bg-[#0F2A24] p-4 text-[14px] leading-[1.55] text-[#B9E6D2]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#34D399]" aria-hidden="true" />
          <span>{confirmationMessage}</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="access-request-name"
                className="block text-[14px] font-medium text-[#E2E8F0] mb-1.5"
              >
                Your name
              </label>
              <TextInput
                id="access-request-name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ada Lovelace"
                required
                className="bg-[#0F172A] border-[#334155] text-[#F8FAFC] placeholder:text-[#94A3B8]"
              />
            </div>
            <div>
              <label
                htmlFor="access-request-email"
                className="block text-[14px] font-medium text-[#E2E8F0] mb-1.5"
              >
                Email address
              </label>
              <TextInput
                id="access-request-email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                required
                className="bg-[#0F172A] border-[#334155] text-[#F8FAFC] placeholder:text-[#94A3B8]"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <select
              aria-label="How many websites or apps you run"
              value={productCountHint}
              onChange={(e) => setProductCountHint(e.target.value)}
              className="h-11 rounded-[10px] border border-[#334155] bg-[#0F172A] px-3 text-[14px] text-[#E2E8F0]"
            >
              <option value="1 product">Running 1 website or app</option>
              <option value="2-5 products">Running 2 to 5 websites or apps</option>
              <option value="6+ products">Running 6 or more websites or apps</option>
            </select>
            <Button type="submit" loading={submitting} size="md">
              Request private access
            </Button>
          </div>

          {errorMessage ? (
            <p role="alert" className="text-[14px] text-[#FDA4AF] m-0">
              {errorMessage}
            </p>
          ) : null}

          <p className="text-[14px] leading-[1.5] text-[#CBD5E1] m-0">
            We only use your email to let you know when your invite is ready. We never sell or share
            it.
          </p>
        </form>
      )}
    </div>
  );
}
