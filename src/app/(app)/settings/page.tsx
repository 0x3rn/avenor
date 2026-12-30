import { roleHasPermission } from "@avenor/types";
import * as React from "react";

import { WorkspaceSettingsView } from "@/components/settings/workspace-settings-view";
import { listWorkspaceInvitations, type WorkspaceInvitationRecord } from "@/lib/team/memberships";
import { requireAuthenticatedAppContext } from "@/lib/workspace-context";

async function SettingsPageContent() {
  const { session, governance } = await requireAuthenticatedAppContext();
  const canManageMembers = roleHasPermission(governance.workspace.role, "workspace:manage_members");
  let initialInvitations: WorkspaceInvitationRecord[] = [];
  if (canManageMembers) {
    try {
      initialInvitations = await listWorkspaceInvitations(session, governance.workspace.id);
    } catch {
      initialInvitations = [];
    }
  }

  return (
    <WorkspaceSettingsView
      governance={governance}
      currentUserId={session.user.id}
      canUpdateWorkspace={roleHasPermission(governance.workspace.role, "workspace:update")}
      canManageMembers={canManageMembers}
      initialInvitations={initialInvitations}
    />
  );
}

export default function SettingsPage() {
  return (
    <React.Suspense fallback={<div className="min-h-[480px]" />}>
      <SettingsPageContent />
    </React.Suspense>
  );
}
