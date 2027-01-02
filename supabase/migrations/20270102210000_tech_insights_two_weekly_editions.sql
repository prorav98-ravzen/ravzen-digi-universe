-- Two weekly editorial editions: Wednesday trending fact-check and Saturday deep research.
alter table public.tech_articles
  add column if not exists edition text not null default 'saturday_research';

alter table public.tech_articles
  drop constraint if exists tech_articles_edition_check;
alter table public.tech_articles
  add constraint tech_articles_edition_check
  check (edition in ('wednesday_trending','saturday_research'));

alter table public.tech_articles
  drop constraint if exists tech_articles_category_check;
alter table public.tech_articles
  add constraint tech_articles_category_check
  check (category in ('AI','Software','Design','Technology','Economy','Military History'));

create index if not exists tech_articles_edition_published
  on public.tech_articles(edition,published_at desc);

create or replace function public.tech_insights_publish(
  p_token text, p_action text, p_week date, p_run uuid, p_payload jsonb default '{}'::jsonb
)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_run ravzen_private.tech_publish_runs%rowtype;
  v_now timestamptz := now();
  v_publish timestamptz;
  v_edition text;
  v_source_age interval;
begin
  if length(coalesce(p_token,'')) < 40 or not exists (
    select 1 from ravzen_private.tech_publisher_config
    where token_hash = encode(extensions.digest(p_token,'sha256'),'hex')
  ) then
    raise exception 'Unauthorized' using errcode = '42501';
  end if;

  v_edition := p_payload->>'edition';
  if extract(dow from p_week) not in (3,6) then raise exception 'Invalid publication weekday'; end if;
  if (extract(dow from p_week) = 3 and v_edition <> 'wednesday_trending')
     or (extract(dow from p_week) = 6 and v_edition <> 'saturday_research') then
    raise exception 'Edition does not match publication weekday';
  end if;
  v_source_age := case when v_edition = 'wednesday_trending' then interval '7 days' else interval '365 days' end;
  v_publish := (p_week::text || ' 09:00:00 Asia/Colombo')::timestamptz;
  if v_now < v_publish - interval '15 minutes' or v_now > v_publish + interval '65 minutes' then
    raise exception 'Outside publication window';
  end if;

  perform pg_advisory_xact_lock(831972, p_week - date '2020-01-01');
  select * into v_run from ravzen_private.tech_publish_runs where week = p_week;

  if p_action = 'claim' then
    if coalesce(v_run.status,'') = 'published' then return jsonb_build_object('claimed',false,'status','already_published'); end if;
    if v_run.status = 'running' and v_run.started_at > v_now - interval '6 minutes' then return jsonb_build_object('claimed',false,'status','already_running'); end if;
    if coalesce(v_run.attempts,0) >= 8 then return jsonb_build_object('claimed',false,'status','attempt_limit'); end if;
    insert into ravzen_private.tech_publish_runs(week,run_id,status) values(p_week,p_run,'running')
    on conflict(week) do update set run_id=p_run,status='running',attempts=tech_publish_runs.attempts+1,started_at=v_now,finished_at=null,error_code=null;
    return jsonb_build_object(
      'claimed',true,
      'used_sources',
      coalesce((
        select jsonb_agg(distinct source_url)
        from (
          select source_url from public.tech_articles
          union all
          select item->>'url' as source_url
          from public.tech_articles cross join lateral jsonb_array_elements(sources) item
          where jsonb_typeof(sources) = 'array'
        ) used
        where source_url is not null
      ),'[]'::jsonb)
    );
  end if;

  if v_run.run_id is distinct from p_run or v_run.status <> 'running' then raise exception 'Stale run'; end if;
  if p_action = 'fail' then
    update ravzen_private.tech_publish_runs set status='failed',finished_at=v_now,error_code=left(p_payload->>'code',100) where week=p_week;
    return jsonb_build_object('status','failed');
  elsif p_action = 'publish' then
    if (p_payload->>'published_at')::timestamptz <> v_publish
       or (p_payload->>'source_published_at')::timestamptz < v_now - v_source_age
       or (p_payload->>'source_published_at')::timestamptz > v_now then
      raise exception 'Invalid publication date';
    end if;
    if length(p_payload->>'title') not between 15 and 180
       or jsonb_array_length(p_payload->'sections') not between 4 and 8
       or jsonb_array_length(p_payload->'sources') not between 2 and 8 then
      raise exception 'Invalid article';
    end if;

    insert into public.tech_articles(
      week,edition,slug,title,excerpt,category,sections,takeaways,sources,
      source_url,source_title,source_name,source_published_at,published_at,
      content_hash,reading_minutes
    )
    values(
      p_week,v_edition,p_payload->>'slug',p_payload->>'title',p_payload->>'excerpt',
      p_payload->>'category',p_payload->'sections',p_payload->'takeaways',p_payload->'sources',
      p_payload->>'source_url',p_payload->>'source_title',p_payload->>'source_name',
      (p_payload->>'source_published_at')::timestamptz,v_publish,
      p_payload->>'content_hash',(p_payload->>'reading_minutes')::integer
    );

    update ravzen_private.tech_publish_runs set status='published',finished_at=v_now,error_code=null where week=p_week;
    return jsonb_build_object('slug',p_payload->>'slug');
  end if;
  raise exception 'Invalid action';
end $$;

revoke all on function public.tech_insights_publish(text,text,date,uuid,jsonb) from public;
revoke execute on function public.tech_insights_publish(text,text,date,uuid,jsonb) from authenticated, service_role;
grant execute on function public.tech_insights_publish(text,text,date,uuid,jsonb) to anon;
