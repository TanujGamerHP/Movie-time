import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface SeatBooking {
  id: string;
  seat_id: string;
  status: string;
  user_id: string;
  movie_id: string;
  theater_id: string;
  show_date: string;
  show_time: string;
}

export const useRealtimeSeats = (
  movieId: string,
  theaterId: string,
  showDate: string,
  showTime: string
) => {
  const [bookedSeats, setBookedSeats] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUserId(user?.id || null);
    };
    checkAuth();
  }, []);

  useEffect(() => {
    if (!movieId || !theaterId || !showDate || !showTime) return;

    // Initial fetch of booked seats using secure RPC function
    const fetchBookedSeats = async () => {
      setIsLoading(true);
      try {
        // Use secure function that doesn't expose user_id
        const { data, error } = await supabase
          .rpc('get_seat_availability', {
            p_movie_id: movieId,
            p_theater_id: theaterId,
            p_show_date: showDate,
            p_show_time: showTime
          });

        if (error) {
          console.error('Error fetching booked seats:', error);
          return;
        }

        const seats = new Set(
          data?.filter((b: { seat_id: string; status: string }) => b.status === 'booked')
            .map((b: { seat_id: string; status: string }) => b.seat_id) || []
        );
        setBookedSeats(seats);
      } catch (error) {
        console.error('Error fetching booked seats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookedSeats();

    // Subscribe to realtime updates
    const channel = supabase
      .channel(`seats-${movieId}-${theaterId}-${showDate}-${showTime}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'seat_bookings',
          filter: `movie_id=eq.${movieId}`,
        },
        (payload) => {
          const newBooking = payload.new as SeatBooking;
          if (
            newBooking.theater_id === theaterId &&
            newBooking.show_date === showDate &&
            newBooking.show_time === showTime &&
            newBooking.status === 'booked'
          ) {
            setBookedSeats(prev => new Set([...prev, newBooking.seat_id]));
          }
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'DELETE',
          schema: 'public',
          table: 'seat_bookings',
          filter: `movie_id=eq.${movieId}`,
        },
        (payload) => {
          const deletedBooking = payload.old as SeatBooking;
          if (
            deletedBooking.theater_id === theaterId &&
            deletedBooking.show_date === showDate &&
            deletedBooking.show_time === showTime
          ) {
            setBookedSeats(prev => {
              const newSet = new Set(prev);
              newSet.delete(deletedBooking.seat_id);
              return newSet;
            });
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [movieId, theaterId, showDate, showTime]);

  const bookSeats = async (seats: string[], bookingId: string) => {
    if (!userId) throw new Error('User not authenticated');

    const seatInserts = seats.map(seatId => ({
      booking_id: bookingId,
      movie_id: movieId,
      theater_id: theaterId,
      show_date: showDate,
      show_time: showTime,
      seat_id: seatId,
      status: 'booked',
      user_id: userId,
    }));

    const { error } = await supabase
      .from('seat_bookings')
      .insert(seatInserts);

    if (error) {
      throw error;
    }

    // Optimistically update local state
    setBookedSeats(prev => new Set([...prev, ...seats]));
  };

  const isSeatBooked = (seatId: string) => bookedSeats.has(seatId);

  return {
    bookedSeats,
    isLoading,
    bookSeats,
    isSeatBooked,
    totalBookedCount: bookedSeats.size,
  };
};
