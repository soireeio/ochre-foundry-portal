-- Ochre ID: username/password identity and one-time recovery codes.
-- Existing auth.users rows and user IDs are intentionally left untouched.
create table if not exists public.ochre_auth_handles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  login_email text not null unique,
  created_at timestamptz not null default pg_catalog.now(),
  constraint ochre_auth_handles_username_format check (username ~ '^[a-z0-9_]{3,20}$')
);
comment on table public.ochre_auth_handles is 'Server-only username-to-auth-identifier map for email-free Ochre ID sign-in. Never expose login_email to clients.';
alter table public.ochre_auth_handles enable row level security;
revoke all on table public.ochre_auth_handles from public, anon, authenticated;
grant select, insert, update, delete on table public.ochre_auth_handles to service_role;

create table if not exists public.ochre_recovery_codes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  batch_id uuid not null,
  code_hash text not null,
  created_at timestamptz not null default pg_catalog.now(),
  used_at timestamptz,
  constraint ochre_recovery_codes_hash_format check (code_hash ~ '^[a-f0-9]{64}$'),
  constraint ochre_recovery_codes_user_hash_unique unique (user_id, code_hash)
);
comment on table public.ochre_recovery_codes is 'One-time recovery code hashes. Plain recovery codes are returned once and are never stored.';
create index if not exists ochre_recovery_codes_unused_idx on public.ochre_recovery_codes (user_id, created_at) where used_at is null;
alter table public.ochre_recovery_codes enable row level security;
revoke all on table public.ochre_recovery_codes from public, anon, authenticated;
grant select, insert, update, delete on table public.ochre_recovery_codes to service_role;

create table if not exists public.ochre_auth_rate_limits (
  fingerprint text not null,
  action text not null,
  window_started_at timestamptz not null default pg_catalog.now(),
  attempts integer not null default 0,
  primary key (fingerprint, action),
  constraint ochre_auth_rate_limits_fingerprint_format check (fingerprint ~ '^[a-f0-9]{64}$'),
  constraint ochre_auth_rate_limits_action check (action in ('register','login','recover','claim','recovery_codes')),
  constraint ochre_auth_rate_limits_attempts_positive check (attempts >= 0)
);
comment on table public.ochre_auth_rate_limits is 'Hashed request fingerprints for basic account endpoint throttling; raw IP addresses are not stored.';
alter table public.ochre_auth_rate_limits enable row level security;
revoke all on table public.ochre_auth_rate_limits from public, anon, authenticated;
grant select, insert, update, delete on table public.ochre_auth_rate_limits to service_role;

create or replace function public.consume_ochre_auth_rate_limit(p_fingerprint text,p_action text,p_max_attempts integer,p_window_seconds integer)
returns boolean language plpgsql security invoker set search_path = ''
as $function$
declare v_attempts integer; v_window interval;
begin
  if p_fingerprint !~ '^[a-f0-9]{64}$' or p_action not in ('register','login','recover','claim','recovery_codes')
     or p_max_attempts < 1 or p_max_attempts > 100 or p_window_seconds < 1 or p_window_seconds > 86400 then
    return false;
  end if;
  v_window := pg_catalog.make_interval(secs => p_window_seconds);
  insert into public.ochre_auth_rate_limits (fingerprint,action,window_started_at,attempts)
  values (p_fingerprint,p_action,pg_catalog.now(),1)
  on conflict (fingerprint,action) do update
    set attempts = case when public.ochre_auth_rate_limits.window_started_at <= pg_catalog.now()-v_window then 1 else public.ochre_auth_rate_limits.attempts+1 end,
        window_started_at = case when public.ochre_auth_rate_limits.window_started_at <= pg_catalog.now()-v_window then pg_catalog.now() else public.ochre_auth_rate_limits.window_started_at end
  returning attempts into v_attempts;
  return v_attempts <= p_max_attempts;
end;
$function$;
revoke all on function public.consume_ochre_auth_rate_limit(text,text,integer,integer) from public, anon, authenticated;
grant execute on function public.consume_ochre_auth_rate_limit(text,text,integer,integer) to service_role;

create or replace function public.consume_ochre_recovery_code(p_username text,p_code_hash text)
returns uuid language plpgsql security invoker set search_path = ''
as $function$
declare v_user_id uuid; v_code_id uuid;
begin
  if p_username !~ '^[a-z0-9_]{3,20}$' or p_code_hash !~ '^[a-f0-9]{64}$' then return null; end if;
  select h.user_id,r.id into v_user_id,v_code_id
  from public.ochre_auth_handles h
  join public.ochre_recovery_codes r on r.user_id=h.user_id
  where h.username=p_username and r.code_hash=p_code_hash and r.used_at is null
  order by r.created_at asc limit 1 for update of r skip locked;
  if v_code_id is null then return null; end if;
  update public.ochre_recovery_codes set used_at=pg_catalog.now() where id=v_code_id and used_at is null;
  if not found then return null; end if;
  return v_user_id;
end;
$function$;
revoke all on function public.consume_ochre_recovery_code(text,text) from public, anon, authenticated;
grant execute on function public.consume_ochre_recovery_code(text,text) to service_role;
