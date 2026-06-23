import { z } from "zod";

export const betSchema = z.object({
  // TODO: match supabase bets table
  match: z.string().min(1),
  league: z.string().min(1),
  market: z.string().min(1),
  stake: z.number().positive(),
  odds: z.number().gt(1),
  status: z.enum(["pending", "won", "lost", "void"]).default("pending"),
});

export type BetInput = z.infer<typeof betSchema>;
