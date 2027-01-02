-- Run in a transaction; these fixtures never become public or persist.
begin;

do $$
begin
  perform public.tech_insights_publish('invalid','claim',date '2099-01-03',gen_random_uuid(),'{}');
  raise exception 'TEST FAILED: token accepted';
exception when insufficient_privilege then null;
end $$;

-- Existing/manual posts keep the Saturday edition default; two manual posts can share a date.
insert into public.tech_articles(week,slug,title,excerpt,category,sections,takeaways,source_url,source_title,source_name,source_published_at,published_at,content_hash,reading_minutes)
values('2099-01-03','internal-rollback-test','Internal test','Test excerpt','AI','[]','[]','https://blog.google/internal-rollback-test','Test','Test',now(),now()+interval '1 day','test-content-hash',1);
insert into public.tech_articles(week,slug,title,excerpt,category,sections,takeaways,source_url,source_title,source_name,source_published_at,published_at,content_hash,reading_minutes)
select week,'another-slug',title,excerpt,category,sections,takeaways,'https://blog.google/another-test',source_title,source_name,source_published_at,published_at,'another-hash',reading_minutes
from public.tech_articles where slug='internal-rollback-test';

-- Wednesday edition and the new Economy category are accepted.
insert into public.tech_articles(week,edition,slug,title,excerpt,category,sections,takeaways,sources,source_url,source_title,source_name,source_published_at,published_at,content_hash,reading_minutes)
values(
  '2099-01-07','wednesday_trending','internal-wednesday-test','Internal Wednesday test','Internal test excerpt','Economy','[]','[]',
  '[{"title":"Official source one","url":"https://api.worldbank.org/v2/test-one","publisher":"World Bank"},{"title":"Official source two","url":"https://api.worldbank.org/v2/test-two","publisher":"World Bank"}]',
  'https://api.worldbank.org/v2/test-one','Official source one','World Bank',now(),now()+interval '1 day','wednesday-test-hash',1
);

do $$ begin
  begin
    insert into public.tech_articles(week,edition,slug,title,excerpt,category,sections,takeaways,source_url,source_title,source_name,source_published_at,published_at,content_hash,reading_minutes)
    select week+7,edition,'duplicate-source',title,excerpt,category,sections,takeaways,source_url,source_title,source_name,source_published_at,published_at,'third-hash',reading_minutes
    from public.tech_articles where slug='internal-rollback-test';
    raise exception 'TEST FAILED: duplicate source accepted';
  exception when unique_violation then null; end;

  begin
    insert into public.tech_articles(week,edition,slug,title,excerpt,category,sections,takeaways,source_url,source_title,source_name,source_published_at,published_at,content_hash,reading_minutes)
    select week+7,edition,'duplicate-hash',title,excerpt,category,sections,takeaways,'https://blog.google/third-test',source_title,source_name,source_published_at,published_at,content_hash,reading_minutes
    from public.tech_articles where slug='internal-rollback-test';
    raise exception 'TEST FAILED: duplicate content accepted';
  exception when unique_violation then null; end;
end $$;

set local role anon;
do $$ begin
  if exists(select 1 from public.tech_articles where slug='internal-rollback-test') then raise exception 'TEST FAILED: embargo bypassed'; end if;
  begin
    insert into public.tech_articles(week) values(current_date);
    raise exception 'TEST FAILED: anonymous insert allowed';
  exception when insufficient_privilege then null; end;
  if has_table_privilege('anon','ravzen_private.tech_publish_runs','SELECT') or has_table_privilege('anon','ravzen_private.tech_publisher_config','SELECT') or has_table_privilege('anon','ravzen_private.tech_publish_runs','INSERT') then raise exception 'TEST FAILED: private publisher tables accessible'; end if;
  if (select prosecdef from pg_proc where oid='public.tech_insights_publish(text,text,date,uuid,jsonb)'::regprocedure) then raise exception 'TEST FAILED: public publisher wrapper is SECURITY DEFINER'; end if;
end $$;
rollback;
