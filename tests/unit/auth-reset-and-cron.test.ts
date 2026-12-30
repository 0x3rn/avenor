import { describe, expect, it, vi } from "vitest";
import {
  sendPasswordResetEmail,
  sendTeamInvitationEmail,
  sendVerificationEmail,
} from "@/lib/alerts/email-transport";
import { verifyCronAuthorization } from "@/lib/cron/runner";
import {
  createDefaultAiNarrativeGenerator,
  type InsightEvidenceItem,
  validateGuardedAiNarrativeOutput,
} from "@/lib/intelligence/insights";

describe("Transactional auth emails (Resend + sandbox fallback)", () => {
  it("accepts in sandbox mode when RESEND_API_KEY is absent", async () => {
    const res = await sendVerificationEmail(
      {
        toEmail: "alice@example.com",
        name: "Alice <script>alert(1)</script>",
        verificationToken: "ver_test_123",
      },
      { rawEnv: { RESEND_API_KEY: "", NEXT_PUBLIC_APP_URL: "https://app.avenor.dev" } },
    );
    expect(res.status).toBe("ACCEPTED");
    expect(res.providerName).toBe("sandbox_email");
  });

  it("posts properly escaped HTML and encoded links to Resend when configured", async () => {
    const fetchSpy = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify({ id: "email_123" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    const resetRes = await sendPasswordResetEmail(
      { toEmail: "alice+dev@example.com", resetToken: "rst_abc123" },
      {
        rawEnv: {
          RESEND_API_KEY: "re_test_key",
          AVENOR_EMAIL_FROM: "Avenor <noreply@avenor.dev>",
          NEXT_PUBLIC_APP_URL: "https://app.avenor.dev",
        },
        fetchFn: fetchSpy,
      },
    );
    expect(resetRes.status).toBe("ACCEPTED");
    expect(resetRes.providerName).toBe("resend");
    expect(resetRes.providerMessageId).toBe("email_123");

    const callBody = JSON.parse(String(fetchSpy.mock.calls[0]?.[1]?.body)) as {
      to: string[];
      html: string;
      text: string;
    };
    expect(callBody.to).toEqual(["alice+dev@example.com"]);
    expect(callBody.text).toContain(
      "https://app.avenor.dev/reset-password?email=alice%2Bdev%40example.com&token=rst_abc123",
    );

    const inviteFetch = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify({ message: "Unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      }),
    );
    const inviteRes = await sendTeamInvitationEmail(
      {
        toEmail: "bob@example.com",
        workspaceName: "Acme <Prod>",
        role: "ANALYST",
        inviteToken: "inv_xyz",
        invitedByName: "Alice",
      },
      {
        rawEnv: { RESEND_API_KEY: "re_bad_key", NEXT_PUBLIC_APP_URL: "https://app.avenor.dev" },
        fetchFn: inviteFetch,
      },
    );
    expect(inviteRes.status).toBe("FAILED");
    expect(inviteRes.errorSummary).toContain("Unauthorized");
  });
});

describe("Optional live AI narrative generator", () => {
  const evidence: InsightEvidenceItem[] = [
    {
      evidenceId: "ev_1",
      providerKey: "ga4",
      metricKey: "ga4.sessions",
      label: "Sessions",
      currentValue: 1200,
      priorValue: 1000,
      unit: "sessions",
      periodLabel: "last 7 days",
    },
  ];

  it("returns undefined when no AI API key is configured", () => {
    expect(createDefaultAiNarrativeGenerator({ rawEnv: {} })).toBeUndefined();
    expect(
      createDefaultAiNarrativeGenerator({ rawEnv: { OPENAI_API_KEY: "", AI_GATEWAY_API_KEY: "" } }),
    ).toBeUndefined();
  });

  it("calls AI Gateway when AI_GATEWAY_API_KEY is set and validates output against evidence", async () => {
    const fetchSpy = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify({
          choices: [
            {
              message: {
                content: JSON.stringify({
                  headline: "Sessions rose 20% to 1200",
                  summary: "Sessions moved from 1000 to 1200 (+20%) over the current period.",
                  evidenceIds: ["ev_1"],
                  caveats: ["Observed only."],
                  suggestedChecks: ["Check channel mix."],
                }),
              },
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );

    const generator = createDefaultAiNarrativeGenerator({
      rawEnv: { AI_GATEWAY_API_KEY: "gw_test_key", AI_SUMMARY_MODEL: "openai/gpt-4o-mini" },
      fetchFn: fetchSpy,
    });
    expect(generator).toBeDefined();
    if (!generator) {
      throw new Error("Expected generator to be defined");
    }
    const generated = await generator(evidence);
    expect(fetchSpy.mock.calls[0]?.[0]).toBe("https://ai-gateway.vercel.sh/v1/chat/completions");
    const validation = validateGuardedAiNarrativeOutput(generated.candidate, evidence);
    expect(validation.valid).toBe(true);
  });

  it("throws on non-2xx HTTP status so caller falls back cleanly to deterministic summary", async () => {
    const fetchSpy = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response("Service Unavailable", { status: 503 }));
    const generator = createDefaultAiNarrativeGenerator({
      rawEnv: { OPENAI_API_KEY: "sk_test_key" },
      fetchFn: fetchSpy,
    });
    expect(generator).toBeDefined();
    if (!generator) {
      throw new Error("Expected generator to be defined");
    }
    await expect(generator(evidence)).rejects.toThrow("HTTP 503");
  });
});

describe("Cron bearer authorization guard", () => {
  it("requires non-empty CRON_SECRET and exact Bearer token match", () => {
    expect(verifyCronAuthorization("Bearer secret123", { CRON_SECRET: "" })).toBe(false);
    expect(verifyCronAuthorization(null, { CRON_SECRET: "secret123" })).toBe(false);
    expect(verifyCronAuthorization("Basic secret123", { CRON_SECRET: "secret123" })).toBe(false);
    expect(verifyCronAuthorization("Bearer wrong", { CRON_SECRET: "secret123" })).toBe(false);
    expect(verifyCronAuthorization("Bearer secret123", { CRON_SECRET: "secret123" })).toBe(true);
  });
});
