import { useState } from "react";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Youtube, Linkedin, Bell, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/logo.png";

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const { toast } = useToast();

  const handleQuickSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast({
        title: "Email required",
        description: "Please enter your email address",
        variant: "destructive",
      });
      return;
    }

    setIsSubscribing(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        toast({
          title: "Sign in required",
          description: "Please sign in to subscribe to notifications",
          variant: "destructive",
        });
        return;
      }

      const { error } = await supabase
        .from("email_subscriptions")
        .upsert({
          user_id: user.id,
          email,
          subscribed_types: ["movie", "show", "stream", "anime"],
          is_active: true,
        }, { onConflict: "email" });

      if (error) throw error;

      toast({
        title: "Subscribed! 🎉",
        description: "You'll receive email notifications for new content",
      });
      setEmail("");
    } catch (error: any) {
      console.error("Subscription error:", error);
      toast({
        title: "Subscription failed",
        description: error.message || "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <footer className="border-t border-border bg-card/50 backdrop-blur-sm mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Movie Time Logo" className="h-10 w-10 rounded-lg" />
              <span className="text-xl font-bold">Movie Time</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4 max-w-sm">
              Your one-stop destination for booking movie tickets, events, sports, and live entertainment. Experience the best of entertainment with Movie Time.
            </p>
            
            {/* Quick Subscribe Form */}
            <div className="mb-4 p-4 bg-primary/5 rounded-lg border border-primary/10">
              <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                <Bell className="h-4 w-4 text-primary" />
                Get Notified
              </h4>
              <form onSubmit={handleQuickSubscribe} className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="text-sm h-9 bg-background/50"
                />
                <Button 
                  type="submit" 
                  size="sm" 
                  disabled={isSubscribing}
                  className="shrink-0"
                >
                  {isSubscribing ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    "Subscribe"
                  )}
                </Button>
              </form>
              <p className="text-xs text-muted-foreground mt-2">
                Get notified when new movies & shows are added
              </p>
            </div>

            <div className="flex gap-4">
              {[
                { icon: Facebook, href: "https://share.google/tUQrXLl0b78hCuCWR" },
                { icon: Twitter, href: "https://share.google/cscyDVqlcjKrCPzi0" },
                { icon: Instagram, href: "https://www.instagram.com/pvrcinemas_official?igsh=MWcyMzl0azM0MHJlNQ==" },
                { icon: Youtube, href: "https://youtube.com/@movie0x0time?si=llkgrmt3fYImSj56" },
                { icon: Linkedin, href: "#" },
              ].map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-smooth"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Movies & Events */}
          <div>
            <h3 className="font-semibold mb-4">Discover</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/movies" className="hover:text-primary transition-smooth">Movies</Link></li>
              <li><Link to="/stream" className="hover:text-primary transition-smooth">Stream</Link></li>
              <li><Link to="/events" className="hover:text-primary transition-smooth">Events</Link></li>
              <li><Link to="/plays" className="hover:text-primary transition-smooth">Plays</Link></li>
              <li><Link to="/sports" className="hover:text-primary transition-smooth">Sports</Link></li>
              <li><Link to="/activities" className="hover:text-primary transition-smooth">Activities</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/offers" className="hover:text-primary transition-smooth">Offers</Link></li>
              <li><Link to="/gift-cards" className="hover:text-primary transition-smooth">Gift Cards</Link></li>
              <li><Link to="/list-show" className="hover:text-primary transition-smooth">List Your Show</Link></li>
              <li><Link to="/corporates" className="hover:text-primary transition-smooth">Corporates</Link></li>
              <li><Link to="/help" className="hover:text-primary transition-smooth">Help & Support</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-primary transition-smooth">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-smooth">Contact Us</Link></li>
              <li><Link to="/terms" className="hover:text-primary transition-smooth">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="hover:text-primary transition-smooth">Privacy Policy</Link></li>
              <li><Link to="/refund" className="hover:text-primary transition-smooth">Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 Movie Time. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <span>🇮🇳 India</span>
              <span className="text-xs">Made with ❤️ in India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
