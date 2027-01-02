-- The publisher is called server-side with the anon client plus a private token.
-- Do not expose this privileged RPC to signed-in users or service_role unnecessarily.
revoke execute on function public.tech_insights_publish(text,text,date,uuid,jsonb) from authenticated, service_role;
