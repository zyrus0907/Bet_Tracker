import type { Bet } from "@/types/domain";

// TODO: compute ROI, yield, profit, win rate, streaks from settled bets.
export function computeMetrics(_bets: Bet[]) {
  return { totalStaked: 0, profit: 0, roi: 0, winRate: 0, yield: 0 };
}
