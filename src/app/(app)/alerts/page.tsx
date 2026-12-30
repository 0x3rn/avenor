import { roleHasPermission } from "@avenor/types";
import * as React from "react";
import { AlertsInboxView } from "@/components/alerts/alerts-inbox-view";
import { listDigestSchedules } from "@/lib/alerts/digests";
import { listWorkspaceAlertsAndNotifications } from "@/lib/alerts/service";
import { requireAuthenticatedAppContext } from "@/lib/workspace-context";

async function AlertsPageContent() {
  const { session, governance, projects } = await requireAuthenticatedAppContext();
  const [data, digests] = await Promise.all([
    listWorkspaceAlertsAndNotifications(session, governance.workspace.id),
    listDigestSchedules(session, governance.workspace.id).catch(() => []),
  ]);

  return (
    <AlertsInboxView
      workspaceId={governance.workspace.id}
      workspaceName={governance.workspace.name}
      organizationName={governance.organization.name}
      workspaceTimezone={governance.workspace.defaultTimezone || "UTC"}
      projects={projects
        .filter((p) => p.status === "ACTIVE")
        .map((p) => ({ id: p.id, name: p.name }))}
      canManageAlerts={roleHasPermission(governance.workspace.role, "project:update")}
      canManageChannels={roleHasPermission(governance.workspace.role, "workspace:update")}
      initialRules={data.rules}
      initialIncidents={data.incidents}
      initialNotifications={data.notifications}
      initialDeliveries={data.deliveries}
      initialPreferences={data.preferences}
      initialDigests={digests}
    />
  );
}

export default function AlertsPage() {
  return (
    <React.Suspense fallback={<div className="min-h-[480px]" />}>
      <AlertsPageContent />
    </React.Suspense>
  );
}
