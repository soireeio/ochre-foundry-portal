-- Permit the authenticated change-password action in the shared rate-limit store.
-- This repairs the mismatch between the Edge Function and the database allowlists.
alter table public.ochre_auth_rate_limits
  drop constraint if exists ochre_auth_rate_limits_action;

alter table public.ochre_auth_rate_limits
  add constraint ochre_auth_rate_limits_action
  check (action in ('register', 'login', 'recover', 'claim', 'recovery_codes', 'change_password'));

create or replace function public.consume_ochre_auth_rate_limit(
  p_fingerprint text,
  p_action text,
  p_max_attempts integer,
  p_window_seconds integer
)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $function$
declare
  v_attempts integer;
  v_window interval;
begin
  if p_fingerprint !~ '^[a-f0-9]{64}$'
     or p_action not in ('register', 'login', 'recover', 'claim', 'recovery_codes', 'change_password')
     or p_max_attempts < 1 or p_max_attempts > 100
     or p_window_seconds < 1 or p_window_seconds > 86400 then
    return false;
  end if;

  v_window := pg_catalog.make_interval(secs => p_window_seconds);
  insert into public.ochre_auth_rate_limits (fingerprint, action, window_started_at, attempts)
  values (p_fingerprint, p_action, pg_catalog.now(), 1)
  on conflict (fingerprint, action) do update
    set attempts = case
          when public.ochre_auth_rate_limits.window_started_at <= pg_catalog.now() - v_window then 1
          else public.ochre_auth_rate_limits.attempts + 1
        end,
        window_started_at = case
          when public.ochre_auth_rate_limits.window_started_at <= pg_catalog.now() - v_window then pg_catalog.now()
          else public.ochre_auth_rate_limits.window_started_at
        end
  returning attempts into v_attempts;

  return v_attempts <= p_max_attempts;
end;
$function$;

revoke all on function public.consume_ochre_auth_rate_limit(text, text, integer, integer) from public, anon, authenticated;
grant execute on function public.consume_ochre_auth_rate_limit(text, text, integer, integer) to service_role;
