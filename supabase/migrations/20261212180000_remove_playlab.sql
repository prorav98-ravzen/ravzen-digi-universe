-- Remove the retired RAVZEN PLAYLAB feature and its public leaderboard.
drop view if exists public.playlab_leaderboard;
drop table if exists public.playlab_scores cascade;
