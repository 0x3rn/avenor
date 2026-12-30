import "dotenv/config";
import {
  authenticateUser,
  completePasswordReset,
  createPasswordResetRequest,
  registerUserWithDefaultOwnership,
  resolveSessionByToken,
} from "@avenor/auth";
import { closeAllDatabasePools, resetTestDatabaseRecords, runMigrations } from "@avenor/database";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { runScheduledMaintenanceTick } from "@/lib/cron/runner";

describe("PostgreSQL Integration: Password reset lifecycle & scheduled maintenance tick", () => {
  beforeAll(async () => {
    await runMigrations();
    await resetTestDatabaseRecords();
  });

  afterAll(async () => {
    await resetTestDatabaseRecords();
    await closeAllDatabasePools();
  });

  it("completes password reset atomically, revokes all prior sessions, prevents token replay, and allows sign-in with the new password", async () => {
    const email = "reset-user@avenor.test";
    const originalPassword = "OldPassword!2026";
    const nextPassword = "NewPassword!2026";

    const registered = await registerUserWithDefaultOwnership({
      email,
      name: "Reset Tester",
      password: originalPassword,
      organizationName: "Reset Org",
      workspaceName: "Reset WS",
    });

    const activeBefore = await resolveSessionByToken(registered.rawSessionToken);
    expect(activeBefore).not.toBeNull();

    // Unknown email returns null resetToken without revealing account existence
    const unknownReq = await createPasswordResetRequest("nobody@avenor.test");
    expect(unknownReq.requested).toBe(true);
    expect(unknownReq.resetToken).toBeNull();

    const validReq = await createPasswordResetRequest(email);
    expect(validReq.requested).toBe(true);
    expect(validReq.resetToken).toMatch(/^rst_/);
    const resetToken = validReq.resetToken ?? "";

    // Invalid token rejected
    await expect(
      completePasswordReset({ email, token: "rst_wrongtoken123", newPassword: nextPassword }),
    ).rejects.toThrow(/invalid or has expired/i);

    // Valid token completes reset and revokes prior session
    const completed = await completePasswordReset({
      email,
      token: resetToken,
      newPassword: nextPassword,
    });
    expect(completed.reset).toBe(true);

    const activeAfter = await resolveSessionByToken(registered.rawSessionToken);
    expect(activeAfter).toBeNull();

    // Replay rejected
    await expect(
      completePasswordReset({
        email,
        token: resetToken,
        newPassword: "AnotherPassword!2026",
      }),
    ).rejects.toThrow(/invalid or has expired/i);

    // Old password rejected, new password succeeds
    await expect(authenticateUser({ email, password: originalPassword })).rejects.toThrow();
    const signedIn = await authenticateUser({ email, password: nextPassword });
    expect(signedIn.context.user.email).toBe(email);
  });

  it("executes runScheduledMaintenanceTick cleanly across test workspaces", async () => {
    const summary = await runScheduledMaintenanceTick({ limitWorkspaces: 10, limitProbes: 5 });
    expect(summary.workspacesScanned).toBeGreaterThanOrEqual(1);
    expect(summary.alertEvaluationsRun).toBeGreaterThanOrEqual(1);
    expect(summary.errors).toEqual([]);
  });
});
