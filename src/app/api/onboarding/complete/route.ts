import { completeUserOnboarding } from "@avenor/auth";
import { toAppError } from "@avenor/types";
import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth-server";
import { sharedReportCache } from "@/lib/reports/cache";

export async function POST() {
  try {
    const session = await getServerSession();
    const workspaceId = session?.activeWorkspace.id ?? "";
    const result = await completeUserOnboarding(session, workspaceId);
    if (session?.activeOrganizationId && workspaceId) {
      sharedReportCache.invalidateWorkspace(session.activeOrganizationId, workspaceId);
    }
    return NextResponse.json({ ok: true, ...result }, { status: 200 });
  } catch (err) {
    const appErr = toAppError(err);
    return NextResponse.json(appErr.toPublicJson(), { status: appErr.statusCode });
  }
}
