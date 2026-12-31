-- Keep MFA enforcement without granting client roles direct access to auth.mfa_factors.
-- The private SECURITY DEFINER helper returns only whether the current user has a verified factor.
CREATE SCHEMA IF NOT EXISTS private;

REVOKE ALL ON SCHEMA private FROM PUBLIC, anon;
GRANT USAGE ON SCHEMA private TO authenticated;

CREATE OR REPLACE FUNCTION private.user_has_verified_mfa_factor()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM auth.mfa_factors AS factor
    WHERE factor.user_id = (SELECT auth.uid())
      AND factor.status = 'verified'::auth.factor_status
  );
$$;

REVOKE ALL ON FUNCTION private.user_has_verified_mfa_factor() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.user_has_verified_mfa_factor() TO authenticated;

-- Preserve the existing rule: users with a verified MFA factor need an AAL2 JWT;
-- users without a verified factor can continue using AAL1.
ALTER POLICY require_aal2_for_mfa_enabled_users ON public.ochre_cloud_saves
USING (
  NOT (SELECT private.user_has_verified_mfa_factor())
  OR COALESCE((SELECT auth.jwt() ->> 'aal') = 'aal2', false)
)
WITH CHECK (
  NOT (SELECT private.user_has_verified_mfa_factor())
  OR COALESCE((SELECT auth.jwt() ->> 'aal') = 'aal2', false)
);

ALTER POLICY require_aal2_for_mfa_enabled_users ON public.ochre_entitlements
USING (
  NOT (SELECT private.user_has_verified_mfa_factor())
  OR COALESCE((SELECT auth.jwt() ->> 'aal') = 'aal2', false)
)
WITH CHECK (
  NOT (SELECT private.user_has_verified_mfa_factor())
  OR COALESCE((SELECT auth.jwt() ->> 'aal') = 'aal2', false)
);

ALTER POLICY require_aal2_for_mfa_enabled_users ON public.ochre_friends
USING (
  NOT (SELECT private.user_has_verified_mfa_factor())
  OR COALESCE((SELECT auth.jwt() ->> 'aal') = 'aal2', false)
)
WITH CHECK (
  NOT (SELECT private.user_has_verified_mfa_factor())
  OR COALESCE((SELECT auth.jwt() ->> 'aal') = 'aal2', false)
);

ALTER POLICY require_aal2_for_mfa_enabled_users ON public.ochre_game_sessions
USING (
  NOT (SELECT private.user_has_verified_mfa_factor())
  OR COALESCE((SELECT auth.jwt() ->> 'aal') = 'aal2', false)
)
WITH CHECK (
  NOT (SELECT private.user_has_verified_mfa_factor())
  OR COALESCE((SELECT auth.jwt() ->> 'aal') = 'aal2', false)
);

ALTER POLICY require_aal2_for_mfa_enabled_users ON public.ochre_platform_accounts
USING (
  NOT (SELECT private.user_has_verified_mfa_factor())
  OR COALESCE((SELECT auth.jwt() ->> 'aal') = 'aal2', false)
)
WITH CHECK (
  NOT (SELECT private.user_has_verified_mfa_factor())
  OR COALESCE((SELECT auth.jwt() ->> 'aal') = 'aal2', false)
);

ALTER POLICY require_aal2_for_mfa_enabled_users ON public.ochre_profiles
USING (
  NOT (SELECT private.user_has_verified_mfa_factor())
  OR COALESCE((SELECT auth.jwt() ->> 'aal') = 'aal2', false)
)
WITH CHECK (
  NOT (SELECT private.user_has_verified_mfa_factor())
  OR COALESCE((SELECT auth.jwt() ->> 'aal') = 'aal2', false)
);

ALTER POLICY require_aal2_for_mfa_enabled_users ON public.ochre_user_achievements
USING (
  NOT (SELECT private.user_has_verified_mfa_factor())
  OR COALESCE((SELECT auth.jwt() ->> 'aal') = 'aal2', false)
)
WITH CHECK (
  NOT (SELECT private.user_has_verified_mfa_factor())
  OR COALESCE((SELECT auth.jwt() ->> 'aal') = 'aal2', false)
);

ALTER POLICY require_aal2_for_mfa_enabled_users ON public.veyrath_player_characters
USING (
  NOT (SELECT private.user_has_verified_mfa_factor())
  OR COALESCE((SELECT auth.jwt() ->> 'aal') = 'aal2', false)
)
WITH CHECK (
  NOT (SELECT private.user_has_verified_mfa_factor())
  OR COALESCE((SELECT auth.jwt() ->> 'aal') = 'aal2', false)
);
