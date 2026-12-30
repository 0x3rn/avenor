"use client";

import type { WorkspaceGovernanceDetails, WorkspaceMemberRecord } from "@avenor/auth";
import type { AuditLogEntry, WorkspaceRole } from "@avenor/types";
import {
  Badge,
  Button,
  Card,
  DataTable,
  FormField,
  PageHeader,
  SectionHeader,
  Select,
  TextInput,
} from "@avenor/ui";
import { Check, Copy, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import * as React from "react";
import type { WorkspaceInvitationRecord } from "@/lib/team/memberships";
import { useTimezoneOptions } from "@/lib/timezones";

export interface WorkspaceSettingsViewProps {
  governance: WorkspaceGovernanceDetails;
  currentUserId: string;
  canUpdateWorkspace: boolean;
  canManageMembers: boolean;
  initialInvitations: WorkspaceInvitationRecord[];
}

export function WorkspaceSettingsView({
  governance,
  currentUserId,
  canUpdateWorkspace,
  canManageMembers,
  initialInvitations,
}: WorkspaceSettingsViewProps) {
  const router = useRouter();

  const [workspaceName, setWorkspaceName] = React.useState(governance.workspace.name);
  const [workspaceSlug, setWorkspaceSlug] = React.useState(governance.workspace.slug);
  const [organizationName, setOrganizationName] = React.useState(governance.organization.name);
  const [defaultTimezone, setDefaultTimezone] = React.useState(
    governance.workspace.defaultTimezone,
  );
  const timezoneOptions = useTimezoneOptions(defaultTimezone);
  const [defaultCurrency, setDefaultCurrency] = React.useState(
    governance.workspace.defaultCurrency,
  );

  const [saving, setSaving] = React.useState(false);
  const [savedFeedback, setSavedFeedback] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const [members, setMembers] = React.useState<WorkspaceMemberRecord[]>(governance.members);
  const [invitations, setInvitations] =
    React.useState<WorkspaceInvitationRecord[]>(initialInvitations);
  const [inviteEmail, setInviteEmail] = React.useState("");
  const [inviteRole, setInviteRole] = React.useState<WorkspaceRole>("VIEWER");
  const [inviting, setInviting] = React.useState(false);
  const [inviteError, setInviteError] = React.useState<string | null>(null);
  const [inviteSuccessLink, setInviteSuccessLink] = React.useState<string | null>(null);
  const [copiedInviteLink, setCopiedInviteLink] = React.useState(false);
  const [memberBusyId, setMemberBusyId] = React.useState<string | null>(null);
  const [memberNotice, setMemberNotice] = React.useState<string | null>(null);

  React.useEffect(() => {
    setWorkspaceName(governance.workspace.name);
    setWorkspaceSlug(governance.workspace.slug);
    setOrganizationName(governance.organization.name);
    setDefaultTimezone(governance.workspace.defaultTimezone);
    setDefaultCurrency(governance.workspace.defaultCurrency);
    setMembers(governance.members);
  }, [governance]);

  React.useEffect(() => {
    setInvitations(initialInvitations);
  }, [initialInvitations]);

  async function handleInviteMember(event: React.FormEvent) {
    event.preventDefault();
    setInviteError(null);
    setInviteSuccessLink(null);
    if (!inviteEmail.trim().includes("@")) {
      setInviteError("Enter a valid teammate email address.");
      return;
    }
    setInviting(true);
    try {
      const response = await fetch("/api/team/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workspaceId: governance.workspace.id,
          email: inviteEmail.trim(),
          role: inviteRole,
        }),
      });
      const payload = (await response.json()) as {
        invitation?: WorkspaceInvitationRecord;
        rawInviteToken?: string;
        error?: { message?: string };
      };
      if (!response.ok || !payload.invitation) {
        setInviteError(payload.error?.message ?? "Unable to create invitation.");
        return;
      }
      const createdInvitation = payload.invitation;
      setInvitations((prev) => [createdInvitation, ...prev]);
      setInviteEmail("");
      if (payload.rawInviteToken) {
        setInviteSuccessLink(
          `${window.location.origin}/invitations/accept?token=${encodeURIComponent(payload.rawInviteToken)}`,
        );
      }
      setCopiedInviteLink(false);
      router.refresh();
    } catch {
      setInviteError("Network error while sending invitation.");
    } finally {
      setInviting(false);
    }
  }

  async function handleRevokeInvitation(invitationId: string) {
    setMemberBusyId(invitationId);
    setInviteError(null);
    try {
      const response = await fetch(
        `/api/team/invitations?invitationId=${encodeURIComponent(invitationId)}`,
        { method: "DELETE" },
      );
      if (!response.ok) {
        const payload = (await response.json()) as { error?: { message?: string } };
        setInviteError(payload.error?.message ?? "Could not revoke invitation.");
        return;
      }
      setInvitations((prev) =>
        prev.map((inv) => (inv.id === invitationId ? { ...inv, status: "REVOKED" } : inv)),
      );
      router.refresh();
    } finally {
      setMemberBusyId(null);
    }
  }

  async function handleMemberRoleChange(targetUserId: string, newRole: WorkspaceRole) {
    setMemberBusyId(targetUserId);
    setMemberNotice(null);
    setInviteError(null);
    try {
      const response = await fetch("/api/team/members", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workspaceId: governance.workspace.id,
          targetUserId,
          newRole,
        }),
      });
      const payload = (await response.json()) as { error?: { message?: string } };
      if (!response.ok) {
        setInviteError(payload.error?.message ?? "Unable to update member role.");
        return;
      }
      setMembers((prev) =>
        prev.map((m) => (m.userId === targetUserId ? { ...m, role: newRole } : m)),
      );
      setMemberNotice(`Updated role to ${newRole}.`);
      router.refresh();
    } finally {
      setMemberBusyId(null);
    }
  }

  async function handleRemoveMember(targetUserId: string, name: string) {
    if (!window.confirm(`Remove ${name} from ${governance.workspace.name}?`)) {
      return;
    }
    setMemberBusyId(targetUserId);
    setMemberNotice(null);
    setInviteError(null);
    try {
      const response = await fetch(
        `/api/team/members?workspaceId=${encodeURIComponent(governance.workspace.id)}&userId=${encodeURIComponent(targetUserId)}`,
        { method: "DELETE" },
      );
      const payload = (await response.json()) as { error?: { message?: string } };
      if (!response.ok) {
        setInviteError(payload.error?.message ?? "Unable to remove member.");
        return;
      }
      setMembers((prev) => prev.filter((m) => m.userId !== targetUserId));
      setMemberNotice(`Removed ${name} from workspace.`);
      router.refresh();
    } finally {
      setMemberBusyId(null);
    }
  }

  async function handleCopyInviteLink() {
    if (!inviteSuccessLink) {
      return;
    }
    try {
      await navigator.clipboard.writeText(inviteSuccessLink);
      setCopiedInviteLink(true);
    } catch {
      setCopiedInviteLink(false);
    }
  }

  async function handleSaveSettings(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage(null);
    setSavedFeedback(null);

    if (workspaceName.trim().length < 2) {
      setErrorMessage("Workspace name must be at least 2 characters.");
      return;
    }

    setSaving(true);
    try {
      const response = await fetch("/api/workspaces", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workspaceId: governance.workspace.id,
          name: workspaceName.trim(),
          slug: workspaceSlug.trim(),
          organizationName: organizationName.trim(),
          defaultTimezone,
          defaultCurrency,
        }),
      });
      const payload = (await response.json()) as {
        error?: { message?: string };
      };
      if (!response.ok) {
        setErrorMessage(payload.error?.message ?? "Unable to update workspace settings.");
        return;
      }

      setSavedFeedback("Workspace & organization settings saved.");
      router.refresh();
    } catch {
      setErrorMessage("Network error while saving workspace settings.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-8" data-testid="workspace-settings-page">
      <PageHeader
        breadcrumbs={[
          { label: governance.organization.name },
          { label: governance.workspace.name, href: "/dashboard" },
          { label: "Settings" },
        ]}
        title="Workspace & Governance Settings"
        description="Manage tenant identity, reporting timezone, currency normalization, role-based workspace access, and immutable audit logs."
        badges={<Badge tone="indigo">Role: {governance.workspace.role}</Badge>}
      />

      {/* Workspace & Organization Configuration Card */}
      <Card className="p-5 sm:p-6 space-y-5">
        <SectionHeader
          title="Workspace & Organization Identity"
          description="Changes here update Avenor's local tenant records and write an immutable audit log entry."
        />

        <form
          onSubmit={handleSaveSettings}
          className="space-y-4"
          data-testid="workspace-settings-form"
        >
          {errorMessage ? (
            <div
              role="alert"
              className="rounded-[10px] border border-[#BF4256]/30 bg-[#FDECEF] px-3.5 py-2.5 text-[13px] font-medium text-[#BF4256]"
            >
              {errorMessage}
            </div>
          ) : null}
          {savedFeedback ? (
            <div
              data-testid="settings-saved-feedback"
              className="rounded-[10px] border border-[#147D63]/30 bg-[#E7F6EF] px-3.5 py-2.5 text-[13px] font-medium text-[#147D63]"
            >
              {savedFeedback}
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <FormField id="settings-org-name" label="Organization name" required>
              <TextInput
                id="settings-org-name"
                data-testid="settings-organization-name-input"
                value={organizationName}
                disabled={!canUpdateWorkspace}
                onChange={(e) => setOrganizationName(e.target.value)}
                required
              />
            </FormField>

            <FormField id="settings-workspace-name" label="Workspace name" required>
              <TextInput
                id="settings-workspace-name"
                data-testid="settings-workspace-name-input"
                value={workspaceName}
                disabled={!canUpdateWorkspace}
                onChange={(e) => setWorkspaceName(e.target.value)}
                required
              />
            </FormField>

            <FormField id="settings-workspace-slug" label="Workspace slug" required>
              <TextInput
                id="settings-workspace-slug"
                data-testid="settings-workspace-slug-input"
                value={workspaceSlug}
                disabled={!canUpdateWorkspace}
                onChange={(e) => setWorkspaceSlug(e.target.value)}
                required
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              id="settings-timezone"
              label="Default reporting timezone"
              hint="Used for daily/monthly aggregation windows across connected sources."
            >
              <Select
                id="settings-timezone"
                data-testid="settings-timezone-select"
                value={defaultTimezone}
                disabled={!canUpdateWorkspace}
                onChange={(e) => setDefaultTimezone(e.target.value)}
              >
                {timezoneOptions.map((tz) => (
                  <option key={tz.value} value={tz.value}>
                    {tz.label}
                  </option>
                ))}
              </Select>
            </FormField>

            <FormField
              id="settings-currency"
              label="Default reporting currency"
              hint="Used for normalized cloud cost and budget views."
            >
              <Select
                id="settings-currency"
                data-testid="settings-currency-select"
                value={defaultCurrency}
                disabled={!canUpdateWorkspace}
                onChange={(e) => setDefaultCurrency(e.target.value)}
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="CAD">CAD ($)</option>
                <option value="AUD">AUD ($)</option>
                <option value="JPY">JPY (¥)</option>
              </Select>
            </FormField>
          </div>

          {canUpdateWorkspace ? (
            <div className="flex items-center justify-end pt-2">
              <Button
                type="submit"
                variant="primary"
                data-testid="settings-save-button"
                disabled={saving}
              >
                {saving ? "Saving settings..." : "Save Workspace Settings"}
              </Button>
            </div>
          ) : null}
        </form>
      </Card>

      {/* Workspace Member Roster & Invitations */}
      <div className="space-y-4">
        <SectionHeader
          title="Workspace Members & Team Roles"
          description="Every request verifies workspace membership and role permissions (Owner, Admin, Analyst, and Viewer) on the server."
        />

        {inviteError ? (
          <div
            role="alert"
            className="rounded-[10px] border border-[#BF4256]/30 bg-[#FDECEF] px-3.5 py-2.5 text-[13px] font-medium text-[#BF4256]"
          >
            {inviteError}
          </div>
        ) : null}
        {memberNotice ? (
          <div className="rounded-[10px] border border-[#147D63]/30 bg-[#E7F6EF] px-3.5 py-2.5 text-[13px] font-medium text-[#147D63]">
            {memberNotice}
          </div>
        ) : null}

        {canManageMembers ? (
          <Card className="p-5 sm:p-6 space-y-4">
            <h3 className="text-[15px] font-semibold text-[#17243A] m-0">Invite a teammate</h3>
            <form
              onSubmit={handleInviteMember}
              className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_180px_auto] sm:items-end"
              data-testid="invite-member-form"
            >
              <FormField id="invite-email-input" label="Teammate email" required>
                <TextInput
                  id="invite-email-input"
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="teammate@company.com"
                  required
                />
              </FormField>
              <FormField id="invite-role-select" label="Role">
                <Select
                  id="invite-role-select"
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as WorkspaceRole)}
                >
                  <option value="ADMIN">Admin</option>
                  <option value="ANALYST">Analyst</option>
                  <option value="VIEWER">Viewer</option>
                </Select>
              </FormField>
              <Button
                type="submit"
                variant="primary"
                loading={inviting}
                leftIcon={<UserPlus className="h-4 w-4" aria-hidden="true" />}
              >
                Send invite
              </Button>
            </form>

            {inviteSuccessLink ? (
              <div className="rounded-[10px] border border-[#CED3FF] bg-[#EEF0FF] p-3.5 flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold text-[#17243A] m-0">
                    Invitation created (copy link to share directly if email delivery is not set up)
                  </p>
                  <p className="font-mono text-[12px] text-[#30415D] break-all mt-1 mb-0">
                    {inviteSuccessLink}
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={() => void handleCopyInviteLink()}
                  leftIcon={
                    copiedInviteLink ? (
                      <Check className="h-3.5 w-3.5 text-[#147D63]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )
                  }
                >
                  {copiedInviteLink ? "Copied" : "Copy link"}
                </Button>
              </div>
            ) : null}
          </Card>
        ) : null}

        <DataTable<WorkspaceMemberRecord>
          caption="Authorized workspace members"
          rows={members}
          getRowKey={(member) => member.userId}
          columns={[
            {
              key: "name",
              header: "Member",
              render: (member) => (
                <span className="font-semibold text-[#17243A]">
                  {member.name}
                  {member.userId === currentUserId ? (
                    <span className="ml-1.5 text-[12px] font-normal text-[#64748B]">(You)</span>
                  ) : null}
                </span>
              ),
            },
            {
              key: "email",
              header: "Email",
              render: (member) => <span className="text-[#30415D]">{member.email}</span>,
            },
            {
              key: "role",
              header: "Role",
              render: (member) =>
                canManageMembers && member.userId !== currentUserId && member.role !== "OWNER" ? (
                  <Select
                    aria-label={`Role for ${member.email}`}
                    value={member.role}
                    disabled={memberBusyId === member.userId}
                    onChange={(e) =>
                      void handleMemberRoleChange(member.userId, e.target.value as WorkspaceRole)
                    }
                    className="h-8 w-32 text-[12.5px]"
                  >
                    <option value="ADMIN">ADMIN</option>
                    <option value="ANALYST">ANALYST</option>
                    <option value="VIEWER">VIEWER</option>
                  </Select>
                ) : (
                  <Badge tone="indigo">{member.role}</Badge>
                ),
            },
            {
              key: "joined",
              header: "Joined (UTC)",
              numeric: true,
              render: (member) =>
                new Date(member.joinedAt).toISOString().slice(0, 16).replace("T", " "),
            },
            {
              key: "actions",
              header: "Actions",
              render: (member) =>
                canManageMembers && member.userId !== currentUserId && member.role !== "OWNER" ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={memberBusyId === member.userId}
                    onClick={() => void handleRemoveMember(member.userId, member.name)}
                  >
                    Remove
                  </Button>
                ) : (
                  <span className="text-[12px] text-[#94A3B8]">—</span>
                ),
            },
          ]}
        />

        {canManageMembers && invitations.length > 0 ? (
          <DataTable<WorkspaceInvitationRecord>
            caption="Pending and recent workspace invitations"
            rows={invitations}
            getRowKey={(inv) => inv.id}
            columns={[
              {
                key: "email",
                header: "Invited email",
                render: (inv) => (
                  <span className="font-medium text-[#17243A]">{inv.invitedEmail}</span>
                ),
              },
              {
                key: "role",
                header: "Role",
                render: (inv) => <Badge tone="neutral">{inv.role}</Badge>,
              },
              {
                key: "status",
                header: "Status",
                render: (inv) => (
                  <Badge
                    tone={
                      inv.status === "ACCEPTED"
                        ? "success"
                        : inv.status === "PENDING"
                          ? "warning"
                          : "neutral"
                    }
                  >
                    {inv.status}
                  </Badge>
                ),
              },
              {
                key: "expires",
                header: "Expires (UTC)",
                numeric: true,
                render: (inv) => inv.expiresAtIso.slice(0, 10),
              },
              {
                key: "actions",
                header: "Actions",
                render: (inv) =>
                  inv.status === "PENDING" ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      loading={memberBusyId === inv.id}
                      onClick={() => void handleRevokeInvitation(inv.id)}
                    >
                      Revoke
                    </Button>
                  ) : (
                    <span className="text-[12px] text-[#94A3B8]">—</span>
                  ),
              },
            ]}
          />
        ) : null}
      </div>

      {/* Immutable Audit Ledger */}
      <div className="space-y-3">
        <SectionHeader
          title="Immutable Workspace Audit Ledger"
          description="Transactional audit events for workspace, logical product, environment, and session mutations (sensitive tokens automatically redacted)."
        />

        <DataTable<AuditLogEntry>
          caption="Recent workspace audit events"
          rows={governance.auditLogs}
          getRowKey={(log) => log.id}
          columns={[
            {
              key: "action",
              header: "Action",
              render: (log) => (
                <span className="font-mono text-[12px] font-semibold text-[#17243A]">
                  {log.action}
                </span>
              ),
            },
            {
              key: "entityType",
              header: "Entity Type",
              render: (log) => <Badge tone="neutral">{log.entityType}</Badge>,
            },
            {
              key: "summary",
              header: "Summary",
              render: (log) => <span className="text-[#30415D]">{log.summary}</span>,
            },
            {
              key: "createdAt",
              header: "Timestamp (UTC)",
              numeric: true,
              render: (log) => new Date(log.createdAt).toISOString().slice(0, 19).replace("T", " "),
            },
          ]}
        />
      </div>
    </div>
  );
}
