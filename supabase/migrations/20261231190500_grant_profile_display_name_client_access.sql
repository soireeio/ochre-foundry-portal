-- Match the existing own-profile INSERT/UPDATE RLS policies with narrow column grants.
-- Clients may create their own profile row and edit only its display name.
GRANT INSERT (user_id) ON TABLE public.ochre_profiles TO authenticated;
GRANT UPDATE (display_name) ON TABLE public.ochre_profiles TO authenticated;
