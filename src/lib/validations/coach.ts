import { z } from "zod";

export const coachRequestSchema = z.object({
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string() })),
});

export const auditRequestSchema = z.object({
  range: z.enum(["7d", "30d", "90d", "all"]).default("30d"),
});

export type CoachRequest = z.infer<typeof coachRequestSchema>;
export type AuditRequest = z.infer<typeof auditRequestSchema>;
