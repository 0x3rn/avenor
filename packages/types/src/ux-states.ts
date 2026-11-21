/**
 * Master Product Design Brief Section 13:
 * Standardized 21 UX States for Avenor.
 * Empty or unconnected states must NEVER be rendered as numeric 0.
 */
export const AVENOR_UX_STATES = [
  "loading_initial",
  "loading_refresh",
  "empty_first_use",
  "empty_filtered",
  "unconnected",
  "connected_syncing",
  "connected_healthy",
  "stale_cached",
  "partial_coverage",
  "permission_insufficient",
  "unsupported_plan",
  "rate_limited",
  "provider_error",
  "archived_resource",
  "no_change",
  "insufficient_history",
  "anomaly_detected",
  "budget_warning",
  "confirm_destructive_avenor_action",
  "access_denied_role",
  "plan_limit_reached",
] as const;

export type AvenorUxState = (typeof AVENOR_UX_STATES)[number];

export type SemanticTone = "neutral" | "indigo" | "signal" | "success" | "warning" | "critical";

export interface UxStateDescriptor {
  state: AvenorUxState;
  label: string;
  explanation: string;
  tone: SemanticTone;
  allowsNumericMetric: boolean;
}

export const UX_STATE_DESCRIPTORS: Record<AvenorUxState, UxStateDescriptor> = {
  loading_initial: {
    state: "loading_initial",
    label: "Loading",
    explanation: "Loading your product data and latest connection status.",
    tone: "neutral",
    allowsNumericMetric: false,
  },
  loading_refresh: {
    state: "loading_refresh",
    label: "Refreshing",
    explanation: "Checking for newer numbers while showing your last saved results.",
    tone: "signal",
    allowsNumericMetric: true,
  },
  empty_first_use: {
    state: "empty_first_use",
    label: "Not set up yet",
    explanation: "Add your first website or app and connect a read-only tool to see numbers here.",
    tone: "neutral",
    allowsNumericMetric: false,
  },
  empty_filtered: {
    state: "empty_filtered",
    label: "No matching results",
    explanation: "Nothing matches your current filters. Try clearing a filter or changing dates.",
    tone: "neutral",
    allowsNumericMetric: false,
  },
  unconnected: {
    state: "unconnected",
    label: "Not connected",
    explanation: "Connect a read-only account to this product to start showing data here.",
    tone: "neutral",
    allowsNumericMetric: false,
  },
  connected_syncing: {
    state: "connected_syncing",
    label: "Syncing",
    explanation: "Your connection is active and the first sync is running now.",
    tone: "signal",
    allowsNumericMetric: false,
  },
  connected_healthy: {
    state: "connected_healthy",
    label: "Healthy",
    explanation: "Connected and updating on schedule.",
    tone: "success",
    allowsNumericMetric: true,
  },
  stale_cached: {
    state: "stale_cached",
    label: "Needs refresh",
    explanation: "Showing your last saved numbers while we wait for the next sync to finish.",
    tone: "warning",
    allowsNumericMetric: true,
  },
  partial_coverage: {
    state: "partial_coverage",
    label: "Partially connected",
    explanation: "Some products or tools are not connected yet, so only connected data is shown.",
    tone: "warning",
    allowsNumericMetric: true,
  },
  permission_insufficient: {
    state: "permission_insufficient",
    label: "Permission needed",
    explanation: "This connected account does not have read-only viewer access to this data yet.",
    tone: "warning",
    allowsNumericMetric: false,
  },
  unsupported_plan: {
    state: "unsupported_plan",
    label: "Not included in provider plan",
    explanation: "Your current plan with this external provider does not include this metric.",
    tone: "neutral",
    allowsNumericMetric: false,
  },
  rate_limited: {
    state: "rate_limited",
    label: "Paused briefly",
    explanation:
      "This provider reached its request limit. Avenor will try again automatically after the wait period.",
    tone: "warning",
    allowsNumericMetric: true,
  },
  provider_error: {
    state: "provider_error",
    label: "Provider unavailable",
    explanation: "We could not reach this external service right now. We will keep trying.",
    tone: "critical",
    allowsNumericMetric: false,
  },
  archived_resource: {
    state: "archived_resource",
    label: "Archived",
    explanation:
      "This product is archived, so Avenor keeps its past history without running new syncs.",
    tone: "neutral",
    allowsNumericMetric: true,
  },
  no_change: {
    state: "no_change",
    label: "Steady",
    explanation: "No notable change compared with the previous period.",
    tone: "neutral",
    allowsNumericMetric: true,
  },
  insufficient_history: {
    state: "insufficient_history",
    label: "More history needed",
    explanation: "We need a few more days of synced data before showing a fair comparison.",
    tone: "neutral",
    allowsNumericMetric: true,
  },
  anomaly_detected: {
    state: "anomaly_detected",
    label: "Unusual change",
    explanation: "This number moved noticeably away from its recent normal range.",
    tone: "warning",
    allowsNumericMetric: true,
  },
  budget_warning: {
    state: "budget_warning",
    label: "Spend alert",
    explanation: "Your cloud spend is getting close to the alert limit you set in Avenor.",
    tone: "warning",
    allowsNumericMetric: true,
  },
  confirm_destructive_avenor_action: {
    state: "confirm_destructive_avenor_action",
    label: "Please confirm",
    explanation:
      "This removes data stored in Avenor only. It will never change your connected external accounts.",
    tone: "critical",
    allowsNumericMetric: false,
  },
  access_denied_role: {
    state: "access_denied_role",
    label: "View-only access",
    explanation: "Your workspace role lets you view this page, but not change its settings.",
    tone: "warning",
    allowsNumericMetric: false,
  },
  plan_limit_reached: {
    state: "plan_limit_reached",
    label: "Plan limit reached",
    explanation: "You have reached your current plan's limit for this item.",
    tone: "warning",
    allowsNumericMetric: false,
  },
};

/**
 * Enforces the Signal Atlas rule: Empty or unconnected is never rendered as numeric 0.
 * A numeric 0 is only permitted when the state explicitly allows numeric metrics
 * AND a genuine numeric measurement was recorded.
 */
export function canRenderNumericValue(
  state: AvenorUxState,
  value: number | null | undefined,
): value is number {
  const descriptor = UX_STATE_DESCRIPTORS[state];
  if (!descriptor?.allowsNumericMetric) {
    return false;
  }
  return typeof value === "number" && Number.isFinite(value);
}
