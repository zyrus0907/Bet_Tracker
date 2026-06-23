"use server";

import type { BetInput } from "@/lib/validations/bet";

// TODO: CRUD against supabase bets table, revalidate paths.
export async function createBet(_input: BetInput) {}
export async function updateBet(_id: string, _input: Partial<BetInput>) {}
export async function deleteBet(_id: string) {}
