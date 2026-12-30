-- Ochre ID player identity, privacy, social safety, presence and account security foundation.
-- Additive only: preserves existing Auth users, profile IDs, game sessions and cloud saves.

alter table public.ochre_profiles
  add column if not exists username text,
  add column if not exists avatar_key text not null default 'star',
  add column if not exists country_code text,
  add column if not exists bio text not null default '',
  add column if not exists profile_visibility text not null default 'friends',
  add column if not exists show_presence boolean not null default false,
  add column if not exists show_game_activity boolean not null default true,
  add column if not exists show_achievements boolean not null default true,
  add column if not exists allow_friend_requests boolean not null default true;

update public.ochre_profiles p
set username = h.username
from public.ochre_auth_handles h
where h.user_id = p.user_id and p.username is distinct from h.username;

create unique index if not exists ochre_profiles_username_uidx
  on public.ochre_profiles (username) where username is not null;
create index if not exists ochre_profiles_visibility_idx
  on public.ochre_profiles (profile_visibility, player_id);

create table if not exists public.ochre_player_directory (
  user_id uuid primary key references auth.users(id) on delete cascade,
  player_id text not null unique,
  username text unique,
  display_name text,
  avatar_key text not null default 'star',
  country_code text,
  allow_friend_requests boolean not null default true,
  show_presence boolean not null default false,
  updated_at timestamptz not null default now()
);
create index if not exists ochre_player_directory_player_id_idx
  on public.ochre_player_directory (player_id);
alter table public.ochre_player_directory enable row level security;
revoke all on public.ochre_player_directory from anon, authenticated;
grant select on public.ochre_player_directory to authenticated;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
create or replace function private.sync_ochre_player_directory()
returns trigger
language plpgsql
security definer
set search_path = ''
as $fn$
begin
  insert into public.ochre_player_directory
    (user_id, player_id, username, display_name, avatar_key, country_code, allow_friend_requests, show_presence, updated_at)
  values
    (new.user_id, new.player_id, new.username, new.display_name, new.avatar_key, new.country_code, new.allow_friend_requests, (new.show_presence and new.profile_visibility <> 'private'), pg_catalog.now())
  on conflict (user_id) do update set
    player_id = excluded.player_id,
    username = excluded.username,
    display_name = excluded.display_name,
    avatar_key = excluded.avatar_key,
    country_code = excluded.country_code,
    allow_friend_requests = excluded.allow_friend_requests,
    show_presence = excluded.show_presence,
    updated_at = pg_catalog.now();
  return new;
end;
$fn$;
revoke all on function private.sync_ochre_player_directory() from public, anon, authenticated;
create trigger ochre_profiles_sync_player_directory
  after insert or update of player_id, username, display_name, avatar_key, country_code, allow_friend_requests, show_presence, profile_visibility
  on public.ochre_profiles
  for each row execute function private.sync_ochre_player_directory();
insert into public.ochre_player_directory
  (user_id, player_id, username, display_name, avatar_key, country_code, allow_friend_requests, show_presence)
select user_id, player_id, username, display_name, avatar_key, country_code, allow_friend_requests, (show_presence and profile_visibility <> 'private')
from public.ochre_profiles
on conflict (user_id) do update set
  player_id=excluded.player_id, username=excluded.username, display_name=excluded.display_name,
  avatar_key=excluded.avatar_key, country_code=excluded.country_code,
  allow_friend_requests=excluded.allow_friend_requests, show_presence=excluded.show_presence, updated_at=now();

alter table public.ochre_profiles
  drop constraint if exists ochre_profiles_avatar_key_check,
  add constraint ochre_profiles_avatar_key_check
    check (avatar_key in ('fox','owl','cat','bear','mountain','wave','flame','leaf','star','moon','diamond','compass')),
  drop constraint if exists ochre_profiles_country_code_check,
  add constraint ochre_profiles_country_code_check
    check (country_code is null or country_code ~ '^[A-Z]{2}$'),
  drop constraint if exists ochre_profiles_bio_length_check,
  add constraint ochre_profiles_bio_length_check
    check (char_length(bio) <= 160),
  drop constraint if exists ochre_profiles_visibility_check,
  add constraint ochre_profiles_visibility_check
    check (profile_visibility in ('public','friends','private'));

drop policy if exists ochre_profiles_select_authenticated on public.ochre_profiles;
create policy ochre_profiles_select_visible
  on public.ochre_profiles for select to authenticated
  using (
    user_id = (select auth.uid())
    or profile_visibility = 'public'
    or (
      profile_visibility = 'friends'
      and exists (
        select 1 from public.ochre_friends f
        where f.status = 'accepted'
          and (f.requester_id = (select auth.uid()) and f.addressee_id = ochre_profiles.user_id
            or f.addressee_id = (select auth.uid()) and f.requester_id = ochre_profiles.user_id)
      )
    )
    or exists (
      select 1 from public.ochre_friends f
      where f.status = 'pending'
        and (f.requester_id = (select auth.uid()) and f.addressee_id = ochre_profiles.user_id
          or f.addressee_id = (select auth.uid()) and f.requester_id = ochre_profiles.user_id)
    )
  );

grant update (display_name, avatar_key, country_code, bio, profile_visibility,
  show_presence, show_game_activity, show_achievements, allow_friend_requests)
  on public.ochre_profiles to authenticated;

create table if not exists public.ochre_player_blocks (
  id uuid primary key default gen_random_uuid(),
  blocker_id uuid not null references auth.users(id) on delete cascade,
  blocked_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint ochre_player_blocks_no_self check (blocker_id <> blocked_id),
  constraint ochre_player_blocks_unique unique (blocker_id, blocked_id)
);
create index if not exists ochre_player_blocks_blocked_idx
  on public.ochre_player_blocks (blocked_id, blocker_id);
alter table public.ochre_player_blocks enable row level security;
revoke all on public.ochre_player_blocks from anon, authenticated;
grant select, insert, delete on public.ochre_player_blocks to authenticated;
create policy ochre_player_blocks_select_participant
  on public.ochre_player_blocks for select to authenticated
  using (blocker_id = (select auth.uid()) or blocked_id = (select auth.uid()));
create policy ochre_player_blocks_insert_owner
  on public.ochre_player_blocks for insert to authenticated
  with check (blocker_id = (select auth.uid()));
create policy ochre_player_blocks_delete_owner
  on public.ochre_player_blocks for delete to authenticated
  using (blocker_id = (select auth.uid()));

create policy ochre_player_directory_select_unblocked
  on public.ochre_player_directory for select to authenticated
  using (
    not exists (
      select 1 from public.ochre_player_blocks b
      where (b.blocker_id = (select auth.uid()) and b.blocked_id = ochre_player_directory.user_id)
         or (b.blocker_id = ochre_player_directory.user_id and b.blocked_id = (select auth.uid()))
    )
  );

drop policy if exists ochre_friends_insert_requester on public.ochre_friends;
grant insert on public.ochre_friends to authenticated;
grant update (status) on public.ochre_friends to authenticated;

create policy ochre_friends_insert_requester
  on public.ochre_friends for insert to authenticated
  with check (
    requester_id = (select auth.uid())
    and status = 'pending'
    and not exists (
      select 1 from public.ochre_player_blocks b
      where (b.blocker_id = requester_id and b.blocked_id = addressee_id)
         or (b.blocker_id = addressee_id and b.blocked_id = requester_id)
    )
    and exists (
      select 1 from public.ochre_player_directory d
      where d.user_id = addressee_id and d.allow_friend_requests = true
    )
  );

create table if not exists public.ochre_player_presence (
  user_id uuid primary key references auth.users(id) on delete cascade,
  last_seen_at timestamptz not null default now()
);
create index if not exists ochre_player_presence_last_seen_idx
  on public.ochre_player_presence (last_seen_at desc);
alter table public.ochre_player_presence enable row level security;
revoke all on public.ochre_player_presence from anon, authenticated;
grant select, insert, update, delete on public.ochre_player_presence to authenticated;
create policy ochre_player_presence_select_friends
  on public.ochre_player_presence for select to authenticated
  using (
    user_id = (select auth.uid())
    or (
      exists (
        select 1 from public.ochre_profiles p
        where p.user_id = ochre_player_presence.user_id and p.show_presence = true
      )
      and exists (
        select 1 from public.ochre_friends f
        where f.status = 'accepted'
          and (f.requester_id = (select auth.uid()) and f.addressee_id = ochre_player_presence.user_id
            or f.addressee_id = (select auth.uid()) and f.requester_id = ochre_player_presence.user_id)
      )
      and not exists (
        select 1 from public.ochre_player_blocks b
        where (b.blocker_id = (select auth.uid()) and b.blocked_id = ochre_player_presence.user_id)
           or (b.blocker_id = ochre_player_presence.user_id and b.blocked_id = (select auth.uid()))
      )
    )
  );
create policy ochre_player_presence_insert_own
  on public.ochre_player_presence for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.ochre_profiles p where p.user_id = (select auth.uid()) and p.show_presence = true)
  );
create policy ochre_player_presence_update_own
  on public.ochre_player_presence for update to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.ochre_profiles p where p.user_id = (select auth.uid()) and p.show_presence = true)
  );
create policy ochre_player_presence_delete_own
  on public.ochre_player_presence for delete to authenticated
  using (user_id = (select auth.uid()));

create table if not exists public.ochre_security_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  event_type text not null check (event_type in (
    'account_created','login_succeeded','password_changed','recovery_codes_generated',
    'session_revoked','profile_updated','mfa_enabled','mfa_disabled'
  )),
  summary text not null check (char_length(summary) between 1 and 180),
  created_at timestamptz not null default now()
);
create index if not exists ochre_security_events_user_created_idx
  on public.ochre_security_events (user_id, created_at desc);
alter table public.ochre_security_events enable row level security;
revoke all on public.ochre_security_events from anon, authenticated;
grant select on public.ochre_security_events to authenticated;
grant insert on public.ochre_security_events to service_role;
create policy ochre_security_events_select_own
  on public.ochre_security_events for select to authenticated
  using (user_id = (select auth.uid()));

create or replace function public.ochre_enforce_cloud_quota()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $fn$
declare current_bytes bigint;
begin
  select coalesce(sum(pg_catalog.octet_length(s.save_data::text)), 0)
    into current_bytes
  from public.ochre_cloud_saves s
  where s.user_id = new.user_id and s.id is distinct from new.id;
  if current_bytes + pg_catalog.octet_length(new.save_data::text) > 10485760 then
    raise exception 'cloud_quota_exceeded' using errcode = '23514';
  end if;
  return new;
end;
$fn$;
revoke all on function public.ochre_enforce_cloud_quota() from public, anon, authenticated;
drop trigger if exists ochre_cloud_saves_enforce_quota on public.ochre_cloud_saves;
create trigger ochre_cloud_saves_enforce_quota
  before insert or update of save_data, user_id on public.ochre_cloud_saves
  for each row execute function public.ochre_enforce_cloud_quota();

create or replace function private.record_ochre_profile_security_event()
returns trigger
language plpgsql
security definer
set search_path = ''
as $fn$
begin
  insert into public.ochre_security_events (user_id, event_type, summary)
  values (new.user_id, 'profile_updated', 'Oyuncu profili veya gizlilik ayarları güncellendi.');
  return new;
end;
$fn$;
revoke all on function private.record_ochre_profile_security_event() from public, anon, authenticated;
drop trigger if exists ochre_profiles_security_event on public.ochre_profiles;
create trigger ochre_profiles_security_event
  after update of display_name, username, avatar_key, country_code, bio, profile_visibility,
    show_presence, show_game_activity, show_achievements, allow_friend_requests
  on public.ochre_profiles
  for each row execute function private.record_ochre_profile_security_event();

create or replace view public.ochre_cloud_usage
with (security_invoker = true) as
select
  (select auth.uid()) as user_id,
  count(*)::integer as save_count,
  coalesce(sum(octet_length(save_data::text)), 0)::bigint as used_bytes,
  10485760::bigint as quota_bytes
from public.ochre_cloud_saves
where user_id = (select auth.uid());
grant select on public.ochre_cloud_usage to authenticated;

create or replace function public.ochre_list_auth_sessions(p_user_id uuid)
returns table (
  id uuid,
  created_at timestamptz,
  updated_at timestamptz,
  not_after timestamptz,
  aal text,
  user_agent text
)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if current_setting('request.jwt.claim.role', true) <> 'service_role' then
    raise exception 'service_role_required' using errcode = '42501';
  end if;
  return query
    select s.id, s.created_at, s.updated_at, s.not_after, s.aal::text, s.user_agent
    from auth.sessions s
    where s.user_id = p_user_id
    order by s.updated_at desc
    limit 25;
end;
$$;
revoke all on function public.ochre_list_auth_sessions(uuid) from public, anon, authenticated;
grant execute on function public.ochre_list_auth_sessions(uuid) to service_role;

create or replace function public.ochre_revoke_auth_session(p_user_id uuid, p_session_id uuid, p_current_session_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare affected integer;
begin
  if current_setting('request.jwt.claim.role', true) <> 'service_role' then
    raise exception 'service_role_required' using errcode = '42501';
  end if;
  if p_session_id = p_current_session_id then
    raise exception 'cannot_revoke_current_session' using errcode = '22023';
  end if;
  delete from auth.sessions
  where user_id = p_user_id and id = p_session_id;
  get diagnostics affected = row_count;
  return affected = 1;
end;
$$;
revoke all on function public.ochre_revoke_auth_session(uuid,uuid,uuid) from public, anon, authenticated;
grant execute on function public.ochre_revoke_auth_session(uuid,uuid,uuid) to service_role;

comment on table public.ochre_player_blocks is 'Player blocks. Block relationships are private to the participants and prevent friend requests and presence visibility.';
comment on table public.ochre_player_presence is 'Opt-in, short-lived player heartbeat. Stale rows are ignored after 120 seconds.';
comment on table public.ochre_security_events is 'Minimal account security event history. Only trusted server code can insert events.';
comment on view public.ochre_cloud_usage is 'Per-user cloud save usage. Free tier UI quota is 10 MiB; each save is independently limited to 1 MiB.';
