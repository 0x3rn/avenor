import { toAppError } from "@avenor/types";
import { NextResponse } from "next/server";
import { runScheduledMaintenanceTick, verifyCronAuthorization } from "@/lib/cron/runner";

async function handleCron(request: Request) {
  if (!(process.env.CRON_SECRET ?? "").trim()) {
    return NextResponse.json(
      {
        error: {
          code: "CONFIG_ERROR",
          message: "CRON_SECRET is not configured on this environment.",
        },
      },
      { status: 503 },
    );
  }

  if (!verifyCronAuthorization(request.headers.get("authorization"))) {
    return NextResponse.json(
      {
        error: {
          code: "UNAUTHENTICATED",
          message: "Invalid or missing cron authorization token.",
        },
      },
      { status: 401 },
    );
  }

  try {
    const summary = await runScheduledMaintenanceTick();
    return NextResponse.json({ ok: true, summary }, { status: 200 });
  } catch (error) {
    const appError = toAppError(error);
    return NextResponse.json(appError.toPublicJson(), { status: appError.statusCode });
  }
}

export async function GET(request: Request) {
  return handleCron(request);
}

export async function POST(request: Request) {
  return handleCron(request);
}
