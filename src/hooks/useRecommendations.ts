import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { movies } from '@/data/mockData';

interface MovieRecommendation {
  id: string;
  title: string;
  image: string;
  rating: number;
  votes: string;
  genre: string[];
  language: string;
  score: number;
}

export const useRecommendations = () => {
  const [recommendations, setRecommendations] = useState<typeof movies>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const init = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUserId(user?.id || null);
      if (user) {
        await calculateRecommendations(user.id);
      } else {
        // For non-logged in users, show top-rated movies
        const topRated = [...movies].sort((a, b) => b.rating - a.rating);
        setRecommendations(topRated);
        setIsLoading(false);
      }
    };
    init();
  }, []);

  const calculateRecommendations = async (uid: string) => {
    try {
      // Fetch user preferences
      const { data: preferences } = await supabase
        .from('user_preferences')
        .select('*')
        .eq('user_id', uid)
        .maybeSingle();

      // Fetch viewing history
      const { data: history } = await supabase
        .from('viewing_history')
        .select('*')
        .eq('user_id', uid)
        .order('viewed_at', { ascending: false })
        .limit(20);

      // Fetch bookings to understand what user has watched
      const { data: bookings } = await supabase
        .from('bookings')
        .select('movie_id, movie_title')
        .eq('user_id', uid);

      // Calculate genre and language preferences from history
      const genreCount: Record<string, number> = {};
      const languageCount: Record<string, number> = {};
      const watchedMovieIds = new Set<string>();

      // From explicit preferences
      if (preferences) {
        preferences.preferred_genres?.forEach((g: string) => {
          genreCount[g] = (genreCount[g] || 0) + 5;
        });
        preferences.preferred_languages?.forEach((l: string) => {
          languageCount[l] = (languageCount[l] || 0) + 5;
        });
      }

      // From viewing history
      history?.forEach((item) => {
        watchedMovieIds.add(item.movie_id);
        item.genres?.forEach((g: string) => {
          genreCount[g] = (genreCount[g] || 0) + 2;
        });
        if (item.language) {
          languageCount[item.language] = (languageCount[item.language] || 0) + 2;
        }
      });

      // From bookings
      bookings?.forEach((b) => {
        watchedMovieIds.add(b.movie_id);
        const movie = movies.find(m => m.id === b.movie_id);
        if (movie) {
          movie.genre?.forEach((g) => {
            genreCount[g] = (genreCount[g] || 0) + 3;
          });
          if (movie.language) {
            languageCount[movie.language] = (languageCount[movie.language] || 0) + 3;
          }
        }
      });

      // Score each movie
      const scoredMovies = movies.map((movie) => {
        let score = movie.rating * 10; // Base score from rating

        // Boost for matching genres
        movie.genre?.forEach((g) => {
          if (genreCount[g]) {
            score += genreCount[g] * 5;
          }
        });

        // Boost for matching language
        if (movie.language && languageCount[movie.language]) {
          score += languageCount[movie.language] * 3;
        }

        // Slight penalty for already watched
        if (watchedMovieIds.has(movie.id)) {
          score -= 20;
        }

        return { ...movie, score };
      });

      // Sort by score and return top recommendations
      const sorted = scoredMovies.sort((a, b) => b.score - a.score);
      setRecommendations(sorted);
    } catch (error) {
      console.error('Error calculating recommendations:', error);
      // Fallback to top rated
      const topRated = [...movies].sort((a, b) => b.rating - a.rating);
      setRecommendations(topRated);
    } finally {
      setIsLoading(false);
    }
  };

  const updatePreferences = async (genres: string[], languages: string[]) => {
    if (!userId) return;

    try {
      const { error } = await supabase
        .from('user_preferences')
        .upsert({
          user_id: userId,
          preferred_genres: genres,
          preferred_languages: languages,
        }, { onConflict: 'user_id' });

      if (error) throw error;
      await calculateRecommendations(userId);
    } catch (error) {
      console.error('Error updating preferences:', error);
    }
  };

  const addToViewingHistory = async (movieId: string) => {
    if (!userId) return;

    const movie = movies.find(m => m.id === movieId);
    if (!movie) return;

    try {
      await supabase.from('viewing_history').insert({
        user_id: userId,
        movie_id: movieId,
        movie_title: movie.title,
        genres: movie.genre,
        language: movie.language,
      });
    } catch (error) {
      console.error('Error adding to viewing history:', error);
    }
  };

  return {
    recommendations,
    isLoading,
    updatePreferences,
    addToViewingHistory,
    isLoggedIn: !!userId,
  };
};
