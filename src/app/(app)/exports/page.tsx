import { roleHasPermission } from "@avenor/types";
import { Badge, PageHeader, WarningBanner } from "@avenor/ui";
import * as React from "react";
import { ExportsConsoleClient } from "@/components/exports/exports-console-client";
import {
  createSignedExportDownloadToken,
  getWorkspaceRetentionPolicy,
  listWorkspaceExportJobs,
} from "@/lib/exports/service";
import { requireAuthenticatedAppContext } from "@/lib/workspace-context";

async function WorkspaceExportsPageContent() {
  const { session, governance, projects } = await requireAuthenticatedAppContext();
  const [jobs, policy] = await Promise.all([
    listWorkspaceExportJobs(session, governance.workspace.id),
    getWorkspaceRetentionPolicy(session, governance.workspace.id),
  ]);

  const jobsWithUrls = jobs.map((job) => ({
    ...job,
    downloadUrl:
      job.status === "READY"
        ? `/api/exports?downloadId=${encodeURIComponent(job.id)}&token=${encodeURIComponent(
            createSignedExportDownloadToken({
              exportId: job.id,
              workspaceId: job.workspaceId,
              expiresAtIso: job.expiresAtIso,
            }),
          )}`
        : null,
  }));

  return (
    <div className="space-y-6" data-testid="workspace-exports-page">
      <PageHeader
        breadcrumbs={[
          { label: governance.organization.name },
          { label: governance.workspace.name, href: "/dashboard" },
          { label: "Data Exports & Retention" },
        ]}
        title="Historical Data Exports & Retention Controls"
        description="Generate audit-friendly CSV/JSON exports with provenance headers, SHA-256 checksums, expiring signed download tokens, and configurable workspace retention limits."
        badges={<Badge tone="indigo">{jobs.length} Export Jobs</Badge>}
      />

      <WarningBanner
        tone="signal"
        title="Active Deletion vs Backup Retention Disclosure"
        description={policy.backupLimitationNote}
      />

      <ExportsConsoleClient
        workspaceId={governance.workspace.id}
        projects={projects
          .filter((p) => p.status === "ACTIVE")
          .map((p) => ({ id: p.id, name: p.name, slug: p.slug }))}
        initialJobs={jobsWithUrls}
        initialPolicy={policy}
        canManageRetention={roleHasPermission(governance.workspace.role, "workspace:update")}
      />
    </div>
  );
}

export default function WorkspaceExportsPage() {
  return (
    <React.Suspense fallback={<div className="min-h-[480px]" />}>
      <WorkspaceExportsPageContent />
    </React.Suspense>
  );
}
