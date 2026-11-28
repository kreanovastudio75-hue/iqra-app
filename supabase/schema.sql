-- Iqra — schéma de base de données Supabase
-- À coller dans Supabase > SQL Editor > New query, puis cliquer sur "Run".

-- 1. Progression pédagogique (une ligne par utilisatrice : XP, leçons, révisions, badges, réglages…)
create table if not exists public.progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2. Résultats des exercices (une ligne par quiz terminé ou par tracé vérifié)
create table if not exists public.exercise_results (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind       text not null check (kind in ('quiz', 'writing')),
  lesson_id  text,
  level      int,
  title      text,
  score      int not null,
  correct    int not null default 0,
  total      int not null default 0,
  xp         int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists exercise_results_user_idx on public.exercise_results (user_id, created_at desc);

-- 3. Sécurité : chaque personne ne voit et ne modifie que ses propres données
alter table public.progress enable row level security;
alter table public.exercise_results enable row level security;

drop policy if exists "progress_select_own" on public.progress;
drop policy if exists "progress_insert_own" on public.progress;
drop policy if exists "progress_update_own" on public.progress;
create policy "progress_select_own" on public.progress for select using (auth.uid() = user_id);
create policy "progress_insert_own" on public.progress for insert with check (auth.uid() = user_id);
create policy "progress_update_own" on public.progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "results_select_own" on public.exercise_results;
drop policy if exists "results_insert_own" on public.exercise_results;
create policy "results_select_own" on public.exercise_results for select using (auth.uid() = user_id);
create policy "results_insert_own" on public.exercise_results for insert with check (auth.uid() = user_id);
