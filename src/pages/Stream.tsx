import { Navbar } from "@/components/Navbar";
import { MovieCard } from "@/components/MovieCard";
import { movies } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Play } from "lucide-react";

const Stream = () => {
  const streamingMovies = movies.filter(m => ["Hindi", "English", "Tamil"].includes(m.language));

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-4">
            <Play className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold">Stream Online</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Watch your favorite movies and shows from the comfort of your home
          </p>
        </div>

        {/* Categories */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {["All", "Movies", "Web Series", "Premieres", "Live Events"].map((cat) => (
            <Badge
              key={cat}
              variant={cat === "All" ? "default" : "secondary"}
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-smooth whitespace-nowrap"
            >
              {cat}
            </Badge>
          ))}
        </div>

        {/* Streaming Content */}
        <section className="mb-12 animate-slide-up">
          <h2 className="text-2xl font-bold mb-6">Available to Stream</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {streamingMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                id={movie.id}
                title={movie.title}
                image={movie.image}
                rating={movie.rating}
                votes={movie.votes}
                genre={movie.genre}
                language={movie.language}
              />
            ))}
          </div>
        </section>

        {/* Premieres */}
        <section className="animate-slide-up">
          <h2 className="text-2xl font-bold mb-6">Digital Premieres</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {streamingMovies.slice(0, 5).map((movie) => (
              <MovieCard
                key={`premiere-${movie.id}`}
                id={movie.id}
                title={movie.title}
                image={movie.image}
                rating={movie.rating}
                votes={movie.votes}
                genre={movie.genre}
                language={movie.language}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Stream;
