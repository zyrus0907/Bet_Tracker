import { NextResponse } from "next/server";

// POST /api/ai/audit — AI audit of betting patterns
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  // TODO: validate, rate-limit, call lib/ai/openai with audit prompt
  return NextResponse.json({ ok: true, received: body });
}
