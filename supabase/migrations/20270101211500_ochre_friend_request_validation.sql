create or replace function public.ochre_send_friend_request(p_player_id text)
returns text
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_requester_id uuid;
  v_addressee_id uuid;
  v_player_id text;
  v_existing_status text;
  v_existing_requester uuid;
begin
  v_requester_id := auth.uid();
  if v_requester_id is null then return 'session_required'; end if;
  v_player_id := upper(btrim(coalesce(p_player_id, '')));
  if v_player_id !~ '^(OCHRE-[A-Z0-9]{4}-[A-Z0-9]{4}|OCH-[A-F0-9]{10})$' then return 'invalid_format'; end if;

  select profile.user_id into v_addressee_id
    from public.ochre_profiles as profile
   where upper(profile.player_id) = v_player_id
   limit 1;
  if v_addressee_id is null then return 'player_not_found'; end if;
  if v_addressee_id = v_requester_id then return 'cannot_add_self'; end if;

  select relation.status, relation.requester_id into v_existing_status, v_existing_requester
    from public.ochre_friends as relation
   where (relation.requester_id = v_requester_id and relation.addressee_id = v_addressee_id)
      or (relation.requester_id = v_addressee_id and relation.addressee_id = v_requester_id)
   limit 1;
  if found then
    if v_existing_status = 'accepted' then return 'already_friends';
    elsif v_existing_status = 'pending' and v_existing_requester = v_requester_id then return 'request_already_sent';
    elsif v_existing_status = 'pending' then return 'incoming_request_exists';
    else return 'request_exists';
    end if;
  end if;

  insert into public.ochre_friends (requester_id, addressee_id, status)
  values (v_requester_id, v_addressee_id, 'pending');
  return 'sent';
exception when unique_violation then return 'request_exists';
end;
$$;
revoke all on function public.ochre_send_friend_request(text) from public, anon;
grant execute on function public.ochre_send_friend_request(text) to authenticated;
