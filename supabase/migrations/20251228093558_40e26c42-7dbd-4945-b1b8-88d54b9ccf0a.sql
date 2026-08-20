-- Add phone_number column to profiles table for OTP authentication
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS phone_number TEXT;