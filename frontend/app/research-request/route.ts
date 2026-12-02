import type { NextRequest } from "next/server";

export const runtime = "nodejs";

// Leave time beyond the cloud provider's 180-second generation window.
const RESEARCH_TIMEOUT_MS = 200_000;
const MAX_BODY_LENGTH = 16_384;

export async function POST(request: NextRequest) {
  const target = process.env.FINCREDIT_API_PROXY_URL;
  if (!target) {
    return Response.json({ detail: "Research backend is not configured." }, { status: 503 });
  }

  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return Response.json({ detail: "Authentication is required." }, { status: 401 });
  }

  let body: string;
  try {
    body = await request.text();
  } catch {
    return Response.json({ detail: "Could not read the question." }, { status: 400 });
  }

  if (body.length > MAX_BODY_LENGTH) {
    return Response.json({ detail: "Question is too long." }, { status: 413 });
  }

  try {
    const upstream = await fetch(`${target.replace(/\/$/, "")}/api/ask`, {
      method: "POST",
      headers: {
        authorization,
        "content-type": "application/json",
      },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(RESEARCH_TIMEOUT_MS),
    });

    return new Response(upstream.body, {
      status: upstream.status,
      headers: {
        "content-type": upstream.headers.get("content-type") ?? "application/json",
        "cache-control": "no-store",
      },
    });
  } catch {
    return Response.json(
      { detail: "Research backend did not respond in time. Check recent research before retrying." },
      { status: 504 }
    );
  }
}
