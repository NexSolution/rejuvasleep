-- January launch tracking: signup source (?src= links), funnel steps, admin launch stats.
-- Applied to the live project on 2026-12-31 (see the Supabase migration "rejuvasleep_launch_tracking").
alter table public.profiles add column if not exists signup_source text;

create table if not exists public.funnel_events (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  visitor text not null check (char_length(visitor) between 8 and 40),
  event text not null check (event in ('landing','quiz_start','quiz_done','signup_view','shop_view')),
  src text check (src is null or char_length(src) <= 60)
);
create index if not exists funnel_events_at_idx on public.funnel_events (at);
alter table public.funnel_events enable row level security;
drop policy if exists "anyone can log a funnel step" on public.funnel_events;
create policy "anyone can log a funnel step" on public.funnel_events for insert to anon, authenticated with check (true);
revoke select, update, delete on public.funnel_events from anon, authenticated;
grant insert on public.funnel_events to anon, authenticated;

-- handle_new_user now also stores raw_user_meta_data.src as profiles.signup_source,
-- and admin_launch_stats(p_from, p_tz) returns daily and per-source funnel numbers to admins only.
-- Full definitions: see the live database (pg_get_functiondef).
