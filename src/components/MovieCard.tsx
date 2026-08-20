import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface MovieCardProps {
  id: string;
  title: string;
  image: string;
  rating: number;
  votes: string;
  genre: string[];
  language?: string;
}

export const MovieCard = ({ id, title, image, rating, votes, genre, language }: MovieCardProps) => {
  return (
    <Link to={`/movie/${id}`} className="group block">
      <div className="relative overflow-hidden rounded-lg transition-smooth hover:scale-105 shadow-card">
        <img
          src={image}
          alt={title}
          className="w-full aspect-[2/3] object-cover"
        />
        {language && (
          <Badge className="absolute top-3 left-3 bg-background/90 text-foreground hover:bg-background/90">
            {language}
          </Badge>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-smooth">
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex flex-wrap gap-2 mb-2">
              {genre.slice(0, 2).map((g) => (
                <Badge key={g} variant="secondary" className="text-xs">
                  {g}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3 space-y-1">
        <h3 className="font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-smooth">
          {title}
        </h3>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="font-medium text-foreground">{rating}/10</span>
          </div>
          <span>{votes} Votes</span>
        </div>
      </div>
    </Link>
  );
};
