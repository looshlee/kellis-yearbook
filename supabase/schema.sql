-- Kelli's Yearbook — Supabase schema
-- Run this once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.

create table if not exists public.entries (
  id              uuid primary key default gen_random_uuid(),
  name            text not null check (char_length(name) <= 120),
  nickname        text check (char_length(nickname) <= 120),
  message         text not null check (char_length(message) <= 2000),
  superlative     text check (char_length(superlative) <= 200),
  quote           text check (char_length(quote) <= 500),
  photo           text,
  theme_color     text not null default 'blue',
  github_username text not null check (char_length(github_username) <= 120),
  created_ms      bigint not null,
  inserted_at     timestamptz not null default now()
);

-- Keep the gallery ordered efficiently.
create index if not exists entries_created_ms_idx on public.entries (created_ms);

-- Row Level Security
alter table public.entries enable row level security;

-- NOTE: this app has no login, so these policies let anyone with the public
-- anon key read and write. That mirrors the app's original (unauthenticated)
-- behavior. To truly restrict who can edit/delete, add Supabase Auth (e.g.
-- GitHub OAuth) and scope the update/delete policies to the row's owner.
drop policy if exists "Public read"   on public.entries;
drop policy if exists "Public insert" on public.entries;
drop policy if exists "Public update" on public.entries;
drop policy if exists "Public delete" on public.entries;

create policy "Public read"   on public.entries for select using (true);
create policy "Public insert" on public.entries for insert with check (true);
create policy "Public update" on public.entries for update using (true) with check (true);
create policy "Public delete" on public.entries for delete using (true);

-- Enable realtime so new signatures appear live for everyone.
alter publication supabase_realtime add table public.entries;
