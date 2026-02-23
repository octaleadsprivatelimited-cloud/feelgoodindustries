-- Remove the "Users can view own roles" SELECT policy since role checks
-- are handled via the has_role() SECURITY DEFINER function which bypasses RLS.
-- This prevents any potential user_id enumeration via direct table queries.
DROP POLICY IF EXISTS "Users can view own roles" ON public.user_roles;