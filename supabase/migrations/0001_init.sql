-- 0001_init.sql — core schema
-- TODO: refine columns/indexes to match the app.

create extension if not exists "uuid-ossp";

create table if not exists public.bets (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users (id) on delete cascade,
  match text not null,
  league text not null,
  market text not null,
  stake numeric(12,2) not null check (stake > 0),
  odds numeric(8,3) not null check (odds > 1),
  status text not null default 'pending' check (status in ('pending','won','lost','void')),
  placed_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.bankroll_transactions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users (id) on delete cascade,
  amount numeric(12,2) not null,
  type text not null check (type in ('deposit','withdrawal')),
  created_at timestamptz not null default now()
);

create index if not exists bets_user_id_idx on public.bets (user_id);
create index if not exists bankroll_user_id_idx on public.bankroll_transactions (user_id);
