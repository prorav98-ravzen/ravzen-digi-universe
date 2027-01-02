-- Keep manually published articles distinct from scheduled Wednesday/Saturday editions.
alter table public.tech_articles drop constraint if exists tech_articles_edition_check;
alter table public.tech_articles add constraint tech_articles_edition_check
  check (edition in ('wednesday_trending','saturday_research','manual'));

update public.tech_articles a
set edition = 'manual'
where not exists (
  select 1
  from ravzen_private.tech_publish_runs r
  where r.week = a.week
    and r.status = 'published'
    and a.published_at = (a.week::text || ' 09:00:00 Asia/Colombo')::timestamptz
);

alter table public.tech_articles alter column edition set default 'manual';
