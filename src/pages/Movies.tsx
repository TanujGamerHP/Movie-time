import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { MovieCard } from "@/components/MovieCard";
import { movies } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SlidersHorizontal } from "lucide-react";

const Movies = () => {
  const [selectedGenre, setSelectedGenre] = useState<string>("all");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("all");

  const genres = ["All", "Action", "Drama", "Thriller", "Sci-Fi", "Romance", "Comedy"];
  const languages = ["All", "English", "Hindi", "Tamil", "Telugu"];

  const filteredMovies = movies.filter((movie) => {
    const genreMatch = selectedGenre === "all" || movie.genre.some(g => g.toLowerCase() === selectedGenre.toLowerCase());
    const languageMatch = selectedLanguage === "all" || movie.language?.toLowerCase() === selectedLanguage.toLowerCase();
    return genreMatch && languageMatch;
  });

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Movies in Mumbai</h1>
          <p className="text-muted-foreground">
            Showing {filteredMovies.length} movies
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5 text-muted-foreground" />
            <span className="font-semibold">Filters</span>
          </div>
          
          {/* Genre Filter */}
          <div>
            <h3 className="text-sm font-medium mb-3 text-muted-foreground">Genre</h3>
            <div className="flex flex-wrap gap-2">
              {genres.map((genre) => (
                <Badge
                  key={genre}
                  variant={selectedGenre === genre.toLowerCase() ? "default" : "outline"}
                  className="cursor-pointer transition-smooth hover:scale-105"
                  onClick={() => setSelectedGenre(genre.toLowerCase())}
                >
                  {genre}
                </Badge>
              ))}
            </div>
          </div>

          {/* Language Filter */}
          <div>
            <h3 className="text-sm font-medium mb-3 text-muted-foreground">Language</h3>
            <div className="flex flex-wrap gap-2">
              {languages.map((language) => (
                <Badge
                  key={language}
                  variant={selectedLanguage === language.toLowerCase() ? "default" : "outline"}
                  className="cursor-pointer transition-smooth hover:scale-105"
                  onClick={() => setSelectedLanguage(language.toLowerCase())}
                >
                  {language}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 animate-fade-in">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} {...movie} />
          ))}
        </div>

        {filteredMovies.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-muted-foreground">No movies found matching your filters.</p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSelectedGenre("all");
                setSelectedLanguage("all");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Movies;
