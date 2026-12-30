import crypto from "node:crypto";
import type { AuthenticatedSessionContext } from "@avenor/auth";
import { dbQuery } from "@avenor/database";
import type { WorkspaceRole, WorkspaceSummary } from "@avenor/types";
import {
  computeDigestReportingWindow,
  type DigestCadence,
  runDigestScheduleIdempotently,
} from "@/lib/alerts/digests";
import { evaluateAndDispatchWorkspaceAlerts } from "@/lib/alerts/service";
import { executeWorkspaceRetentionCleanup } from "@/lib/exports/service";
import { executeUptimeProbeAndRecord } from "@/lib/reliability/uptime";

export interface CronTickSummary {
  executedAtIso: string;
  workspacesScanned: number;
  uptimeProbesRun: number;
  alertEvaluationsRun: number;
  digestsDispatched: number;
  retentionCleanupsRun: number;
  errors: Array<{ stage: string; scopeId: string; message: string }>;
}

/**
 * Constant-time bearer token verification for `GET/POST /api/cron/run`.
 * Returns false whenever `CRON_SECRET` is unset, empty, or does not match exactly.
 */
export function verifyCronAuthorization(
  authHeader: string | null | undefined,
  rawEnv: Record<string, string | undefined> = process.env,
): boolean {
  const secret = (rawEnv.CRON_SECRET ?? "").trim();
  if (!secret || !authHeader) {
    return false;
  }
  const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  const provided = match?.[1]?.trim() ?? "";
  if (!provided) {
    return false;
  }
  const a = crypto.createHash("sha256").update(provided).digest();
  const b = crypto.createHash("sha256").update(secret).digest();
  return crypto.timingSafeEqual(a, b);
}

async function buildSystemWorkspaceSession(
  workspaceId: string,
): Promise<AuthenticatedSessionContext | null> {
  const res = await dbQuery<{
    workspace_id: string;
    organization_id: string;
    organization_name: string;
    workspace_name: string;
    workspace_slug: string;
    default_timezone: string;
    default_currency: string;
    user_id: string;
    email: string;
    name: string;
    role: WorkspaceRole;
  }>(
    `SELECT
       w.id AS workspace_id,
       w.organization_id,
       o.name AS organization_name,
       w.name AS workspace_name,
       w.slug AS workspace_slug,
       w.default_timezone,
       w.default_currency,
       u.id AS user_id,
       u.email,
       u.name,
       wm.role
     FROM workspaces w
     INNER JOIN organizations o ON o.id = w.organization_id
     INNER JOIN workspace_memberships wm ON wm.workspace_id = w.id
     INNER JOIN users u ON u.id = wm.user_id
     WHERE w.id = $1 AND wm.role IN ('OWNER', 'ADMIN')
     ORDER BY CASE wm.role WHEN 'OWNER' THEN 0 ELSE 1 END, wm.created_at ASC
     LIMIT 1`,
    [workspaceId],
  );
  const row = res.rows[0];
  if (!row) {
    return null;
  }

  const workspace: WorkspaceSummary = {
    id: row.workspace_id,
    organizationId: row.organization_id,
    organizationName: row.organization_name,
    name: row.workspace_name,
    slug: row.workspace_slug,
    defaultTimezone: row.default_timezone,
    defaultCurrency: row.default_currency,
    role: row.role,
    projectCount: 0,
    memberCount: 1,
  };

  return {
    sessionId: `sys_cron_${row.workspace_id}`,
    user: {
      id: row.user_id,
      email: row.email,
      name: row.name,
      emailVerified: true,
      activeWorkspaceId: row.workspace_id,
      onboardingCompletedAt: null,
    },
    activeOrganizationId: row.organization_id,
    activeWorkspace: workspace,
    workspaces: [workspace],
    expiresAt: new Date(Date.now() + 60_000).toISOString(),
  };
}

/**
 * Bounded, idempotent scheduled maintenance tick run from Vercel Cron (`/api/cron/run`)
 * or Cloudflare Workers `scheduled()`. Each stage & workspace is isolated so one failure
 * never aborts remaining maintenance work.
 */
export async function runScheduledMaintenanceTick(options?: {
  now?: Date;
  limitWorkspaces?: number;
  limitProbes?: number;
}): Promise<CronTickSummary> {
  const now = options?.now ?? new Date();
  const limitWorkspaces = Math.max(1, Math.min(200, options?.limitWorkspaces ?? 50));
  const limitProbes = Math.max(1, Math.min(100, options?.limitProbes ?? 30));

  const summary: CronTickSummary = {
    executedAtIso: now.toISOString(),
    workspacesScanned: 0,
    uptimeProbesRun: 0,
    alertEvaluationsRun: 0,
    digestsDispatched: 0,
    retentionCleanupsRun: 0,
    errors: [],
  };

  const sessionCache = new Map<string, AuthenticatedSessionContext | null>();
  const getSession = async (workspaceId: string) => {
    if (sessionCache.has(workspaceId)) {
      return sessionCache.get(workspaceId) ?? null;
    }
    const built = await buildSystemWorkspaceSession(workspaceId);
    sessionCache.set(workspaceId, built);
    return built;
  };

  // 1. Due uptime probes
  try {
    const dueProbes = await dbQuery<{ id: string; workspace_id: string }>(
      `SELECT id, workspace_id
       FROM uptime_monitors
       WHERE is_enabled = true
         AND status <> 'PAUSED'
         AND (
           last_checked_at IS NULL
           OR last_checked_at <= now() - (interval_seconds * interval '1 second')
         )
       ORDER BY last_checked_at ASC NULLS FIRST
       LIMIT $1`,
      [limitProbes],
    );
    for (const row of dueProbes.rows) {
      try {
        const session = await getSession(row.workspace_id);
        if (!session) {
          continue;
        }
        await executeUptimeProbeAndRecord(session, row.id);
        summary.uptimeProbesRun += 1;
      } catch (err) {
        summary.errors.push({
          stage: "uptime_probe",
          scopeId: row.id,
          message: err instanceof Error ? err.message : "Probe execution failed.",
        });
      }
    }
  } catch (err) {
    summary.errors.push({
      stage: "uptime_probe_query",
      scopeId: "global",
      message: err instanceof Error ? err.message : "Failed to list due uptime probes.",
    });
  }

  // 2. Active workspaces alert evaluations
  try {
    const wsRes = await dbQuery<{ id: string }>(
      `SELECT id FROM workspaces ORDER BY updated_at DESC LIMIT $1`,
      [limitWorkspaces],
    );
    summary.workspacesScanned = wsRes.rows.length;
    for (const ws of wsRes.rows) {
      try {
        const session = await getSession(ws.id);
        if (!session) {
          continue;
        }
        await evaluateAndDispatchWorkspaceAlerts(session, { workspaceId: ws.id });
        summary.alertEvaluationsRun += 1;
      } catch (err) {
        summary.errors.push({
          stage: "alert_evaluation",
          scopeId: ws.id,
          message: err instanceof Error ? err.message : "Alert evaluation failed.",
        });
      }
    }
  } catch (err) {
    summary.errors.push({
      stage: "workspace_scan",
      scopeId: "global",
      message: err instanceof Error ? err.message : "Failed to scan active workspaces.",
    });
  }

  // 3. Due digest schedules (strictly idempotent per windowKey)
  try {
    const digestsRes = await dbQuery<{
      id: string;
      workspace_id: string;
      cadence: DigestCadence;
      timezone: string;
      last_run_window_key: string | null;
    }>(
      `SELECT id, workspace_id, cadence, timezone, last_run_window_key
       FROM digest_schedules
       WHERE is_enabled = true
       LIMIT $1`,
      [limitWorkspaces],
    );
    for (const dg of digestsRes.rows) {
      try {
        const win = computeDigestReportingWindow(dg.cadence, dg.timezone, now);
        if (win.windowKey === dg.last_run_window_key) {
          continue;
        }
        const session = await getSession(dg.workspace_id);
        if (!session) {
          continue;
        }
        const res = await runDigestScheduleIdempotently(session, dg.id, { now });
        if (!res.deduplicated) {
          summary.digestsDispatched += 1;
        }
      } catch (err) {
        summary.errors.push({
          stage: "digest_dispatch",
          scopeId: dg.id,
          message: err instanceof Error ? err.message : "Digest run failed.",
        });
      }
    }
  } catch (err) {
    summary.errors.push({
      stage: "digest_query",
      scopeId: "global",
      message: err instanceof Error ? err.message : "Failed to query digest schedules.",
    });
  }

  // 4. Retention cleanup for workspaces with configured policies
  try {
    const retRes = await dbQuery<{ workspace_id: string }>(
      `SELECT workspace_id FROM workspace_retention_policies LIMIT $1`,
      [limitWorkspaces],
    );
    for (const row of retRes.rows) {
      try {
        const session = await getSession(row.workspace_id);
        if (!session) {
          continue;
        }
        await executeWorkspaceRetentionCleanup(session, row.workspace_id);
        summary.retentionCleanupsRun += 1;
      } catch (err) {
        summary.errors.push({
          stage: "retention_cleanup",
          scopeId: row.workspace_id,
          message: err instanceof Error ? err.message : "Retention cleanup failed.",
        });
      }
    }
  } catch (err) {
    summary.errors.push({
      stage: "retention_query",
      scopeId: "global",
      message: err instanceof Error ? err.message : "Failed to query retention policies.",
    });
  }

  return summary;
}
