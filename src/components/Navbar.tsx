import { Link, useNavigate } from "react-router-dom";
import { Search, User, Menu, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { User as SupabaseUser } from "@supabase/supabase-js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/hooks/use-toast";
import { CitySelector } from "./CitySelector";
import { SearchDialog } from "./SearchDialog";
import NotificationDropdown from "./NotificationDropdown";
import logo from "@/assets/logo.png";

export const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({
        title: "Error signing out",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Signed out",
        description: "You've been signed out successfully.",
      });
      navigate("/");
    }
  };
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Movie Time Logo" className="h-10 w-10 rounded-lg" />
            <span className="text-xl font-bold">Movie Time</span>
          </Link>

          {/* Search Bar */}
          <div className="hidden flex-1 max-w-xl mx-8 md:block">
            <button
              onClick={() => setSearchOpen(true)}
              className="w-full flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary border border-border hover:bg-muted transition-smooth text-left"
            >
              <Search className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground text-sm">
                Search for Movies, Events, Plays, Sports...
              </span>
            </button>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <CitySelector />
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setSearchOpen(true)}
            >
              <Search className="h-5 w-5" />
            </Button>
            
            {user && <NotificationDropdown />}
            
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="hidden md:flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>Account</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">{user.user_metadata?.full_name || "User"}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate("/profile")} className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleSignOut} className="text-destructive cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sign Out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/auth">
                <Button variant="outline" size="sm" className="hidden md:flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>Sign In</span>
                </Button>
              </Link>
            )}
            
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="hidden md:flex items-center gap-8 py-3 border-t border-border">
          <Link to="/movies" className="text-sm font-medium hover:text-primary transition-smooth">
            Movies
          </Link>
          <Link to="/stream" className="text-sm font-medium hover:text-primary transition-smooth">
            Stream
          </Link>
          <Link to="/events" className="text-sm font-medium hover:text-primary transition-smooth">
            Events
          </Link>
          <Link to="/plays" className="text-sm font-medium hover:text-primary transition-smooth">
            Plays
          </Link>
          <Link to="/sports" className="text-sm font-medium hover:text-primary transition-smooth">
            Sports
          </Link>
          <Link to="/activities" className="text-sm font-medium hover:text-primary transition-smooth">
            Activities
          </Link>
          <div className="ml-auto flex items-center gap-6">
            <Link to="/offers" className="text-sm font-medium hover:text-primary transition-smooth">
              Offers
            </Link>
            <Link to="/gift-cards" className="text-sm font-medium hover:text-primary transition-smooth">
              Gift Cards
            </Link>
            <Link to="/list-your-show" className="text-sm font-medium hover:text-primary transition-smooth">
              List Your Show
            </Link>
            <Link to="/corporates" className="text-sm font-medium hover:text-primary transition-smooth">
              Corporates
            </Link>
          </div>
        </div>
      </div>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </nav>
  );
};
