-- Fix Error: Profiles table - add explicit authentication requirement
-- The current policy uses auth.uid() = id which implicitly blocks anonymous users,
-- but we should add an explicit check for authentication

-- Drop and recreate the profiles SELECT policy with explicit auth check
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;

CREATE POLICY "Authenticated users can view own profile"
ON public.profiles
FOR SELECT
USING (auth.role() = 'authenticated' AND auth.uid() = id);

-- Also secure UPDATE policy with explicit auth check
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;

CREATE POLICY "Authenticated users can update own profile"
ON public.profiles
FOR UPDATE
USING (auth.role() = 'authenticated' AND auth.uid() = id);

-- Fix Warning: Bookings table - add explicit authentication requirement
DROP POLICY IF EXISTS "Users can view their own bookings" ON public.bookings;

CREATE POLICY "Authenticated users can view own bookings"
ON public.bookings
FOR SELECT
USING (auth.role() = 'authenticated' AND auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can create their own bookings" ON public.bookings;

CREATE POLICY "Authenticated users can create own bookings"
ON public.bookings
FOR INSERT
WITH CHECK (auth.role() = 'authenticated' AND auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own bookings" ON public.bookings;

CREATE POLICY "Authenticated users can update own bookings"
ON public.bookings
FOR UPDATE
USING (auth.role() = 'authenticated' AND auth.uid() = user_id);

-- Fix Warning: Email subscriptions - ensure explicit auth requirement on all policies
DROP POLICY IF EXISTS "Users can view their own subscriptions" ON public.email_subscriptions;

CREATE POLICY "Authenticated users can view own subscriptions"
ON public.email_subscriptions
FOR SELECT
USING (auth.role() = 'authenticated' AND auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can create subscriptions" ON public.email_subscriptions;

CREATE POLICY "Authenticated users can create subscriptions"
ON public.email_subscriptions
FOR INSERT
WITH CHECK (auth.role() = 'authenticated' AND auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own subscriptions" ON public.email_subscriptions;

CREATE POLICY "Authenticated users can update own subscriptions"
ON public.email_subscriptions
FOR UPDATE
USING (auth.role() = 'authenticated' AND auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own subscriptions" ON public.email_subscriptions;

CREATE POLICY "Authenticated users can delete own subscriptions"
ON public.email_subscriptions
FOR DELETE
USING (auth.role() = 'authenticated' AND auth.uid() = user_id);