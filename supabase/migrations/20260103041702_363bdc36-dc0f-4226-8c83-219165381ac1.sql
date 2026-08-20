-- Fix Issue 1: Profiles table - require authentication for access
-- Drop existing SELECT policy and create a more secure one
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;

-- Create policy that requires authentication AND restricts to own profile
CREATE POLICY "Users can view their own profile"
ON public.profiles
FOR SELECT
USING (auth.uid() = id);

-- Fix Issue 2: Seat bookings - prevent user tracking while allowing seat availability checks
-- Drop the overly permissive policy
DROP POLICY IF EXISTS "Anyone can view seat bookings" ON public.seat_bookings;

-- Create a policy that only exposes seat availability info (seat_id, status) 
-- without revealing user_id for privacy. Use a security definer function approach.

-- First, create a secure function to check seat availability without exposing user data
CREATE OR REPLACE FUNCTION public.get_seat_availability(
  p_movie_id text,
  p_theater_id text,
  p_show_date date,
  p_show_time text
)
RETURNS TABLE (
  seat_id text,
  status text
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT seat_id, status
  FROM public.seat_bookings
  WHERE movie_id = p_movie_id
    AND theater_id = p_theater_id
    AND show_date = p_show_date
    AND show_time = p_show_time;
$$;

-- Create a restrictive policy - authenticated users can view their own bookings
CREATE POLICY "Users can view their own seat bookings"
ON public.seat_bookings
FOR SELECT
USING (auth.uid() = user_id);