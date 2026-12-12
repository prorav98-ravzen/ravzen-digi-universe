-- Add the virtual-points Save the Pilot game to the public Playlab leaderboard.
alter table public.playlab_scores
  drop constraint if exists playlab_scores_game_key_check;

alter table public.playlab_scores
  add constraint playlab_scores_game_key_check
  check (game_key in ('uses', 'color', 'picture', 'connect', 'pilot'));

alter table public.playlab_scores
  drop constraint if exists playlab_scores_valid_score;

alter table public.playlab_scores
  add constraint playlab_scores_valid_score check (
    (game_key = 'uses' and score = 50)
    or (game_key = 'color' and score between 0 and 100)
    or (game_key = 'picture' and score between 20 and 100)
    or (game_key = 'connect' and score between 25 and 100 and score % 25 = 0)
    or (game_key = 'pilot' and score between 100 and 1000000000)
  );
