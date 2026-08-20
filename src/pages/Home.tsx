import { Navbar } from "@/components/Navbar";
import { MovieCard } from "@/components/MovieCard";
import { MovieRecommendations } from "@/components/MovieRecommendations";
import { Button } from "@/components/ui/button";
import { movies } from "@/data/mockData";
import { ChevronRight, Calendar, Music, Theater, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden h-[600px] flex items-center justify-center">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop')" }}
        />
        {/* 65% Dark Overlay so image is visible but text is readable */}
        <div className="absolute inset-0 z-0 bg-black/65 bg-gradient-to-t from-background to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white drop-shadow-lg">
              Your Gateway to
              <span className="block bg-gradient-accent bg-clip-text text-transparent mt-2">
                Entertainment
              </span>
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto drop-shadow-md">
              Book tickets for movies, events, sports, and live shows. Experience entertainment like never before.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Link to="/movies">
                <Button size="lg" className="bg-gradient-accent hover:opacity-90 shadow-glow text-white border-0">
                  Explore Movies
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/events">
                <Button size="lg" variant="outline" className="bg-white/10 text-white hover:bg-white/20 border-white/30 backdrop-blur-sm">
                  Browse Events
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Categories */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Calendar, label: "Movies", color: "from-red-500 to-orange-500" },
            { icon: Music, label: "Events", color: "from-purple-500 to-pink-500" },
            { icon: Theater, label: "Plays", color: "from-blue-500 to-cyan-500" },
            { icon: Trophy, label: "Sports", color: "from-green-500 to-emerald-500" },
          ].map((category) => (
            <div
              key={category.label}
              className="group cursor-pointer rounded-xl bg-card p-6 text-center transition-smooth hover:scale-105 shadow-card hover:shadow-glow"
            >
              <div className={`mx-auto mb-3 h-12 w-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                <category.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold">{category.label}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Personalized Recommendations */}
      <section className="container mx-auto px-4 py-12">
        <MovieRecommendations />
      </section>

      {/* Coming Soon */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">Coming Soon</h2>
          <Button variant="ghost" className="hover:text-primary">
            View All
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies.slice(3, 7).map((movie) => (
            <MovieCard key={movie.id} {...movie} />
          ))}
        </div>
      </section>

      {/* All Movies */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">All Movies</h2>
          <Link to="/movies">
            <Button variant="ghost" className="hover:text-primary">
              See All
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-6 animate-slide-up">
          {movies.map((movie) => (
            <MovieCard key={movie.id} {...movie} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
