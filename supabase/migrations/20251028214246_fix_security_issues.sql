/*
  # Fix Security and Performance Issues

  1. Indexes
    - Add missing index for `user_roles.created_by` foreign key
    - Remove unused indexes on `contact_messages` and `user_roles`

  2. RLS Policy Optimization
    - Wrap all `auth.uid()` calls with `(SELECT auth.uid())` to prevent re-evaluation per row
    - This dramatically improves query performance at scale
    - Affects policies on: user_roles, stripe_customers, stripe_subscriptions, stripe_orders

  3. Multiple Permissive Policies
    - Consolidate multiple SELECT policies on user_roles into a single policy
    - Prevents policy conflicts and improves performance

  4. Function Security
    - Fix `is_admin` function to use immutable search_path
    - Prevents potential security issues with search path manipulation
*/

-- Add missing index for foreign key
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes 
    WHERE tablename = 'user_roles' AND indexname = 'user_roles_created_by_idx'
  ) THEN
    CREATE INDEX user_roles_created_by_idx ON user_roles(created_by);
  END IF;
END $$;

-- Remove unused indexes
DROP INDEX IF EXISTS contact_messages_status_idx;
DROP INDEX IF EXISTS contact_messages_created_at_idx;
DROP INDEX IF EXISTS user_roles_user_id_idx;
DROP INDEX IF EXISTS user_roles_role_idx;

-- Drop existing RLS policies that need optimization
DROP POLICY IF EXISTS "Users can read own roles" ON user_roles;
DROP POLICY IF EXISTS "Admins can read all roles" ON user_roles;
DROP POLICY IF EXISTS "Admins can insert roles" ON user_roles;
DROP POLICY IF EXISTS "Admins can delete roles" ON user_roles;
DROP POLICY IF EXISTS "Users can view their own customer data" ON stripe_customers;
DROP POLICY IF EXISTS "Users can view their own subscription data" ON stripe_subscriptions;
DROP POLICY IF EXISTS "Users can view their own order data" ON stripe_orders;

-- Recreate user_roles policies with optimized auth functions and consolidated SELECT policy
CREATE POLICY "Users and admins can read roles"
  ON user_roles
  FOR SELECT
  TO authenticated
  USING (
    user_id = (SELECT auth.uid()) 
    OR 
    EXISTS (
      SELECT 1 FROM user_roles ur 
      WHERE ur.user_id = (SELECT auth.uid()) AND ur.role = 'admin'
    )
  );

CREATE POLICY "Admins can insert roles"
  ON user_roles
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_roles 
      WHERE user_id = (SELECT auth.uid()) AND role = 'admin'
    )
  );

CREATE POLICY "Admins can delete roles"
  ON user_roles
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_roles 
      WHERE user_id = (SELECT auth.uid()) AND role = 'admin'
    )
  );

-- Recreate stripe_customers policy with optimized auth function
CREATE POLICY "Users can view their own customer data"
  ON stripe_customers
  FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()) AND deleted_at IS NULL);

-- Recreate stripe_subscriptions policy with optimized auth function
CREATE POLICY "Users can view their own subscription data"
  ON stripe_subscriptions
  FOR SELECT
  TO authenticated
  USING (
    customer_id IN (
      SELECT customer_id
      FROM stripe_customers
      WHERE user_id = (SELECT auth.uid()) AND deleted_at IS NULL
    )
    AND deleted_at IS NULL
  );

-- Recreate stripe_orders policy with optimized auth function
CREATE POLICY "Users can view their own order data"
  ON stripe_orders
  FOR SELECT
  TO authenticated
  USING (
    customer_id IN (
      SELECT customer_id
      FROM stripe_customers
      WHERE user_id = (SELECT auth.uid()) AND deleted_at IS NULL
    )
    AND deleted_at IS NULL
  );

-- Fix is_admin function with proper search_path
CREATE OR REPLACE FUNCTION public.is_admin(user_uuid uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $function$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM user_roles
    WHERE user_id = user_uuid AND role = 'admin'
  );
END;
$function$;