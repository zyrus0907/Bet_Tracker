export type BetStatus = "pending" | "won" | "lost" | "void";

export interface Bet {
  id: string;
  userId: string;
  match: string;
  league: string;
  market: string;
  stake: number;
  odds: number;
  status: BetStatus;
  placedAt: string;
}
