import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, BellOff, Mail, Check, Loader2, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { movies } from "@/data/mockData";

const contentTypes = [
  { id: "movie", label: "Movies", emoji: "🎬" },
  { id: "show", label: "TV Shows", emoji: "📺" },
  { id: "stream", label: "Live Streams", emoji: "🔴" },
  { id: "anime", label: "Anime", emoji: "🎌" },
];

export const EmailSubscription = () => {
  const [email, setEmail] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>(["movie", "show", "stream", "anime"]);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [isSendingNotification, setIsSendingNotification] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    checkSubscription();
  }, []);

  const checkSubscription = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        const { data: subscription } = await supabase
          .from("email_subscriptions")
          .select("*")
          .eq("user_id", user.id)
          .maybeSingle();

        if (subscription) {
          setEmail(subscription.email);
          setSelectedTypes(subscription.subscribed_types || []);
          setIsSubscribed(subscription.is_active);
        } else {
          setEmail(user.email || "");
        }
      }
    } catch (error) {
      console.error("Error checking subscription:", error);
    } finally {
      setIsChecking(false);
    }
  };

  const handleTypeToggle = (typeId: string) => {
    setSelectedTypes((prev) =>
      prev.includes(typeId)
        ? prev.filter((t) => t !== typeId)
        : [...prev, typeId]
    );
  };

  const handleSubscribe = async () => {
    if (!email) {
      toast({
        title: "Email required",
        description: "Please enter your email address",
        variant: "destructive",
      });
      return;
    }

    if (selectedTypes.length === 0) {
      toast({
        title: "Select content types",
        description: "Please select at least one content type to subscribe",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        toast({
          title: "Please sign in",
          description: "You need to be signed in to subscribe to notifications",
          variant: "destructive",
        });
        return;
      }

      const { error } = await supabase
        .from("email_subscriptions")
        .upsert({
          user_id: user.id,
          email,
          subscribed_types: selectedTypes,
          is_active: true,
        }, { onConflict: "email" });

      if (error) throw error;

      setIsSubscribed(true);
      toast({
        title: "Subscribed! 🎉",
        description: "You'll receive email notifications for new content",
      });
    } catch (error: any) {
      console.error("Subscription error:", error);
      toast({
        title: "Subscription failed",
        description: error.message || "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleUnsubscribe = async () => {
    setIsLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) return;

      const { error } = await supabase
        .from("email_subscriptions")
        .update({ is_active: false })
        .eq("user_id", user.id);

      if (error) throw error;

      setIsSubscribed(false);
      toast({
        title: "Unsubscribed",
        description: "You won't receive email notifications anymore",
      });
    } catch (error: any) {
      console.error("Unsubscribe error:", error);
      toast({
        title: "Error",
        description: "Failed to unsubscribe. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const sendTestNotification = async () => {
    setIsSendingNotification(true);
    try {
      // Pick a random movie from the list
      const randomMovie = movies[Math.floor(Math.random() * movies.length)];
      
      const response = await supabase.functions.invoke('send-content-notification', {
        body: {
          content: {
            content_id: `test-${randomMovie.id}-${Date.now()}`,
            title: randomMovie.title,
            content_type: "movie",
            description: randomMovie.description,
            genre: randomMovie.genre,
            language: randomMovie.language,
            release_date: randomMovie.releaseDate,
          }
        }
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      const data = response.data;
      
      if (data.skipped) {
        toast({
          title: "Notification skipped",
          description: "This content was already notified",
        });
      } else if (data.emailsSent === 0) {
        toast({
          title: "No subscribers",
          description: "No active subscribers found for movie notifications",
        });
      } else {
        toast({
          title: "Notification sent! 📧",
          description: `Email sent to ${data.emailsSent} subscriber(s) about "${randomMovie.title}"`,
        });
      }
    } catch (error: any) {
      console.error("Notification error:", error);
      toast({
        title: "Notification failed",
        description: error.message || "Failed to send notification. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSendingNotification(false);
    }
  };

  if (isChecking) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto bg-card/50 backdrop-blur border-border/50">
      <CardHeader className="text-center">
        <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          {isSubscribed ? (
            <Bell className="h-6 w-6 text-primary" />
          ) : (
            <Mail className="h-6 w-6 text-primary" />
          )}
        </div>
        <CardTitle className="text-xl">
          {isSubscribed ? "Notification Settings" : "Stay Updated!"}
        </CardTitle>
        <CardDescription>
          {isSubscribed
            ? "Manage your email notification preferences"
            : "Get notified when new movies, shows & anime are added"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isSubscribed}
            className="bg-background/50"
          />
        </div>

        <div className="space-y-3">
          <Label>Notify me about</Label>
          <div className="grid grid-cols-2 gap-2">
            {contentTypes.map((type) => (
              <label
                key={type.id}
                className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-all ${
                  selectedTypes.includes(type.id)
                    ? "border-primary bg-primary/10"
                    : "border-border/50 hover:border-border"
                }`}
              >
                <Checkbox
                  checked={selectedTypes.includes(type.id)}
                  onCheckedChange={() => handleTypeToggle(type.id)}
                />
                <span className="text-lg">{type.emoji}</span>
                <span className="text-sm font-medium">{type.label}</span>
              </label>
            ))}
          </div>
        </div>

        {isSubscribed ? (
          <div className="space-y-3">
            <div className="flex gap-2">
              <Button
                onClick={handleSubscribe}
                disabled={isLoading}
                className="flex-1"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <Check className="h-4 w-4 mr-2" />
                )}
                Update Preferences
              </Button>
              <Button
                variant="outline"
                onClick={handleUnsubscribe}
                disabled={isLoading}
              >
                <BellOff className="h-4 w-4" />
              </Button>
            </div>
            <Button
              variant="secondary"
              onClick={sendTestNotification}
              disabled={isSendingNotification}
              className="w-full"
            >
              {isSendingNotification ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Send className="h-4 w-4 mr-2" />
              )}
              Send Test Notification
            </Button>
          </div>
        ) : (
          <Button
            onClick={handleSubscribe}
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <Bell className="h-4 w-4 mr-2" />
            )}
            Subscribe to Notifications
          </Button>
        )}
      </CardContent>
    </Card>
  );
};
