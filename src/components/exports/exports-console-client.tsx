"use client";

import {
  Badge,
  Button,
  Card,
  ErrorState,
  FormField,
  Select,
  TextInput,
  WarningBanner,
} from "@avenor/ui";
import { Archive, Download, ShieldCheck, Trash2 } from "lucide-react";
import * as React from "react";
import type { DataExportJobSummary, WorkspaceRetentionPolicyRecord } from "@/lib/exports/service";

export interface ExportJobWithUrl extends DataExportJobSummary {
  downloadUrl: string | null;
}

export interface ExportsConsoleClientProps {
  workspaceId: string;
  projects: Array<{ id: string; name: string; slug: string }>;
  initialJobs: ExportJobWithUrl[];
  initialPolicy: WorkspaceRetentionPolicyRecord;
  canManageRetention: boolean;
}

function defaultDateRange(): { start: string; end: string } {
  const end = new Date();
  const start = new Date(end.getTime() - 30 * 86_400_000);
  return {
    start: start.toISOString().slice(0, 10),
    end: end.toISOString().slice(0, 10),
  };
}

export function ExportsConsoleClient({
  workspaceId,
  projects,
  initialJobs,
  initialPolicy,
  canManageRetention,
}: ExportsConsoleClientProps) {
  const defaults = React.useMemo(() => defaultDateRange(), []);
  const [jobs, setJobs] = React.useState<ExportJobWithUrl[]>(initialJobs);
  const [policy, setPolicy] = React.useState<WorkspaceRetentionPolicyRecord>(initialPolicy);

  const [exportType, setExportType] = React.useState<
    "HISTORICAL_METRICS_CSV" | "HISTORICAL_METRICS_JSON"
  >("HISTORICAL_METRICS_CSV");
  const [selectedProjectIds, setSelectedProjectIds] = React.useState<string[]>(() =>
    projects.map((p) => p.id),
  );
  const [dateStart, setDateStart] = React.useState(defaults.start);
  const [dateEnd, setDateEnd] = React.useState(defaults.end);
  const [creatingExport, setCreatingExport] = React.useState(false);

  const [metricDays, setMetricDays] = React.useState(String(initialPolicy.metricRetentionDays));
  const [eventDays, setEventDays] = React.useState(String(initialPolicy.eventRetentionDays));
  const [expiryHours, setExpiryHours] = React.useState(String(initialPolicy.exportExpiryHours));
  const [savingPolicy, setSavingPolicy] = React.useState(false);
  const [runningCleanup, setRunningCleanup] = React.useState(false);

  const [feedback, setFeedback] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  function toggleProject(projectId: string) {
    setSelectedProjectIds((prev) =>
      prev.includes(projectId) ? prev.filter((id) => id !== projectId) : [...prev, projectId],
    );
  }

  async function handleGenerateExport(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage(null);
    setFeedback(null);
    if (selectedProjectIds.length === 0) {
      setErrorMessage("Select at least one project to export.");
      return;
    }
    setCreatingExport(true);
    try {
      const res = await fetch("/api/exports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workspaceId,
          exportType,
          projectIds: selectedProjectIds,
          dateStart,
          dateEnd,
        }),
      });
      const payload = (await res.json()) as {
        job?: DataExportJobSummary;
        downloadToken?: string;
        error?: { message?: string };
      };
      if (!res.ok || !payload.job) {
        setErrorMessage(payload.error?.message ?? "Unable to generate export.");
        return;
      }
      const createdJob = payload.job;
      const downloadUrl = payload.downloadToken
        ? `/api/exports?downloadId=${encodeURIComponent(createdJob.id)}&token=${encodeURIComponent(payload.downloadToken)}`
        : null;
      setJobs((prev) => [{ ...createdJob, downloadUrl }, ...prev]);
      setFeedback(`Export ready (${createdJob.rowCount} rows). Use the download button below.`);
    } catch {
      setErrorMessage("Network error while creating export.");
    } finally {
      setCreatingExport(false);
    }
  }

  async function handleSavePolicy(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage(null);
    setFeedback(null);
    setSavingPolicy(true);
    try {
      const res = await fetch("/api/exports", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workspaceId,
          metricRetentionDays: Number(metricDays),
          eventRetentionDays: Number(eventDays),
          exportExpiryHours: Number(expiryHours),
        }),
      });
      const payload = (await res.json()) as {
        retentionPolicy?: WorkspaceRetentionPolicyRecord;
        error?: { message?: string };
      };
      if (!res.ok || !payload.retentionPolicy) {
        setErrorMessage(payload.error?.message ?? "Could not update retention policy.");
        return;
      }
      setPolicy(payload.retentionPolicy);
      setMetricDays(String(payload.retentionPolicy.metricRetentionDays));
      setEventDays(String(payload.retentionPolicy.eventRetentionDays));
      setExpiryHours(String(payload.retentionPolicy.exportExpiryHours));
      setFeedback("Retention policy saved.");
    } catch {
      setErrorMessage("Network error while saving retention policy.");
    } finally {
      setSavingPolicy(false);
    }
  }

  async function handleRunCleanup() {
    setErrorMessage(null);
    setFeedback(null);
    setRunningCleanup(true);
    try {
      const res = await fetch("/api/exports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "run_retention_cleanup", workspaceId }),
      });
      const payload = (await res.json()) as {
        expiredExportsPurged?: number;
        oldEventsPurged?: number;
        error?: { message?: string };
      };
      if (!res.ok) {
        setErrorMessage(payload.error?.message ?? "Retention cleanup failed.");
        return;
      }
      setFeedback(
        `Cleanup complete: ${payload.expiredExportsPurged ?? 0} expired export(s) cleared, ${payload.oldEventsPurged ?? 0} old event(s) removed.`,
      );
    } catch {
      setErrorMessage("Network error while running cleanup.");
    } finally {
      setRunningCleanup(false);
    }
  }

  return (
    <div className="space-y-6" data-testid="exports-console">
      {feedback ? (
        <WarningBanner tone="signal" title="Exports & Retention" description={feedback} />
      ) : null}
      {errorMessage ? <ErrorState title="Export action failed" message={errorMessage} /> : null}

      {/* Create Historical Export */}
      <Card className="p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Download className="h-4 w-4 text-[#5157D9]" aria-hidden="true" />
          <h2 className="text-[16px] font-semibold text-[#17243A] m-0">
            Generate Historical Export
          </h2>
        </div>

        {projects.length === 0 ? (
          <p className="text-[13.5px] text-[#475569] m-0">
            Create at least one project before generating a historical metrics export.
          </p>
        ) : (
          <form
            onSubmit={handleGenerateExport}
            className="space-y-4"
            data-testid="create-export-form"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <FormField id="export-format" label="Format">
                <Select
                  id="export-format"
                  value={exportType}
                  onChange={(e) =>
                    setExportType(
                      e.target.value as "HISTORICAL_METRICS_CSV" | "HISTORICAL_METRICS_JSON",
                    )
                  }
                >
                  <option value="HISTORICAL_METRICS_CSV">CSV (with provenance header)</option>
                  <option value="HISTORICAL_METRICS_JSON">JSON (structured bundle)</option>
                </Select>
              </FormField>
              <FormField id="export-start-date" label="Start date">
                <TextInput
                  id="export-start-date"
                  type="date"
                  value={dateStart}
                  onChange={(e) => setDateStart(e.target.value)}
                  required
                />
              </FormField>
              <FormField id="export-end-date" label="End date">
                <TextInput
                  id="export-end-date"
                  type="date"
                  value={dateEnd}
                  onChange={(e) => setDateEnd(e.target.value)}
                  required
                />
              </FormField>
            </div>

            <div className="space-y-2">
              <p className="text-[13px] font-medium text-[#17243A] m-0">Included projects</p>
              <div className="flex flex-wrap gap-3">
                {projects.map((p) => (
                  <label
                    key={p.id}
                    className="inline-flex items-center gap-1.5 text-[13px] text-[#30415D] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedProjectIds.includes(p.id)}
                      onChange={() => toggleProject(p.id)}
                    />
                    <span>{p.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <Button type="submit" variant="primary" loading={creatingExport}>
              Generate export
            </Button>
          </form>
        )}
      </Card>

      {/* Active Retention Policy */}
      <Card className="p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#5157D9]" aria-hidden="true" />
          <h2 className="text-[16px] font-semibold text-[#17243A] m-0">
            Active Workspace Retention Policy
          </h2>
        </div>

        <form onSubmit={handleSavePolicy} className="space-y-4" data-testid="retention-policy-form">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <FormField
              id="metric-retention-days"
              label="Historical metrics (days)"
              hint="Allowed: 30 to 1,095 days"
            >
              <TextInput
                id="metric-retention-days"
                type="number"
                min={30}
                max={1095}
                value={metricDays}
                disabled={!canManageRetention}
                onChange={(e) => setMetricDays(e.target.value)}
              />
            </FormField>
            <FormField
              id="event-retention-days"
              label="Operational events (days)"
              hint="Allowed: 14 to 730 days"
            >
              <TextInput
                id="event-retention-days"
                type="number"
                min={14}
                max={730}
                value={eventDays}
                disabled={!canManageRetention}
                onChange={(e) => setEventDays(e.target.value)}
              />
            </FormField>
            <FormField
              id="export-expiry-hours"
              label="Export link expiry (hours)"
              hint="Allowed: 1 to 168 hours"
            >
              <TextInput
                id="export-expiry-hours"
                type="number"
                min={1}
                max={168}
                value={expiryHours}
                disabled={!canManageRetention}
                onChange={(e) => setExpiryHours(e.target.value)}
              />
            </FormField>
          </div>

          {canManageRetention ? (
            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit" variant="primary" loading={savingPolicy}>
                Save retention policy
              </Button>
              <Button
                type="button"
                variant="outline"
                loading={runningCleanup}
                onClick={() => void handleRunCleanup()}
                leftIcon={<Trash2 className="h-4 w-4" aria-hidden="true" />}
              >
                Run retention cleanup now
              </Button>
            </div>
          ) : (
            <p className="text-[12.5px] text-[#64748B] m-0">
              Current policy: {policy.metricRetentionDays}d metrics, {policy.eventRetentionDays}d
              events, {policy.exportExpiryHours}h link expiry.
            </p>
          )}
        </form>
      </Card>

      {/* Export Artifacts */}
      <Card className="p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Archive className="h-4 w-4 text-[#5157D9]" aria-hidden="true" />
          <h2 className="text-[16px] font-semibold text-[#17243A] m-0">
            Recent Export Artifacts ({jobs.length})
          </h2>
        </div>
        {jobs.length === 0 ? (
          <p className="text-[13.5px] text-[#64748B] m-0">
            No historical export jobs requested yet. Use the form above to generate a CSV or JSON
            export.
          </p>
        ) : (
          <div className="space-y-2">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="rounded-[10px] border border-[#DFE6F0] bg-[#FFFFFF] px-4 py-3 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={job.status === "READY" ? "success" : "neutral"}>
                      {job.status}
                    </Badge>
                    <span className="font-medium text-[13.5px] text-[#17243A]">
                      {job.exportType}
                    </span>
                    <span className="font-mono text-[12px] text-[#64748B]">
                      {job.rowCount} rows
                    </span>
                  </div>
                  <p className="font-mono text-[11.5px] text-[#64748B] m-0">
                    SHA-256: {job.checksumSha256.slice(0, 16)}… • Expires{" "}
                    {job.expiresAtIso.slice(0, 16).replace("T", " ")} UTC
                  </p>
                </div>
                {job.status === "READY" && job.downloadUrl ? (
                  <a
                    href={job.downloadUrl}
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[10px] border border-[#C7D2E3] bg-[#FFFFFF] px-3.5 text-[13px] font-medium text-[#17243A] no-underline hover:bg-[#F0F4FA]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
