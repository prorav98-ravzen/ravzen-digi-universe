-- Anonymous likes and moderated comments for RAVZEN Stories.
-- Visitors can react without accounts. Comments stay pending until reviewed.

create table if not exists public.story_likes (
  id uuid primary key default gen_random_uuid(),
  story_slug text not null check (char_length(story_slug) between 1 and 120),
  visitor_key uuid not null,
  created_at timestamptz not null default now(),
  constraint story_likes_story_visitor_unique unique (story_slug, visitor_key)
);

create index if not exists story_likes_story_idx
  on public.story_likes (story_slug);

create table if not exists public.story_comments (
  id uuid primary key default gen_random_uuid(),
  story_slug text not null check (char_length(story_slug) between 1 and 120),
  visitor_key uuid not null,
  display_name text not null default 'නිර්නාමික පාඨකයෙක්'
    check (char_length(trim(display_name)) between 1 and 60),
  body text not null
    check (char_length(trim(body)) between 3 and 1200),
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

create index if not exists story_comments_public_idx
  on public.story_comments (story_slug, created_at desc)
  where status = 'approved';
create index if not exists story_comments_moderation_idx
  on public.story_comments (status, created_at desc);

alter table public.story_likes enable row level security;
alter table public.story_comments enable row level security;

revoke all on table public.story_likes from anon, authenticated;
revoke all on table public.story_comments from anon, authenticated;

create or replace function public.story_engagement_summary(p_story_slug text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select case when p_story_slug = 'valga-ayeth-ennakam' then jsonb_build_object(
    'likes', (select count(*) from public.story_likes where story_slug = p_story_slug),
    'comments', (select count(*) from public.story_comments where story_slug = p_story_slug and status = 'approved')
  ) else jsonb_build_object('likes', 0, 'comments', 0) end;
$$;

create or replace function public.story_public_comments(p_story_slug text)
returns table (
  id uuid,
  display_name text,
  body text,
  created_at timestamptz
)
language sql
stable
security definer
set search_path = ''
as $$
  select c.id, c.display_name, c.body, c.created_at
  from public.story_comments c
  where p_story_slug = 'valga-ayeth-ennakam'
    and c.story_slug = p_story_slug
    and c.status = 'approved'
  order by c.created_at desc
  limit 50;
$$;

create or replace function public.story_toggle_like(p_story_slug text, p_visitor_key uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  inserted_id uuid;
  is_liked boolean;
  total_likes bigint;
begin
  if p_story_slug is distinct from 'valga-ayeth-ennakam' or p_visitor_key is null then
    raise exception 'Invalid like request';
  end if;

  insert into public.story_likes (story_slug, visitor_key)
  values (p_story_slug, p_visitor_key)
  on conflict (story_slug, visitor_key) do nothing
  returning id into inserted_id;

  if inserted_id is not null then
    is_liked := true;
  else
    delete from public.story_likes
    where story_slug = p_story_slug and visitor_key = p_visitor_key;
    is_liked := false;
  end if;

  select count(*) into total_likes
  from public.story_likes
  where story_slug = p_story_slug;

  return jsonb_build_object('liked', is_liked, 'likes', total_likes);
end;
$$;

create or replace function public.story_submit_comment(
  p_story_slug text,
  p_visitor_key uuid,
  p_display_name text,
  p_body text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  clean_name text;
  clean_body text;
begin
  clean_name := coalesce(nullif(trim(p_display_name), ''), 'නිර්නාමික පාඨකයෙක්');
  clean_body := trim(coalesce(p_body, ''));

  if p_story_slug is distinct from 'valga-ayeth-ennakam'
     or p_visitor_key is null
     or char_length(clean_name) > 60
     or char_length(clean_body) not between 3 and 1200 then
    raise exception 'කරුණාකර නම සහ අදහස නිවැරදිව ඇතුළත් කරන්න.';
  end if;

  if exists (
    select 1
    from public.story_comments c
    where c.visitor_key = p_visitor_key
      and c.created_at > pg_catalog.now() - interval '45 seconds'
  ) then
    raise exception 'තවත් අදහසක් යැවීමට තත්පර 45ක් රැඳී සිටින්න.';
  end if;

  insert into public.story_comments (story_slug, visitor_key, display_name, body, status)
  values (p_story_slug, p_visitor_key, clean_name, clean_body, 'pending');

  return jsonb_build_object('ok', true, 'status', 'pending');
end;
$$;

revoke all on function public.story_engagement_summary(text) from public;
revoke all on function public.story_public_comments(text) from public;
revoke all on function public.story_toggle_like(text, uuid) from public;
revoke all on function public.story_submit_comment(text, uuid, text, text) from public;

grant execute on function public.story_engagement_summary(text) to anon, authenticated;
grant execute on function public.story_public_comments(text) to anon, authenticated;
grant execute on function public.story_toggle_like(text, uuid) to anon, authenticated;
grant execute on function public.story_submit_comment(text, uuid, text, text) to anon, authenticated;
