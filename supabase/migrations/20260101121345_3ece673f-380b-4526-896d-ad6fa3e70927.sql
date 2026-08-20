-- Create user preferences table for tracking movie preferences
CREATE TABLE public.user_preferences (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  preferred_genres TEXT[] DEFAULT '{}',
  preferred_languages TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

-- Create viewing history table
CREATE TABLE public.viewing_history (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  movie_id TEXT NOT NULL,
  movie_title TEXT NOT NULL,
  genres TEXT[] DEFAULT '{}',
  language TEXT,
  viewed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create seat bookings table for real-time availability
CREATE TABLE public.seat_bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE,
  movie_id TEXT NOT NULL,
  theater_id TEXT NOT NULL,
  show_date DATE NOT NULL,
  show_time TEXT NOT NULL,
  seat_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'booked',
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(movie_id, theater_id, show_date, show_time, seat_id)
);

-- Enable RLS
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.viewing_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seat_bookings ENABLE ROW LEVEL SECURITY;

-- User preferences policies
CREATE POLICY "Users can view their own preferences" ON public.user_preferences
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own preferences" ON public.user_preferences
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own preferences" ON public.user_preferences
  FOR UPDATE USING (auth.uid() = user_id);

-- Viewing history policies
CREATE POLICY "Users can view their own history" ON public.viewing_history
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own history" ON public.viewing_history
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Seat bookings policies - anyone can view (for real-time availability)
CREATE POLICY "Anyone can view seat bookings" ON public.seat_bookings
  FOR SELECT USING (true);

CREATE POLICY "Users can create seat bookings" ON public.seat_bookings
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own seat bookings" ON public.seat_bookings
  FOR DELETE USING (auth.uid() = user_id);

-- Enable realtime for seat_bookings
ALTER PUBLICATION supabase_realtime ADD TABLE public.seat_bookings;

-- Create trigger for updating user_preferences timestamp
CREATE TRIGGER update_user_preferences_updated_at
  BEFORE UPDATE ON public.user_preferences
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();