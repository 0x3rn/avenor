import {
  authenticateUser,
  completePasswordReset,
  createPasswordResetRequest,
  registerUserWithDefaultOwnership,
  resolveSessionByToken,
  revokeSessionByToken,
  SESSION_COOKIE_NAME,
  switchSessionActiveWorkspace,
  verifyEmailToken,
} from "@avenor/auth";
import { AppError, ERROR_CODES, toAppError } from "@avenor/types";
import { cookies } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";
import { sendPasswordResetEmail, sendVerificationEmail } from "@/lib/alerts/email-transport";
import { attachSessionCookie, clearSessionCookie } from "@/lib/auth-server";
import { assertPrivateSignupAllowed } from "@/lib/onboarding/private-access";

export async function GET(_request: NextRequest, context: { params: Promise<{ all: string[] }> }) {
  try {
    const { all } = await context.params;
    const action = all.join("/");

    if (action === "session") {
      const cookieStore = await cookies();
      const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
      const session = await resolveSessionByToken(rawToken);
      if (!session) {
        return NextResponse.json({ authenticated: false, session: null }, { status: 401 });
      }
      return NextResponse.json({ authenticated: true, session }, { status: 200 });
    }

    return NextResponse.json(
      { error: { code: ERROR_CODES.NOT_FOUND, message: `Unknown auth route: ${action}` } },
      { status: 404 },
    );
  } catch (err) {
    const appErr = toAppError(err);
    return NextResponse.json(appErr.toPublicJson(), { status: appErr.statusCode });
  }
}

export async function POST(request: NextRequest, context: { params: Promise<{ all: string[] }> }) {
  try {
    const { all } = await context.params;
    const action = all.join("/");
    const ipAddress = request.headers.get("x-forwarded-for") ?? null;
    const userAgent = request.headers.get("user-agent") ?? null;

    if (action === "signup") {
      const body = await request.json();
      await assertPrivateSignupAllowed(String(body?.email ?? ""));
      const result = await registerUserWithDefaultOwnership(body, { ipAddress, userAgent });
      try {
        const mailResult = await sendVerificationEmail({
          toEmail: result.context.user.email,
          name: result.context.user.name,
          verificationToken: result.verificationToken,
        });
        if (mailResult.status === "FAILED") {
          console.warn("[auth] verification email dispatch failed", {
            userId: result.context.user.id,
            error: mailResult.errorSummary,
          });
        }
      } catch (mailError) {
        console.warn("[auth] verification email threw unexpected error", {
          userId: result.context.user.id,
          error: mailError instanceof Error ? mailError.message : String(mailError),
        });
      }
      const responseBody: Record<string, unknown> = {
        authenticated: true,
        session: result.context,
      };
      if (process.env.NODE_ENV !== "production") {
        responseBody.verificationToken = result.verificationToken;
      }
      const response = NextResponse.json(responseBody, { status: 201 });
      attachSessionCookie(response, result.rawSessionToken);
      return response;
    }

    if (action === "signin") {
      const body = await request.json();
      const result = await authenticateUser(body, { ipAddress, userAgent });
      const response = NextResponse.json(
        {
          authenticated: true,
          session: result.context,
        },
        { status: 200 },
      );
      attachSessionCookie(response, result.rawSessionToken);
      return response;
    }

    if (action === "signout") {
      const cookieStore = await cookies();
      const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
      await revokeSessionByToken(rawToken);
      const response = NextResponse.json({ authenticated: false }, { status: 200 });
      clearSessionCookie(response);
      return response;
    }

    if (action === "switch-workspace") {
      const cookieStore = await cookies();
      const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
      const session = await resolveSessionByToken(rawToken);
      if (!session) {
        throw new AppError({
          code: ERROR_CODES.UNAUTHENTICATED,
          message: "Authentication required to switch workspaces.",
        });
      }
      const body = (await request.json()) as { workspaceId?: string };
      if (!body.workspaceId) {
        throw new AppError({
          code: ERROR_CODES.VALIDATION_ERROR,
          message: "workspaceId is required.",
        });
      }
      const activeWorkspace = await switchSessionActiveWorkspace(session, body.workspaceId);
      return NextResponse.json({ ok: true, activeWorkspace }, { status: 200 });
    }

    if (action === "verify-email") {
      const body = (await request.json()) as { email?: string; token?: string };
      if (!body.email || !body.token) {
        throw new AppError({
          code: ERROR_CODES.VALIDATION_ERROR,
          message: "Email and verification token are required.",
        });
      }
      const verified = await verifyEmailToken(body.email, body.token);
      if (!verified) {
        throw new AppError({
          code: ERROR_CODES.VALIDATION_ERROR,
          message: "Verification token is invalid or has expired.",
        });
      }
      return NextResponse.json({ ok: true, verified: true }, { status: 200 });
    }

    if (action === "forgot-password") {
      const body = (await request.json()) as { email?: string };
      if (!body.email) {
        throw new AppError({
          code: ERROR_CODES.VALIDATION_ERROR,
          message: "Email address is required.",
        });
      }
      const resetReq = await createPasswordResetRequest(body.email);
      if (resetReq.resetToken) {
        try {
          const mailResult = await sendPasswordResetEmail({
            toEmail: body.email.trim().toLowerCase(),
            resetToken: resetReq.resetToken,
          });
          if (mailResult.status === "FAILED") {
            console.warn("[auth] password reset email dispatch failed", {
              error: mailResult.errorSummary,
            });
          }
        } catch (mailError) {
          console.warn("[auth] password reset email threw unexpected error", {
            error: mailError instanceof Error ? mailError.message : String(mailError),
          });
        }
      }
      return NextResponse.json({ ok: true, requested: true }, { status: 200 });
    }

    if (action === "reset-password") {
      const body = (await request.json()) as {
        email?: string;
        token?: string;
        newPassword?: string;
      };
      if (!body.email || !body.token || !body.newPassword) {
        throw new AppError({
          code: ERROR_CODES.VALIDATION_ERROR,
          message: "Email, reset code, and new password are required.",
        });
      }
      await completePasswordReset({
        email: body.email,
        token: body.token,
        newPassword: body.newPassword,
      });
      const response = NextResponse.json({ ok: true, reset: true }, { status: 200 });
      clearSessionCookie(response);
      return response;
    }

    return NextResponse.json(
      { error: { code: ERROR_CODES.NOT_FOUND, message: `Unknown auth route: ${action}` } },
      { status: 404 },
    );
  } catch (err) {
    const appErr = toAppError(err);
    return NextResponse.json(appErr.toPublicJson(), { status: appErr.statusCode });
  }
}
