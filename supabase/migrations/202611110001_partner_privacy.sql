-- Partner submissions go through the website API with a server-only secret.
-- Run in the Supabase SQL Editor; the API key cannot apply schema changes.
begin;
alter table public.partner enable row level security;
revoke all on table public.partner from anon, authenticated;
grant select, insert, update, delete on table public.partner to service_role;
grant usage, select on sequence public.partner_id_seq to service_role;
commit;
