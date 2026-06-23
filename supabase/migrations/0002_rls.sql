-- 0002_rls.sql — row level security
alter table public.bets enable row level security;
alter table public.bankroll_transactions enable row level security;

create policy "bets are owned by user" on public.bets
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "transactions are owned by user" on public.bankroll_transactions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
