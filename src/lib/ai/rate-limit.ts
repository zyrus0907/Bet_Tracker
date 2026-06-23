// TODO: per-user rate limiting for AI endpoints (e.g. Upstash or in-memory).
export async function checkRateLimit(_userId: string): Promise<{ success: boolean }> {
  return { success: true };
}
