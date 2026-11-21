"use client";

import { Button, Card, FormField, Select, TextInput } from "@avenor/ui";
import * as React from "react";
import type { SupportCategory } from "@/lib/support/service";

export function SupportRequestForm() {
  const [contactEmail, setContactEmail] = React.useState("");
  const [category, setCategory] = React.useState<SupportCategory>("GENERAL");
  const [subject, setSubject] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [confirmationId, setConfirmationId] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    setConfirmationId(null);

    if (!contactEmail.includes("@")) {
      setErrorMessage("That email address is missing an @. Check it and try again.");
      return;
    }
    if (subject.trim().length < 4) {
      setErrorMessage("Please enter a short subject (at least 4 characters).");
      return;
    }
    if (description.trim().length < 10) {
      setErrorMessage("Please add a few more details so we can help you (at least 10 characters).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ contactEmail, category, subject, description }),
      });
      const payload = (await res.json()) as {
        ticket?: { id: string };
        error?: { message?: string };
      };
      if (!res.ok || !payload.ticket) {
        setErrorMessage(
          payload.error?.message ??
            "We could not send your message. Please check your details and try again.",
        );
        return;
      }
      setConfirmationId(payload.ticket.id);
      setSubject("");
      setDescription("");
    } catch {
      setErrorMessage(
        "We could not reach Avenor right now. Check your internet connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="p-6 sm:p-7 space-y-5">
      <div className="space-y-1.5">
        <h2 className="text-[20px] font-semibold text-[#17243A] m-0">Send us a message</h2>
        <p className="text-[15px] leading-[1.6] text-[#30415D] m-0">
          Do not include passwords, API keys, or database links. If one is pasted by mistake, Avenor
          removes it automatically before saving your message.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            id="support-email"
            label="Your email"
            hint="We will reply to this address."
            required
          >
            <TextInput
              id="support-email"
              type="email"
              required
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="name@company.com"
            />
          </FormField>
          <FormField id="support-category" label="Topic" hint="Helps us route your question.">
            <Select
              id="support-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as SupportCategory)}
            >
              <option value="GENERAL">General question</option>
              <option value="INTEGRATION">Connecting a tool</option>
              <option value="BILLING">Plans and billing</option>
              <option value="BUG">Bug or missing data</option>
              <option value="SECURITY">Security report</option>
              <option value="FEEDBACK">Product feedback</option>
            </Select>
          </FormField>
        </div>

        <FormField id="support-subject" label="Subject" required>
          <TextInput
            id="support-subject"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Short summary of how we can help"
          />
        </FormField>

        <FormField id="support-description" label="How can we help?" required>
          <textarea
            id="support-description"
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-[10px] border border-[#C7D2E3] bg-[#FFFFFF] px-3.5 py-2.5 text-[15px] leading-[1.6] text-[#17243A] focus:border-[#5157D9] focus:outline-none"
            placeholder="Tell us what happened and which website or tool you were checking. Leave out any passwords or keys."
          />
        </FormField>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button type="submit" disabled={submitting}>
            {submitting ? "Sending message..." : "Send support request"}
          </Button>
          {confirmationId && (
            <span className="text-[14px] font-medium text-[#147D63]" role="status">
              Message received (reference: {confirmationId}). We will reply to your email.
            </span>
          )}
          {errorMessage && (
            <span className="text-[14px] font-medium text-[#BF4256]" role="alert">
              {errorMessage}
            </span>
          )}
        </div>
      </form>
    </Card>
  );
}
