-- Extend the existing verified Saturday schedule to Wednesday and Saturday.
do $$
declare
  v_main integer;
  v_retry integer;
begin
  select jobid into v_main from cron.job where jobname='ravzen-tech-insights-saturday';
  select jobid into v_retry from cron.job where jobname='ravzen-tech-insights-retry';
  if v_main is null or v_retry is null then
    raise exception 'Expected existing RAVZEN Tech Insights cron jobs were not found';
  end if;
  perform cron.alter_job(job_id := v_main, schedule := '15,20,25,30,40,50 3 * * 3,6');
  perform cron.alter_job(job_id := v_retry, schedule := '0,15 4 * * 3,6');
end $$;
