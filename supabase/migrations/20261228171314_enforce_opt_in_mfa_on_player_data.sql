-- Require AAL2 for users who have opted into verified TOTP MFA.
-- Users without a verified factor continue to use the normal AAL1 flow.
-- Restrictive policies compose with existing ownership/permissive policies.
create policy "require_aal2_for_mfa_enabled_users"
on public.ochre_profiles
as restrictive
for all
to authenticated
using (
  array[(select auth.jwt()->>'aal')] <@ (
    select case when count(id) > 0 then array['aal2'] else array['aal1','aal2'] end
    from auth.mfa_factors
    where ((select auth.uid()) = user_id) and status = 'verified'
  )
)
with check (
  array[(select auth.jwt()->>'aal')] <@ (
    select case when count(id) > 0 then array['aal2'] else array['aal1','aal2'] end
    from auth.mfa_factors
    where ((select auth.uid()) = user_id) and status = 'verified'
  )
);

create policy "require_aal2_for_mfa_enabled_users"
on public.ochre_cloud_saves
as restrictive
for all
to authenticated
using (
  array[(select auth.jwt()->>'aal')] <@ (
    select case when count(id) > 0 then array['aal2'] else array['aal1','aal2'] end
    from auth.mfa_factors
    where ((select auth.uid()) = user_id) and status = 'verified'
  )
)
with check (
  array[(select auth.jwt()->>'aal')] <@ (
    select case when count(id) > 0 then array['aal2'] else array['aal1','aal2'] end
    from auth.mfa_factors
    where ((select auth.uid()) = user_id) and status = 'verified'
  )
);

create policy "require_aal2_for_mfa_enabled_users"
on public.ochre_entitlements
as restrictive
for all
to authenticated
using (
  array[(select auth.jwt()->>'aal')] <@ (
    select case when count(id) > 0 then array['aal2'] else array['aal1','aal2'] end
    from auth.mfa_factors
    where ((select auth.uid()) = user_id) and status = 'verified'
  )
)
with check (
  array[(select auth.jwt()->>'aal')] <@ (
    select case when count(id) > 0 then array['aal2'] else array['aal1','aal2'] end
    from auth.mfa_factors
    where ((select auth.uid()) = user_id) and status = 'verified'
  )
);

create policy "require_aal2_for_mfa_enabled_users"
on public.ochre_friends
as restrictive
for all
to authenticated
using (
  array[(select auth.jwt()->>'aal')] <@ (
    select case when count(id) > 0 then array['aal2'] else array['aal1','aal2'] end
    from auth.mfa_factors
    where ((select auth.uid()) = user_id) and status = 'verified'
  )
)
with check (
  array[(select auth.jwt()->>'aal')] <@ (
    select case when count(id) > 0 then array['aal2'] else array['aal1','aal2'] end
    from auth.mfa_factors
    where ((select auth.uid()) = user_id) and status = 'verified'
  )
);

create policy "require_aal2_for_mfa_enabled_users"
on public.ochre_game_sessions
as restrictive
for all
to authenticated
using (
  array[(select auth.jwt()->>'aal')] <@ (
    select case when count(id) > 0 then array['aal2'] else array['aal1','aal2'] end
    from auth.mfa_factors
    where ((select auth.uid()) = user_id) and status = 'verified'
  )
)
with check (
  array[(select auth.jwt()->>'aal')] <@ (
    select case when count(id) > 0 then array['aal2'] else array['aal1','aal2'] end
    from auth.mfa_factors
    where ((select auth.uid()) = user_id) and status = 'verified'
  )
);

create policy "require_aal2_for_mfa_enabled_users"
on public.ochre_platform_accounts
as restrictive
for all
to authenticated
using (
  array[(select auth.jwt()->>'aal')] <@ (
    select case when count(id) > 0 then array['aal2'] else array['aal1','aal2'] end
    from auth.mfa_factors
    where ((select auth.uid()) = user_id) and status = 'verified'
  )
)
with check (
  array[(select auth.jwt()->>'aal')] <@ (
    select case when count(id) > 0 then array['aal2'] else array['aal1','aal2'] end
    from auth.mfa_factors
    where ((select auth.uid()) = user_id) and status = 'verified'
  )
);

create policy "require_aal2_for_mfa_enabled_users"
on public.ochre_user_achievements
as restrictive
for all
to authenticated
using (
  array[(select auth.jwt()->>'aal')] <@ (
    select case when count(id) > 0 then array['aal2'] else array['aal1','aal2'] end
    from auth.mfa_factors
    where ((select auth.uid()) = user_id) and status = 'verified'
  )
)
with check (
  array[(select auth.jwt()->>'aal')] <@ (
    select case when count(id) > 0 then array['aal2'] else array['aal1','aal2'] end
    from auth.mfa_factors
    where ((select auth.uid()) = user_id) and status = 'verified'
  )
);

create policy "require_aal2_for_mfa_enabled_users"
on public.veyrath_player_characters
as restrictive
for all
to authenticated
using (
  array[(select auth.jwt()->>'aal')] <@ (
    select case when count(id) > 0 then array['aal2'] else array['aal1','aal2'] end
    from auth.mfa_factors
    where ((select auth.uid()) = user_id) and status = 'verified'
  )
)
with check (
  array[(select auth.jwt()->>'aal')] <@ (
    select case when count(id) > 0 then array['aal2'] else array['aal1','aal2'] end
    from auth.mfa_factors
    where ((select auth.uid()) = user_id) and status = 'verified'
  )
);
