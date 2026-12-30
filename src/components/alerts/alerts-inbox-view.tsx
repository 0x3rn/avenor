"use client";

import {
  Badge,
  Button,
  Card,
  EmptyState,
  FormField,
  PageHeader,
  Select,
  TextInput,
  WarningBanner,
} from "@avenor/ui";
import {
  Bell,
  CalendarClock,
  CheckCircle2,
  Mail,
  Play,
  Plus,
  RefreshCw,
  SlidersHorizontal,
  Webhook,
} from "lucide-react";
import * as React from "react";
import { ALERT_CATEGORIES, type AlertCategory } from "@/lib/alerts/constants";
import type {
  DigestCadence,
  DigestScheduleRecord,
  OutboundChannelType,
} from "@/lib/alerts/digests";
import type {
  AlertIncidentRecord,
  AlertRuleRecord,
  InAppNotificationRecord,
  NotificationDeliveryRecord,
  NotificationPreferenceRecord,
  QuietHoursPolicy,
} from "@/lib/alerts/service";
import { useTimezoneOptions } from "@/lib/timezones";

const ALERT_CATEGORY_LABELS: Record<AlertCategory, string> = {
  PROVIDER_CONNECTION_FAILURE: "Connection failures",
  STALE_DATA: "Delayed or stale syncs",
  KPI_THRESHOLD: "Traffic & metric thresholds",
  CLOUD_SPENDING_THRESHOLD: "Cloud spending thresholds",
};

export interface AlertsInboxViewProps {
  workspaceId: string;
  workspaceName: string;
  organizationName: string;
  workspaceTimezone: string;
  projects: Array<{ id: string; name: string }>;
  canManageAlerts: boolean;
  canManageChannels: boolean;
  initialRules: AlertRuleRecord[];
  initialIncidents: AlertIncidentRecord[];
  initialNotifications: InAppNotificationRecord[];
  initialDeliveries: NotificationDeliveryRecord[];
  initialPreferences: NotificationPreferenceRecord;
  initialDigests: DigestScheduleRecord[];
}

export function AlertsInboxView({
  workspaceId,
  workspaceName,
  organizationName,
  workspaceTimezone,
  projects,
  canManageAlerts,
  canManageChannels,
  initialRules,
  initialIncidents,
  initialNotifications,
  initialDeliveries,
  initialPreferences,
  initialDigests,
}: AlertsInboxViewProps) {
  const [rules, setRules] = React.useState(initialRules);
  const [incidents, setIncidents] = React.useState(initialIncidents);
  const [notifications, setNotifications] = React.useState(initialNotifications);
  const [deliveries, setDeliveries] = React.useState(initialDeliveries);
  const [prefs, setPrefs] = React.useState(initialPreferences);
  const [digests, setDigests] = React.useState(initialDigests);
  const [evaluating, setEvaluating] = React.useState(false);
  const [savingPrefs, setSavingPrefs] = React.useState(false);
  const [feedback, setFeedback] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  // Custom Alert Rule form state
  const [ruleName, setRuleName] = React.useState("");
  const [ruleCategory, setRuleCategory] = React.useState<AlertCategory>("KPI_THRESHOLD");
  const [ruleMetricKey, setRuleMetricKey] = React.useState("sessions");
  const [ruleOperator, setRuleOperator] = React.useState<"GT" | "GTE" | "LT" | "LTE">("GT");
  const [ruleThreshold, setRuleThreshold] = React.useState("100");
  const [ruleSeverity, setRuleSeverity] = React.useState<"INFO" | "WARNING" | "CRITICAL">(
    "WARNING",
  );
  const [ruleProjectId, setRuleProjectId] = React.useState("");
  const [creatingRule, setCreatingRule] = React.useState(false);

  // Digest schedule form state
  const [digestName, setDigestName] = React.useState("");
  const [digestCadence, setDigestCadence] = React.useState<DigestCadence>("WEEKLY");
  const [digestTimezone, setDigestTimezone] = React.useState(workspaceTimezone || "UTC");
  const timezoneOptions = useTimezoneOptions(digestTimezone);
  const [creatingDigest, setCreatingDigest] = React.useState(false);
  const [runningDigestId, setRunningDigestId] = React.useState<string | null>(null);

  // Outbound channel form state
  const [channelType, setChannelType] = React.useState<OutboundChannelType>("SLACK");
  const [channelName, setChannelName] = React.useState("");
  const [channelUrl, setChannelUrl] = React.useState("");
  const [creatingChannel, setCreatingChannel] = React.useState(false);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  async function handleRunEvaluation() {
    setEvaluating(true);
    setFeedback(null);
    setErrorMessage(null);
    try {
      const res = await fetch("/api/alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "evaluate" }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error?.message ?? "Alert evaluation failed.");
      }
      setIncidents(data.incidents ?? []);
      setNotifications(data.notifications ?? []);
      setDeliveries(data.deliveries ?? []);
      setFeedback(
        `Evaluation complete: ${data.outcome?.incidentsTriggered ?? 0} new incident(s), ${data.outcome?.incidentsDeduplicated ?? 0} deduplicated.`,
      );
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to run alert evaluation.");
    } finally {
      setEvaluating(false);
    }
  }

  async function handleMarkRead(notificationId: string) {
    try {
      const res = await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notificationId }),
      });
      if (res.ok) {
        setNotifications((prev) =>
          prev.map((item) => (item.id === notificationId ? { ...item, isRead: true } : item)),
        );
      }
    } catch {
      // Non-fatal UI error
    }
  }

  async function handleSavePreferences(event: React.FormEvent) {
    event.preventDefault();
    setSavingPrefs(true);
    setFeedback(null);
    setErrorMessage(null);
    try {
      const res = await fetch("/api/notifications/preferences", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          emailEnabled: prefs.emailEnabled,
          inAppEnabled: prefs.inAppEnabled,
          enabledCategories: [...prefs.enabledCategories],
          quietHoursEnabled: prefs.quietHoursEnabled,
          quietHoursStart: prefs.quietHoursStart,
          quietHoursEnd: prefs.quietHoursEnd,
          quietHoursTimezone: prefs.quietHoursTimezone,
          quietHoursPolicy: prefs.quietHoursPolicy,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error?.message ?? "Could not save notification preferences.");
      }
      setPrefs(data as NotificationPreferenceRecord);
      setFeedback("Notification preferences saved and active for subsequent evaluations.");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to save preferences.");
    } finally {
      setSavingPrefs(false);
    }
  }

  function toggleCategory(category: AlertCategory) {
    setPrefs((prev) => {
      const exists = prev.enabledCategories.includes(category);
      return {
        ...prev,
        enabledCategories: exists
          ? prev.enabledCategories.filter((c) => c !== category)
          : [...prev.enabledCategories, category],
      };
    });
  }

  async function handleCreateRule(event: React.FormEvent) {
    event.preventDefault();
    setFeedback(null);
    setErrorMessage(null);
    if (ruleName.trim().length < 2) {
      setErrorMessage("Enter a rule name (at least 2 characters).");
      return;
    }
    setCreatingRule(true);
    try {
      const res = await fetch("/api/alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workspaceId,
          projectId: ruleProjectId || null,
          name: ruleName.trim(),
          category: ruleCategory,
          metricKey: ruleMetricKey.trim() || null,
          operator: ruleOperator,
          thresholdValue: Number(ruleThreshold),
          severity: ruleSeverity,
        }),
      });
      const data = (await res.json()) as {
        rule?: AlertRuleRecord;
        error?: { message?: string };
      };
      if (!res.ok || !data.rule) {
        throw new Error(data.error?.message ?? "Could not create alert rule.");
      }
      const createdRule = data.rule;
      setRules((prev) => [createdRule, ...prev]);
      setRuleName("");
      setFeedback(`Alert rule "${createdRule.name}" created.`);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to create alert rule.");
    } finally {
      setCreatingRule(false);
    }
  }

  async function handleCreateDigest(event: React.FormEvent) {
    event.preventDefault();
    setFeedback(null);
    setErrorMessage(null);
    if (digestName.trim().length < 2) {
      setErrorMessage("Enter a digest name (at least 2 characters).");
      return;
    }
    setCreatingDigest(true);
    try {
      const res = await fetch("/api/digests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workspaceId,
          name: digestName.trim(),
          cadence: digestCadence,
          timezone: digestTimezone,
          channels: ["IN_APP", "EMAIL"],
        }),
      });
      const data = (await res.json()) as {
        schedule?: DigestScheduleRecord;
        error?: { message?: string };
      };
      if (!res.ok || !data.schedule) {
        throw new Error(data.error?.message ?? "Could not create digest schedule.");
      }
      const createdSchedule = data.schedule;
      setDigests((prev) => [createdSchedule, ...prev]);
      setDigestName("");
      setFeedback(`Digest schedule "${createdSchedule.name}" created.`);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to create digest schedule.");
    } finally {
      setCreatingDigest(false);
    }
  }

  async function handleRunDigest(scheduleId: string) {
    setRunningDigestId(scheduleId);
    setFeedback(null);
    setErrorMessage(null);
    try {
      const res = await fetch("/api/digests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "run", scheduleId }),
      });
      const data = (await res.json()) as {
        deduplicated?: boolean;
        authorizedRecipientCount?: number;
        window?: { windowKey?: string };
        error?: { message?: string };
      };
      if (!res.ok) {
        throw new Error(data.error?.message ?? "Could not run digest.");
      }
      setFeedback(
        data.deduplicated
          ? `Digest already ran for window ${data.window?.windowKey ?? "current"}.`
          : `Digest generated for ${data.authorizedRecipientCount ?? 0} authorized member(s).`,
      );
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to run digest.");
    } finally {
      setRunningDigestId(null);
    }
  }

  async function handleRegisterChannel(event: React.FormEvent) {
    event.preventDefault();
    setFeedback(null);
    setErrorMessage(null);
    if (!channelUrl.trim().startsWith("https://")) {
      setErrorMessage("Channel URLs must use HTTPS.");
      return;
    }
    setCreatingChannel(true);
    try {
      const res = await fetch("/api/digests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "register_channel",
          workspaceId,
          channelType,
          name: channelName.trim(),
          targetUrl: channelUrl.trim(),
        }),
      });
      const data = (await res.json()) as {
        channel?: { name?: string };
        error?: { message?: string };
      };
      if (!res.ok) {
        throw new Error(data.error?.message ?? "Could not register outbound channel.");
      }
      setChannelName("");
      setChannelUrl("");
      setFeedback(`Registered outbound ${channelType} channel "${data.channel?.name ?? ""}".`);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to register channel.");
    } finally {
      setCreatingChannel(false);
    }
  }

  return (
    <div className="space-y-6" data-testid="alerts-inbox-view">
      <PageHeader
        breadcrumbs={[
          { label: organizationName },
          { label: workspaceName, href: "/dashboard" },
          { label: "Alerts & Notifications" },
        ]}
        title="Baseline Alerts & Notification Inbox"
        description="Evidence-based alerts for provider connection failures, stale data freshness, KPI thresholds, and Avenor cloud spending thresholds with deduplication and quiet-hour controls."
        badges={
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={unreadCount > 0 ? "warning" : "success"}>{unreadCount} Unread</Badge>
            <Badge tone="neutral">{rules.length} Custom Rules</Badge>
          </div>
        }
        actions={
          <Button
            onClick={handleRunEvaluation}
            loading={evaluating}
            leftIcon={<RefreshCw className="h-4 w-4" />}
          >
            Evaluate Alerts Now
          </Button>
        }
      />

      {feedback ? (
        <WarningBanner tone="signal" title="Alert Engine Update" description={feedback} />
      ) : null}
      {errorMessage ? (
        <WarningBanner tone="warning" title="Alert Engine Notice" description={errorMessage} />
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* In-App Notification Inbox */}
        <Card
          className="p-5 sm:p-6 lg:col-span-2 space-y-4"
          data-testid="in-app-notifications-card"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-[#5157D9]" aria-hidden="true" />
              <h2 className="text-[16px] font-semibold text-[#17243A]">
                In-App Notification Inbox
              </h2>
            </div>
            <Badge tone="neutral">{notifications.length} Total</Badge>
          </div>

          {notifications.length === 0 ? (
            <EmptyState
              icon={<CheckCircle2 className="h-5 w-5" aria-hidden="true" />}
              title="All Clear"
              description="No active alert notifications in your inbox. In-app alerts are always retained even if an external email transport fails."
            />
          ) : (
            <ul className="divide-y divide-[#DFE6F0]">
              {notifications.map((notif) => (
                <li
                  key={notif.id}
                  data-testid={`notification-item-${notif.id}`}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        tone={
                          notif.severity === "CRITICAL"
                            ? "critical"
                            : notif.severity === "WARNING"
                              ? "warning"
                              : "indigo"
                        }
                      >
                        {notif.severity}
                      </Badge>
                      <span className="font-semibold text-[13.5px] text-[#17243A]">
                        {notif.title}
                      </span>
                      {!notif.isRead ? <Badge tone="signal">Unread</Badge> : null}
                    </div>
                    <p className="text-[13px] text-[#30415D] m-0">{notif.body}</p>
                    <p className="font-mono text-[11.5px] text-[#64748B] m-0">
                      {ALERT_CATEGORY_LABELS[notif.category as AlertCategory] ?? notif.category} •{" "}
                      {notif.createdAtIso.slice(0, 19).replace("T", " ")} UTC
                    </p>
                  </div>
                  {!notif.isRead ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => void handleMarkRead(notif.id)}
                    >
                      Mark read
                    </Button>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Persistent Notification Preferences */}
        <Card className="p-5 sm:p-6 space-y-4" data-testid="notification-preferences-card">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#5157D9]" aria-hidden="true" />
            <h2 className="text-[16px] font-semibold text-[#17243A]">Notification Preferences</h2>
          </div>

          <form onSubmit={handleSavePreferences} className="space-y-4">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[13px] text-[#17243A]">
                <input
                  type="checkbox"
                  checked={prefs.inAppEnabled}
                  onChange={(e) => setPrefs({ ...prefs, inAppEnabled: e.target.checked })}
                />
                <span>In-app inbox notifications</span>
              </label>
              <label className="flex items-center gap-2 text-[13px] text-[#17243A]">
                <input
                  type="checkbox"
                  checked={prefs.emailEnabled}
                  onChange={(e) => setPrefs({ ...prefs, emailEnabled: e.target.checked })}
                />
                <span>Email alert notifications</span>
              </label>
            </div>

            <div className="space-y-2 border-t border-[#DFE6F0] pt-3">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[#64748B]">
                Enabled Categories
              </div>
              {ALERT_CATEGORIES.map((category) => (
                <label
                  key={category}
                  className="flex items-center gap-2 text-[13px] text-[#30415D] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={prefs.enabledCategories.includes(category)}
                    onChange={() => toggleCategory(category)}
                  />
                  <span>{ALERT_CATEGORY_LABELS[category]}</span>
                </label>
              ))}
            </div>

            <div className="space-y-2 border-t border-[#DFE6F0] pt-3">
              <label className="flex items-center gap-2 text-[13px] font-medium text-[#17243A]">
                <input
                  type="checkbox"
                  checked={prefs.quietHoursEnabled}
                  onChange={(e) => setPrefs({ ...prefs, quietHoursEnabled: e.target.checked })}
                />
                <span>Enable quiet hours ({prefs.quietHoursTimezone})</span>
              </label>
              {prefs.quietHoursEnabled ? (
                <div className="space-y-2 pt-1">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      aria-label="Quiet hours start"
                      type="text"
                      value={prefs.quietHoursStart}
                      onChange={(e) => setPrefs({ ...prefs, quietHoursStart: e.target.value })}
                      className="h-9 rounded-[8px] border border-[#C7D2E3] px-2.5 text-[13px]"
                    />
                    <input
                      aria-label="Quiet hours end"
                      type="text"
                      value={prefs.quietHoursEnd}
                      onChange={(e) => setPrefs({ ...prefs, quietHoursEnd: e.target.value })}
                      className="h-9 rounded-[8px] border border-[#C7D2E3] px-2.5 text-[13px]"
                    />
                  </div>
                  <Select
                    aria-label="Quiet hours policy"
                    value={prefs.quietHoursPolicy}
                    onChange={(e) =>
                      setPrefs({ ...prefs, quietHoursPolicy: e.target.value as QuietHoursPolicy })
                    }
                  >
                    <option value="IN_APP_ONLY">Record in-app only during quiet hours</option>
                    <option value="DEFER">Defer email until quiet hours end</option>
                    <option value="DISABLED">Deliver immediately</option>
                  </Select>
                </div>
              ) : null}
            </div>

            <Button type="submit" loading={savingPrefs} className="w-full">
              Save Preferences
            </Button>
          </form>
        </Card>
      </div>

      {/* Custom Alert Rules */}
      <Card className="p-5 sm:p-6 space-y-5" data-testid="custom-alert-rules-card">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Plus className="h-4 w-4 text-[#5157D9]" aria-hidden="true" />
            <h2 className="text-[16px] font-semibold text-[#17243A] m-0">
              Custom Alert Rules ({rules.length})
            </h2>
          </div>
        </div>

        {canManageAlerts ? (
          <form
            onSubmit={handleCreateRule}
            className="rounded-[12px] border border-[#DFE6F0] bg-[#F7F9FC] p-4 space-y-4"
            data-testid="create-alert-rule-form"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <FormField id="rule-name" label="Rule name" required>
                <TextInput
                  id="rule-name"
                  value={ruleName}
                  onChange={(e) => setRuleName(e.target.value)}
                  placeholder="Daily cloud spend spike"
                  required
                />
              </FormField>
              <FormField id="rule-category" label="Category">
                <Select
                  id="rule-category"
                  value={ruleCategory}
                  onChange={(e) => setRuleCategory(e.target.value as AlertCategory)}
                >
                  {ALERT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {ALERT_CATEGORY_LABELS[cat]}
                    </option>
                  ))}
                </Select>
              </FormField>
              <FormField id="rule-project" label="Project (optional)">
                <Select
                  id="rule-project"
                  value={ruleProjectId}
                  onChange={(e) => setRuleProjectId(e.target.value)}
                >
                  <option value="">All workspace projects</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </Select>
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
              <FormField id="rule-metric-key" label="Metric key">
                <TextInput
                  id="rule-metric-key"
                  value={ruleMetricKey}
                  onChange={(e) => setRuleMetricKey(e.target.value)}
                  placeholder="sessions"
                />
              </FormField>
              <FormField id="rule-operator" label="Condition">
                <Select
                  id="rule-operator"
                  value={ruleOperator}
                  onChange={(e) => setRuleOperator(e.target.value as "GT" | "GTE" | "LT" | "LTE")}
                >
                  <option value="GT">Greater than (&gt;)</option>
                  <option value="GTE">At least (&gt;=)</option>
                  <option value="LT">Less than (&lt;)</option>
                  <option value="LTE">At most (&lt;=)</option>
                </Select>
              </FormField>
              <FormField id="rule-threshold" label="Threshold">
                <TextInput
                  id="rule-threshold"
                  type="number"
                  step="any"
                  value={ruleThreshold}
                  onChange={(e) => setRuleThreshold(e.target.value)}
                />
              </FormField>
              <FormField id="rule-severity" label="Severity">
                <Select
                  id="rule-severity"
                  value={ruleSeverity}
                  onChange={(e) =>
                    setRuleSeverity(e.target.value as "INFO" | "WARNING" | "CRITICAL")
                  }
                >
                  <option value="INFO">Info</option>
                  <option value="WARNING">Warning</option>
                  <option value="CRITICAL">Critical</option>
                </Select>
              </FormField>
            </div>

            <Button type="submit" variant="primary" loading={creatingRule}>
              Create alert rule
            </Button>
          </form>
        ) : null}

        {rules.length === 0 ? (
          <p className="text-[13.5px] text-[#64748B] m-0">No custom alert rules configured yet.</p>
        ) : (
          <div className="space-y-2">
            {rules.map((rule) => (
              <div
                key={rule.id}
                className="rounded-[10px] border border-[#DFE6F0] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[13px]"
              >
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      tone={
                        rule.severity === "CRITICAL"
                          ? "critical"
                          : rule.severity === "WARNING"
                            ? "warning"
                            : "indigo"
                      }
                    >
                      {rule.severity}
                    </Badge>
                    <span className="font-semibold text-[#17243A]">{rule.name}</span>
                  </div>
                  <p className="text-[12px] text-[#64748B] m-0">
                    {ALERT_CATEGORY_LABELS[rule.category as AlertCategory] ?? rule.category}
                    {rule.metricKey
                      ? ` • ${rule.metricKey} ${rule.operator} ${rule.thresholdValue ?? ""}`
                      : ""}
                  </p>
                </div>
                <Badge tone={rule.isEnabled ? "success" : "neutral"}>
                  {rule.isEnabled ? "Enabled" : "Paused"}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Scheduled Digests & Outbound Channels */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="p-5 sm:p-6 space-y-4" data-testid="digest-schedules-card">
          <div className="flex items-center gap-2">
            <CalendarClock className="h-4 w-4 text-[#5157D9]" aria-hidden="true" />
            <h2 className="text-[16px] font-semibold text-[#17243A] m-0">
              Scheduled Digests ({digests.length})
            </h2>
          </div>

          {canManageAlerts ? (
            <form onSubmit={handleCreateDigest} className="space-y-3">
              <FormField id="digest-name" label="Digest name" required>
                <TextInput
                  id="digest-name"
                  value={digestName}
                  onChange={(e) => setDigestName(e.target.value)}
                  placeholder="Monday executive summary"
                  required
                />
              </FormField>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FormField id="digest-cadence" label="Cadence">
                  <Select
                    id="digest-cadence"
                    value={digestCadence}
                    onChange={(e) => setDigestCadence(e.target.value as DigestCadence)}
                  >
                    <option value="DAILY">Daily</option>
                    <option value="WEEKLY">Weekly</option>
                    <option value="MONTHLY">Monthly</option>
                  </Select>
                </FormField>
                <FormField id="digest-timezone" label="Timezone">
                  <Select
                    id="digest-timezone"
                    value={digestTimezone}
                    onChange={(e) => setDigestTimezone(e.target.value)}
                  >
                    {timezoneOptions.map((tz) => (
                      <option key={tz.value} value={tz.value}>
                        {tz.label}
                      </option>
                    ))}
                  </Select>
                </FormField>
              </div>
              <Button type="submit" variant="primary" loading={creatingDigest}>
                Add digest schedule
              </Button>
            </form>
          ) : null}

          {digests.length === 0 ? (
            <p className="text-[13.5px] text-[#64748B] m-0">No scheduled digests yet.</p>
          ) : (
            <div className="space-y-2 border-t border-[#DFE6F0] pt-3">
              {digests.map((dg) => (
                <div
                  key={dg.id}
                  className="rounded-[10px] border border-[#DFE6F0] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[13px]"
                >
                  <div>
                    <p className="font-semibold text-[#17243A] m-0">{dg.name}</p>
                    <p className="text-[12px] text-[#64748B] m-0">
                      {dg.cadence} • {dg.timezone}
                      {dg.lastRunWindowKey ? ` • Last: ${dg.lastRunWindowKey}` : ""}
                    </p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    loading={runningDigestId === dg.id}
                    leftIcon={<Play className="h-3.5 w-3.5" aria-hidden="true" />}
                    onClick={() => void handleRunDigest(dg.id)}
                  >
                    Run now
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-5 sm:p-6 space-y-4" data-testid="outbound-channels-card">
          <div className="flex items-center gap-2">
            <Webhook className="h-4 w-4 text-[#5157D9]" aria-hidden="true" />
            <h2 className="text-[16px] font-semibold text-[#17243A] m-0">Register Alert Channel</h2>
          </div>
          <p className="text-[13px] text-[#475569] m-0">
            Connect an HTTPS Slack webhook, Telegram endpoint, or signed webhook receiver for
            outbound alerts.
          </p>

          {canManageChannels ? (
            <form onSubmit={handleRegisterChannel} className="space-y-3">
              <FormField id="channel-type" label="Channel type">
                <Select
                  id="channel-type"
                  value={channelType}
                  onChange={(e) => setChannelType(e.target.value as OutboundChannelType)}
                >
                  <option value="SLACK">Slack webhook</option>
                  <option value="TELEGRAM">Telegram webhook</option>
                  <option value="SIGNED_WEBHOOK">Signed HTTPS webhook</option>
                </Select>
              </FormField>
              <FormField id="channel-name" label="Channel name" required>
                <TextInput
                  id="channel-name"
                  value={channelName}
                  onChange={(e) => setChannelName(e.target.value)}
                  placeholder="Product Alerts Slack"
                  required
                />
              </FormField>
              <FormField id="channel-url" label="HTTPS URL" required>
                <TextInput
                  id="channel-url"
                  type="url"
                  value={channelUrl}
                  onChange={(e) => setChannelUrl(e.target.value)}
                  placeholder="https://hooks.slack.com/services/..."
                  required
                />
              </FormField>
              <Button type="submit" variant="primary" loading={creatingChannel}>
                Register channel
              </Button>
            </form>
          ) : (
            <p className="text-[13px] text-[#64748B] m-0">
              Owner or Admin permission is required to register outbound alert channels.
            </p>
          )}
        </Card>
      </div>

      {/* Delivery History & Transport Transparency */}
      <Card className="p-5 sm:p-6 space-y-3" data-testid="delivery-history-card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-[#5157D9]" aria-hidden="true" />
            <h2 className="text-[16px] font-semibold text-[#17243A]">
              Notification Delivery Ledger ({incidents.length} Active/Recent Incidents)
            </h2>
          </div>
          <Badge tone="neutral">Transport Accepted ≠ Human Receipt</Badge>
        </div>

        {deliveries.length === 0 ? (
          <p className="text-[13px] text-[#64748B]">No outbound email deliveries recorded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead className="border-b border-[#DFE6F0] text-[#64748B]">
                <tr>
                  <th className="py-2 pr-3">Channel</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2 pr-3">Attempts</th>
                  <th className="py-2 pr-3">Provider</th>
                  <th className="py-2">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE6F0]">
                {deliveries.map((d) => (
                  <tr key={d.id}>
                    <td className="py-2 pr-3 font-mono">{d.channel}</td>
                    <td className="py-2 pr-3">
                      <Badge
                        tone={
                          d.status === "ACCEPTED" || d.status === "DELIVERED"
                            ? "success"
                            : d.status === "FAILED"
                              ? "critical"
                              : "neutral"
                        }
                      >
                        {d.status}
                      </Badge>
                    </td>
                    <td className="py-2 pr-3 font-mono">{d.attemptCount}</td>
                    <td className="py-2 pr-3">{d.providerName}</td>
                    <td className="py-2 text-[#64748B]">
                      {d.errorSummary ?? d.providerMessageId ?? "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
