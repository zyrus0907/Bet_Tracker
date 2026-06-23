import { NextResponse } from "next/server";

// POST /api/ai/coach — streaming betting-coach completion (OpenAI)
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  // TODO: validate with validations/coach, rate-limit, call lib/ai/openai
  return NextResponse.json({ ok: true, received: body });
}
