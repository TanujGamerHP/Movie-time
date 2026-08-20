-- Fix overly permissive email_subscriptions SELECT policy
-- Drop the existing flawed policy
DROP POLICY IF EXISTS "Users can view their own subscriptions" ON public.email_subscriptions;

-- Create a properly restrictive policy - users can only view their own subscriptions
CREATE POLICY "Users can view their own subscriptions"
ON public.email_subscriptions
FOR SELECT
USING (auth.uid() = user_id);