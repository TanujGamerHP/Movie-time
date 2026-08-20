import { useState, useEffect } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { movies } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ChevronLeft, User, Loader2, Wifi, WifiOff } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useCity } from "@/contexts/CityContext";
import { useRealtimeSeats } from "@/hooks/useRealtimeSeats";
import { useRecommendations } from "@/hooks/useRecommendations";

const Booking = () => {
  const { movieId, theaterId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { selectedCity } = useCity();
  const time = searchParams.get("time") || "";
  const date = searchParams.get("date") || new Date().toISOString().split('T')[0];

  const movie = movies.find((m) => m.id === movieId);
  
  // Find theater from the selected city's showtimes
  const cityShowtimes = movie?.showtimes?.find((s) => s.city === selectedCity);
  const theater = cityShowtimes?.theaters.find((t) => t.id === theaterId);

  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [isBooking, setIsBooking] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  const { addToViewingHistory } = useRecommendations();

  // Real-time seat availability
  const { 
    bookedSeats, 
    isLoading: isLoadingSeats, 
    bookSeats, 
    isSeatBooked,
    totalBookedCount 
  } = useRealtimeSeats(
    movieId || '',
    theaterId || '',
    date,
    time
  );

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
      }
    };
    checkAuth();
  }, []);

  // Add movie to viewing history when user visits booking page
  useEffect(() => {
    if (movieId) {
      addToViewingHistory(movieId);
    }
  }, [movieId]);

  const rows = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
  const seatsPerRow = 16;

  const toggleSeat = (seatId: string) => {
    if (isSeatBooked(seatId)) return;
    
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      toast.error("Please select at least one seat");
      return;
    }
    if (!userId) {
      toast.error("Please login to book tickets");
      navigate("/auth");
      return;
    }
    if (!movie || !theater || !time) {
      toast.error("Invalid booking details");
      return;
    }

    // Check if any selected seat got booked by someone else
    const conflictingSeats = selectedSeats.filter(seat => isSeatBooked(seat));
    if (conflictingSeats.length > 0) {
      toast.error(`Seats ${conflictingSeats.join(', ')} were just booked by someone else. Please select different seats.`);
      setSelectedSeats(prev => prev.filter(s => !conflictingSeats.includes(s)));
      return;
    }

    setIsBooking(true);
    try {
      const totalAmount = selectedSeats.length * 280;
      
      // Create booking first
      const { data: booking, error: bookingError } = await supabase
        .from("bookings")
        .insert({
          user_id: userId,
          movie_id: movieId!,
          movie_title: movie.title,
          theater_id: theaterId!,
          theater_name: theater.name,
          theater_location: theater.location,
          show_date: date,
          show_time: time,
          seats: selectedSeats,
          total_amount: totalAmount,
          booking_status: "confirmed",
        })
        .select('id')
        .single();

      if (bookingError) throw bookingError;

      // Book seats in real-time table
      await bookSeats(selectedSeats, booking.id);

      toast.success(`Successfully booked ${selectedSeats.length} seat(s)!`);
      setTimeout(() => navigate("/profile"), 2000);
    } catch (error: any) {
      console.error("Booking error:", error);
      if (error.code === '23505') {
        toast.error("Some seats were just booked by someone else. Please try again.");
        setSelectedSeats([]);
      } else {
        toast.error(error.message || "Failed to book tickets");
      }
    } finally {
      setIsBooking(false);
    }
  };

  if (!movie || !theater) {
    return (
      <div className="min-h-screen bg-gradient-hero">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold">Booking not found</h1>
          <Button className="mt-4" onClick={() => navigate("/movies")}>Back to Movies</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
          <ChevronLeft className="mr-2 h-4 w-4" />Back
        </Button>
        
        <Card className="p-6 mb-8 shadow-card">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold mb-2">{movie.title}</h1>
              <p className="text-muted-foreground">{theater.name}</p>
              <p className="text-sm text-muted-foreground">{theater.location}</p>
            </div>
            <div className="text-right flex flex-col items-end gap-2">
              <Badge variant="default">{time}</Badge>
              <p className="text-sm text-muted-foreground">{movie.duration}</p>
              <div className="flex items-center gap-2 text-xs">
                {isLoadingSeats ? (
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Loader2 className="h-3 w-3 animate-spin" /> Loading seats...
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-green-500">
                    <Wifi className="h-3 w-3" /> Live updates enabled
                  </span>
                )}
              </div>
            </div>
          </div>
        </Card>

        <div className="grid lg:grid-cols-[1fr_300px] gap-8">
          <Card className="p-6 shadow-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Select Seats</h2>
              <Badge variant="outline" className="text-xs">
                {totalBookedCount} seats booked
              </Badge>
            </div>
            
            <div className="mb-8">
              <div className="h-2 bg-gradient-accent rounded-full mb-2" />
              <p className="text-center text-sm text-muted-foreground">Screen this way</p>
            </div>
            
            {isLoadingSeats ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-2 text-muted-foreground">Loading seat availability...</span>
              </div>
            ) : (
              <div className="space-y-4 mb-8">
                {rows.map((row) => (
                  <div key={row} className="flex items-center gap-2">
                    <span className="w-6 text-center font-semibold text-muted-foreground">{row}</span>
                    <div className="flex flex-wrap gap-2 flex-1 justify-center">
                      {Array.from({ length: seatsPerRow }, (_, i) => {
                        const seatId = `${row}${i + 1}`;
                        const isSelected = selectedSeats.includes(seatId);
                        const isBooked = isSeatBooked(seatId);
                        return (
                          <button
                            key={seatId}
                            disabled={isBooked}
                            onClick={() => toggleSeat(seatId)}
                            title={isBooked ? `Seat ${seatId} - Booked` : `Seat ${seatId} - Available`}
                            className={cn(
                              "w-8 h-8 rounded transition-smooth text-xs font-medium relative",
                              isBooked && "bg-destructive/20 cursor-not-allowed border-2 border-destructive/50",
                              !isBooked && !isSelected && "bg-secondary hover:bg-secondary/80 hover:scale-110",
                              isSelected && "bg-primary text-primary-foreground shadow-glow"
                            )}
                          >
                            <User className="h-4 w-4 mx-auto" />
                            {isBooked && (
                              <span className="absolute -top-1 -right-1 w-2 h-2 bg-destructive rounded-full animate-pulse" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-secondary" />
                <span className="text-muted-foreground">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-primary" />
                <span className="text-muted-foreground">Selected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-destructive/20 border-2 border-destructive/50 relative">
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-destructive rounded-full" />
                </div>
                <span className="text-muted-foreground">Booked (Live)</span>
              </div>
            </div>
          </Card>
          
          <Card className="p-6 shadow-card sticky top-20">
            <h3 className="text-xl font-bold mb-6">Booking Summary</h3>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Selected Seats</span>
                <span className="font-medium">{selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Ticket Price</span>
                <span className="font-medium">₹250 × {selectedSeats.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Convenience Fee</span>
                <span className="font-medium">₹{selectedSeats.length * 30}</span>
              </div>
              <div className="h-px bg-border" />
              <div className="flex justify-between">
                <span className="font-semibold">Total Amount</span>
                <span className="text-xl font-bold text-primary">₹{selectedSeats.length * 280}</span>
              </div>
            </div>
            <Button
              className="w-full bg-gradient-accent hover:opacity-90 shadow-glow"
              disabled={selectedSeats.length === 0 || isBooking || isLoadingSeats}
              onClick={handleBooking}
            >
              {isBooking ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Booking...
                </>
              ) : (
                "Proceed to Pay"
              )}
            </Button>
            {selectedSeats.length > 0 && (
              <p className="text-xs text-center text-muted-foreground mt-3">
                Complete your booking before seats get taken
              </p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Booking;
