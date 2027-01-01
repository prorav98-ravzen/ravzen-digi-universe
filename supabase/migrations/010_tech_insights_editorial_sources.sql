-- Additive editorial enhancement: lightweight, source-linked article artwork and category.
alter table public.tech_articles
  add column if not exists sources jsonb not null default '[]'::jsonb;

alter table public.tech_articles
  drop constraint if exists tech_articles_category_check;

alter table public.tech_articles
  add constraint tech_articles_category_check
  check (category in ('AI', 'Software', 'Design', 'Technology', 'Military History'));

alter table public.tech_articles
  add constraint tech_articles_sources_array_check
  check (jsonb_typeof(sources) = 'array');
