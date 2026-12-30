import { toAppError } from "@avenor/types";
import { NextResponse } from "next/server";
import { sendTeamInvitationEmail } from "@/lib/alerts/email-transport";
import { getServerSession } from "@/lib/auth-server";
import {
  acceptWorkspaceInvitation,
  createWorkspaceInvitation,
  listWorkspaceInvitations,
  revokeWorkspaceInvitation,
} from "@/lib/team/memberships";

export async function GET(request: Request) {
  try {
    const session = await getServerSession();
    const url = new URL(request.url);
    const invitations = await listWorkspaceInvitations(
      session,
      url.searchParams.get("workspaceId") ?? undefined,
    );
    return NextResponse.json({ invitations }, { status: 200 });
  } catch (error) {
    const appError = toAppError(error);
    return NextResponse.json(appError.toPublicJson(), { status: appError.statusCode });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession();
    const body = (await request.json()) as Record<string, unknown>;
    if (body.action === "accept" && typeof body.token === "string") {
      const accepted = await acceptWorkspaceInvitation(session, body.token);
      return NextResponse.json(accepted, { status: 200 });
    }
    const created = await createWorkspaceInvitation(
      session,
      body as Parameters<typeof createWorkspaceInvitation>[1],
    );
    if (session) {
      try {
        const wsName =
          session.workspaces.find((w) => w.id === created.invitation.workspaceId)?.name ??
          session.activeWorkspace.name;
        await sendTeamInvitationEmail({
          toEmail: created.invitation.invitedEmail,
          workspaceName: wsName,
          role: created.invitation.role,
          inviteToken: created.rawInviteToken,
          invitedByName: session.user.name,
        });
      } catch (mailError) {
        console.warn("[team] invitation email dispatch failed", {
          invitationId: created.invitation.id,
          error: mailError instanceof Error ? mailError.message : String(mailError),
        });
      }
    }
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    const appError = toAppError(error);
    return NextResponse.json(appError.toPublicJson(), { status: appError.statusCode });
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await getServerSession();
    const url = new URL(request.url);
    const invitationId = url.searchParams.get("invitationId") ?? "";
    const result = await revokeWorkspaceInvitation(session, invitationId);
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    const appError = toAppError(error);
    return NextResponse.json(appError.toPublicJson(), { status: appError.statusCode });
  }
}
