import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Search, Film, Calendar, Trophy } from "lucide-react";
import { movies } from "@/data/mockData";
import { events } from "@/data/mockData";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const SearchDialog = ({ open, onOpenChange }: SearchDialogProps) => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const searchResults = {
    movies: movies.filter(
      (movie) =>
        movie.title.toLowerCase().includes(query.toLowerCase()) ||
        movie.genre.some((g) => g.toLowerCase().includes(query.toLowerCase())) ||
        movie.language.toLowerCase().includes(query.toLowerCase())
    ),
    events: events.filter(
      (event) =>
        event.title.toLowerCase().includes(query.toLowerCase()) ||
        event.category.toLowerCase().includes(query.toLowerCase())
    ),
  };

  const hasResults =
    searchResults.movies.length > 0 || searchResults.events.length > 0;

  const handleResultClick = (type: string, id: string) => {
    if (type === "movie") {
      navigate(`/movie/${id}`);
    }
    onOpenChange(false);
    setQuery("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Search</DialogTitle>
        </DialogHeader>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search for Movies, Events, Plays, Sports..."
            className="pl-10"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>

        <div className="flex-1 overflow-y-auto mt-4">
          {!query ? (
            <div className="text-center text-muted-foreground py-12">
              <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Start typing to search...</p>
            </div>
          ) : !hasResults ? (
            <div className="text-center text-muted-foreground py-12">
              <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium mb-2">No results found</p>
              <p className="text-sm">
                We couldn't find any movies, events, or sports matching "{query}"
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {searchResults.movies.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Film className="h-4 w-4" />
                    Movies ({searchResults.movies.length})
                  </h3>
                  <div className="space-y-2">
                    {searchResults.movies.slice(0, 5).map((movie) => (
                      <button
                        key={movie.id}
                        onClick={() => handleResultClick("movie", movie.id)}
                        className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-smooth text-left"
                      >
                        <img
                          src={movie.image}
                          alt={movie.title}
                          className="w-12 h-16 object-cover rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium truncate">{movie.title}</h4>
                          <p className="text-sm text-muted-foreground truncate">
                            {movie.genre.join(", ")} • {movie.language}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.events.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Events ({searchResults.events.length})
                  </h3>
                  <div className="space-y-2">
                    {searchResults.events.slice(0, 5).map((event) => (
                      <div
                        key={event.id}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-smooth"
                      >
                        <img
                          src={event.image}
                          alt={event.title}
                          className="w-12 h-16 object-cover rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium truncate">{event.title}</h4>
                          <p className="text-sm text-muted-foreground truncate">
                            {event.category} • {event.venue}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
