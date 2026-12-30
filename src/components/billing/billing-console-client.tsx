"use client";

import { Badge, Button, Card, ErrorState, WarningBanner } from "@avenor/ui";
import { Check, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import * as React from "react";
import type { WorkspaceEntitlementSnapshot } from "@/lib/billing/lemon-squeezy";
import type { AvenorBillingInterval } from "@/lib/billing/plan-catalog";

export interface BillingConsoleClientProps {
  workspaceId: string;
  initialEntitlements: WorkspaceEntitlementSnapshot;
  canManageBilling: boolean;
}

const PLAN_OFFERS = [
  {
    code: "PRO" as const,
    name: "Pro",
    monthlyPrice: "$19",
    annualPrice: "$190",
    description: "For independent founders and small product teams running multiple sites.",
    features: [
      "Up to 5 logical products",
      "20 connected source mappings",
      "Up to 5 team members",
      "Automatic syncs & alerts",
    ],
  },
  {
    code: "TEAM" as const,
    name: "Team",
    monthlyPrice: "$49",
    annualPrice: "$490",
    description: "For growing teams that need higher quotas, shared governance, and exports.",
    features: [
      "Up to 20 logical products",
      "100 connected source mappings",
      "Up to 25 team members",
      "Priority alerts, digests & exports",
    ],
  },
];

export function BillingConsoleClient({
  workspaceId,
  initialEntitlements,
  canManageBilling,
}: BillingConsoleClientProps) {
  const router = useRouter();
  const [entitlements, setEntitlements] = React.useState(initialEntitlements);
  const [interval, setInterval] = React.useState<AvenorBillingInterval>("MONTHLY");
  const [busyAction, setBusyAction] = React.useState<string | null>(null);
  const [feedback, setFeedback] = React.useState<string | null>(null);
  const [checkoutUrl, setCheckoutUrl] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const canStartTrial =
    canManageBilling &&
    entitlements.effectivePlanCode === "FREE" &&
    entitlements.trialEndsAtIso === null;

  async function handleStartTrial() {
    setBusyAction("trial");
    setErrorMessage(null);
    setFeedback(null);
    try {
      const res = await fetch("/api/billing/subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "start_trial", workspaceId }),
      });
      const payload = (await res.json()) as {
        entitlements?: WorkspaceEntitlementSnapshot;
        error?: { message?: string };
      };
      if (!res.ok) {
        setErrorMessage(payload.error?.message ?? "Unable to activate Pro trial.");
        return;
      }
      if (payload.entitlements) {
        setEntitlements(payload.entitlements);
      }
      setFeedback("Your 14-day card-free Pro trial is now active.");
      router.refresh();
    } catch {
      setErrorMessage("Network error while activating trial.");
    } finally {
      setBusyAction(null);
    }
  }

  async function handleCheckout(planCode: "PRO" | "TEAM") {
    setBusyAction(planCode);
    setErrorMessage(null);
    setFeedback(null);
    setCheckoutUrl(null);
    try {
      const res = await fetch("/api/billing/subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "checkout", workspaceId, planCode, interval }),
      });
      const payload = (await res.json()) as {
        checkoutUrl?: string;
        error?: { message?: string };
      };
      if (!res.ok) {
        setErrorMessage(
          payload.error?.message ??
            "Checkout could not be started. Verify Lemon Squeezy credentials in your environment.",
        );
        return;
      }
      if (payload.checkoutUrl) {
        setCheckoutUrl(payload.checkoutUrl);
        setFeedback(`Checkout ready for ${planCode} (${interval.toLowerCase()}).`);
      }
    } catch {
      setErrorMessage("Network error while starting checkout.");
    } finally {
      setBusyAction(null);
    }
  }

  return (
    <div className="space-y-5" data-testid="billing-console">
      {feedback ? (
        <WarningBanner tone="signal" title="Billing update" description={feedback} />
      ) : null}
      {errorMessage ? <ErrorState title="Billing action failed" message={errorMessage} /> : null}

      {checkoutUrl ? (
        <Card className="p-4 flex flex-wrap items-center justify-between gap-3 bg-[#EEF0FF] border-[#CED3FF]">
          <p className="text-[13.5px] font-medium text-[#17243A] m-0">
            Your Lemon Squeezy checkout session is ready.
          </p>
          <a
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center rounded-[10px] bg-[#5157D9] px-4 text-[13px] font-medium text-white no-underline hover:bg-[#4047BD]"
          >
            Continue to checkout
          </a>
        </Card>
      ) : null}

      {canStartTrial ? (
        <Card className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 border-[#CED3FF] bg-[#F7F8FF]">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#5157D9]" aria-hidden="true" />
              <h2 className="text-[16px] font-semibold text-[#17243A] m-0">
                Try Pro free for 14 days
              </h2>
            </div>
            <p className="text-[13.5px] text-[#475569] m-0">
              No card required. Your workspace reverts to Free automatically when the trial ends.
            </p>
          </div>
          <Button
            type="button"
            variant="primary"
            loading={busyAction === "trial"}
            onClick={() => void handleStartTrial()}
            data-testid="start-pro-trial-button"
          >
            Start 14-day Pro trial
          </Button>
        </Card>
      ) : null}

      {entitlements.trialEndsAtIso && entitlements.status === "on_trial" ? (
        <WarningBanner
          tone="signal"
          title="Pro trial active"
          description={`Your card-free trial runs until ${entitlements.trialEndsAtIso.slice(0, 10)}.`}
        />
      ) : null}

      <Card className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[16px] font-semibold text-[#17243A] m-0">Upgrade or change plan</h2>
            <p className="text-[13.5px] text-[#475569] m-0">
              Choose monthly or annual billing handled securely through Lemon Squeezy.
            </p>
          </div>
          <fieldset
            aria-label="Billing interval"
            className="inline-flex rounded-[10px] border border-[#DFE6F0] bg-[#F7F9FC] p-1 m-0"
          >
            {(["MONTHLY", "ANNUAL"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setInterval(option)}
                className={`rounded-[8px] px-3 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                  interval === option
                    ? "bg-[#FFFFFF] text-[#17243A] shadow-[0_1px_2px_rgba(23,36,58,0.06)]"
                    : "text-[#475569] hover:text-[#17243A]"
                }`}
              >
                {option === "MONTHLY" ? "Monthly" : "Annual (2 months free)"}
              </button>
            ))}
          </fieldset>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PLAN_OFFERS.map((plan) => {
            const isCurrent =
              entitlements.effectivePlanCode === plan.code &&
              entitlements.providerName === "LEMON_SQUEEZY";
            return (
              <div
                key={plan.code}
                className="rounded-[14px] border border-[#DFE6F0] bg-[#FFFFFF] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[16px] font-semibold text-[#17243A] m-0">{plan.name}</h3>
                    {isCurrent ? <Badge tone="success">Current plan</Badge> : null}
                  </div>
                  <p className="text-[28px] font-semibold tracking-tight text-[#17243A] tabular-nums m-0">
                    {interval === "MONTHLY" ? plan.monthlyPrice : plan.annualPrice}
                    <span className="text-[13px] font-normal text-[#64748B]">
                      {interval === "MONTHLY" ? " / month" : " / year"}
                    </span>
                  </p>
                  <p className="text-[13.5px] text-[#475569] m-0">{plan.description}</p>
                  <ul className="space-y-1.5 pl-0 list-none m-0">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-[13px] text-[#30415D]">
                        <Check className="h-4 w-4 text-[#147D63] shrink-0" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  type="button"
                  variant={plan.code === "PRO" ? "primary" : "secondary"}
                  disabled={!canManageBilling || isCurrent}
                  loading={busyAction === plan.code}
                  onClick={() => void handleCheckout(plan.code)}
                  className="w-full"
                  data-testid={`checkout-${plan.code.toLowerCase()}-button`}
                >
                  {!canManageBilling
                    ? "Owner or Admin required"
                    : isCurrent
                      ? "Active subscription"
                      : `Choose ${plan.name} (${interval === "MONTHLY" ? "Monthly" : "Annual"})`}
                </Button>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
