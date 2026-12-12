-- Public, nickname-based leaderboards for the three RAVZEN PLAYLAB games.
-- Scores are append-only; the public view exposes each player's best result per game.

create table if not exists public.playlab_scores (
  id uuid primary key default gen_random_uuid(),
  game_key text not null check (game_key in ('uses', 'color', 'picture')),
  player_id uuid not null,
  player_name text not null check (char_length(trim(player_name)) between 2 and 24),
  score integer not null,
  created_at timestamptz not null default now(),
  constraint playlab_scores_valid_score check (
    (game_key = 'uses' and score = 50)
    or (game_key = 'color' and score between 0 and 100)
    or (game_key = 'picture' and score between 20 and 100)
  )
);

create index if not exists playlab_scores_leaderboard_idx
  on public.playlab_scores (game_key, score desc, created_at asc);

alter table public.playlab_scores enable row level security;

drop policy if exists "Playlab scores are publicly readable" on public.playlab_scores;
create policy "Playlab scores are publicly readable"
  on public.playlab_scores for select to anon, authenticated
  using (true);

drop policy if exists "Anyone can submit a playlab score" on public.playlab_scores;
create policy "Anyone can submit a playlab score"
  on public.playlab_scores for insert to anon, authenticated
  with check (true);

revoke all on public.playlab_scores from public;
grant select, insert on public.playlab_scores to anon, authenticated;

create or replace view public.playlab_leaderboard
with (security_invoker = true)
as
select distinct on (game_key, player_id)
  game_key, player_id, player_name, score, created_at
from public.playlab_scores
order by game_key, player_id, score desc, created_at asc;

revoke all on public.playlab_leaderboard from public;
grant select on public.playlab_leaderboard to anon, authenticated;
