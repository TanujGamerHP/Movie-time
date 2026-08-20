import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { movies } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Star, Clock, Calendar, MapPin, Play } from "lucide-react";
import { useCity } from "@/contexts/CityContext";
import { useState } from "react";

const MovieDetail = () => {
  const { id } = useParams();
  const { selectedCity } = useCity();
  const [showTrailer, setShowTrailer] = useState(false);
  const movie = movies.find((m) => m.id === id);

  if (!movie) {
    return (
      <div className="min-h-screen bg-gradient-hero">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold">Movie not found</h1>
          <Link to="/movies">
            <Button className="mt-4">Back to Movies</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Filter showtimes by selected city
  const cityShowtimes = movie.showtimes?.find(
    (showtime) => showtime.city === selectedCity
  );

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      {/* Movie Header */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-10" />
        <div className="h-96 bg-secondary" />
        
        <div className="container mx-auto px-4 relative z-20 -mt-64">
          <div className="grid md:grid-cols-[300px_1fr] gap-8 items-start">
            {/* Movie Poster */}
            <div className="animate-scale-in relative group">
              <img
                src={movie.image}
                alt={movie.title}
                className="w-full rounded-lg shadow-card"
              />
              {movie.trailerUrl && (
                <button
                  onClick={() => setShowTrailer(true)}
                  className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-all rounded-lg"
                >
                  <div className="bg-primary rounded-full p-4">
                    <Play className="h-8 w-8 text-primary-foreground fill-primary-foreground" />
                  </div>
                </button>
              )}
            </div>

            {/* Movie Info */}
            <div className="space-y-6 animate-fade-in pt-32 md:pt-0">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{movie.title}</h1>
                <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 fill-primary text-primary" />
                    <span className="text-xl font-bold text-foreground">{movie.rating}/10</span>
                    <span className="text-sm">({movie.votes} Votes)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{movie.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{movie.releaseDate}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {movie.genre.map((g) => (
                  <Badge key={g} variant="secondary">
                    {g}
                  </Badge>
                ))}
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                {movie.description}
              </p>

              <div>
                <h3 className="font-semibold mb-2">Cast</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.cast.map((actor) => (
                    <Badge key={actor} variant="outline">
                      {actor}
                    </Badge>
                  ))}
                </div>
              </div>

              {movie.trailerUrl && (
                <Button
                  onClick={() => setShowTrailer(true)}
                  className="bg-gradient-accent hover:opacity-90"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Watch Trailer
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Trailer Modal */}
      {showTrailer && movie.trailerUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={() => setShowTrailer(false)}
        >
          <div
            className="relative w-full max-w-4xl mx-4 aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute -top-12 right-0 text-white hover:bg-white/20"
              onClick={() => setShowTrailer(false)}
            >
              ✕
            </Button>
            <iframe
              src={`${movie.trailerUrl}?autoplay=1`}
              className="w-full h-full rounded-lg"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={`${movie.title} Trailer`}
            />
          </div>
        </div>
      )}

      {/* Showtimes Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">Book Tickets</h2>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span className="font-medium">{selectedCity}</span>
          </div>
        </div>
        
        {cityShowtimes && cityShowtimes.theaters.length > 0 ? (
          <div className="space-y-4">
            {cityShowtimes.theaters.map((theater) => (
              <Card key={theater.id} className="p-6 shadow-card hover:shadow-glow transition-smooth">
                <div className="mb-4">
                  <h4 className="text-lg font-semibold">{theater.name}</h4>
                  <p className="text-sm text-muted-foreground">{theater.location}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {theater.times.map((time) => (
                    <Link 
                      key={time} 
                      to={`/booking/${id}/${theater.id}?time=${encodeURIComponent(time)}&date=${new Date().toISOString().split('T')[0]}`}
                    >
                      <Button 
                        variant="outline" 
                        className="hover:bg-primary hover:text-primary-foreground transition-smooth"
                      >
                        {time}
                      </Button>
                    </Link>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center shadow-card">
            <MapPin className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-xl text-muted-foreground mb-4">
              No theaters available in {selectedCity}
            </p>
            <p className="text-muted-foreground">
              Please select a different city from the location selector in the navigation bar.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default MovieDetail;
