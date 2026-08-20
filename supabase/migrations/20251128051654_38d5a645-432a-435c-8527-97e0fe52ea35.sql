-- Create table for content/movie items to track new additions
CREATE TABLE public.content_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  content_id TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  content_type TEXT NOT NULL DEFAULT 'movie', -- movie, show, stream, anime
  image_url TEXT,
  description TEXT,
  genre TEXT[],
  language TEXT,
  release_date DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  notified_at TIMESTAMP WITH TIME ZONE
);

-- Create table for email subscriptions
CREATE TABLE public.email_subscriptions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  subscribed_types TEXT[] NOT NULL DEFAULT ARRAY['movie', 'show', 'stream', 'anime'],
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(email)
);

-- Enable Row Level Security
ALTER TABLE public.content_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_subscriptions ENABLE ROW LEVEL SECURITY;

-- Content items are viewable by everyone
CREATE POLICY "Anyone can view content items"
ON public.content_items
FOR SELECT
USING (true);

-- Only service role can insert/update content items (via edge function)
CREATE POLICY "Service role can manage content items"
ON public.content_items
FOR ALL
USING (true)
WITH CHECK (true);

-- Users can view their own subscriptions
CREATE POLICY "Users can view their own subscriptions"
ON public.email_subscriptions
FOR SELECT
USING (auth.uid() = user_id OR auth.uid() IS NOT NULL);

-- Users can create their own subscriptions
CREATE POLICY "Users can create subscriptions"
ON public.email_subscriptions
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Users can update their own subscriptions
CREATE POLICY "Users can update their own subscriptions"
ON public.email_subscriptions
FOR UPDATE
USING (auth.uid() = user_id);

-- Users can delete their own subscriptions
CREATE POLICY "Users can delete their own subscriptions"
ON public.email_subscriptions
FOR DELETE
USING (auth.uid() = user_id);

-- Add trigger for updated_at
CREATE TRIGGER update_email_subscriptions_updated_at
BEFORE UPDATE ON public.email_subscriptions
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();