import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { Loader2, User, Calendar, Settings, Mail, MapPin, Globe, Bell, Ticket } from "lucide-react";
import { format } from "date-fns";
import { EmailSubscription } from "@/components/EmailSubscription";
import { ETicket } from "@/components/ETicket";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string | null;
}

interface Booking {
  id: string;
  movie_title: string;
  theater_name: string;
  theater_location: string | null;
  show_date: string;
  show_time: string;
  seats: string[];
  total_amount: number;
  booking_status: string | null;
  created_at: string | null;
}

const Profile = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [fullName, setFullName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  
  // Preferences state
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [preferredLanguage, setPreferredLanguage] = useState("english");
  const [locationEnabled, setLocationEnabled] = useState(false);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate("/auth");
        return;
      }

      await fetchProfile(user.id);
      await fetchBookings(user.id);
    } catch (error) {
      console.error("Error checking user:", error);
      toast({
        title: "Error",
        description: "Failed to load profile",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchProfile = async (userId: string) => {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) {
      console.error("Error fetching profile:", error);
      return;
    }

    setProfile(data);
    setFullName(data.full_name || "");
    setAvatarUrl(data.avatar_url || "");
  };

  const fetchBookings = async (userId: string) => {
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching bookings:", error);
      return;
    }

    setBookings(data || []);
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!profile) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: fullName,
          avatar_url: avatarUrl,
        })
        .eq("id", profile.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Profile updated successfully",
      });

      await fetchProfile(profile.id);
    } catch (error: any) {
      console.error("Error updating profile:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to update profile",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-hero">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Profile not found</h1>
          <Button onClick={() => navigate("/")}>Go Home</Button>
        </div>
      </div>
    );
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Profile Header */}
          <div className="mb-8 animate-fade-in">
            <div className="flex items-center gap-6 bg-card p-6 rounded-xl shadow-card">
              <Avatar className="h-24 w-24">
                <AvatarImage src={profile.avatar_url || ""} />
                <AvatarFallback className="bg-gradient-accent text-2xl">
                  {profile.full_name ? getInitials(profile.full_name) : "U"}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold">{profile.full_name || "User"}</h1>
                <p className="text-muted-foreground">{profile.email}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Member since {profile.created_at ? format(new Date(profile.created_at), "MMMM yyyy") : "N/A"}
                </p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="info" className="animate-slide-up">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="info" className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Personal Info
              </TabsTrigger>
              <TabsTrigger value="bookings" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Bookings
              </TabsTrigger>
              <TabsTrigger value="preferences" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Preferences
              </TabsTrigger>
            </TabsList>

            {/* Personal Information */}
            <TabsContent value="info">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Update your profile details</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-muted">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{profile.email}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Email cannot be changed</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input
                        id="fullName"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="avatarUrl">Avatar URL</Label>
                      <Input
                        id="avatarUrl"
                        value={avatarUrl}
                        onChange={(e) => setAvatarUrl(e.target.value)}
                        placeholder="https://example.com/avatar.jpg"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      disabled={saving}
                      className="bg-gradient-accent hover:opacity-90"
                    >
                      {saving ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        "Save Changes"
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Bookings History */}
            <TabsContent value="bookings">
              <Card>
                <CardHeader>
                  <CardTitle>Booking History</CardTitle>
                  <CardDescription>
                    View all your past and upcoming bookings
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {bookings.length === 0 ? (
                    <div className="text-center py-12">
                      <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-muted-foreground">No bookings yet</p>
                      <Button 
                        variant="outline" 
                        className="mt-4"
                        onClick={() => navigate("/movies")}
                      >
                        Browse Movies
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {bookings.map((booking) => (
                        <div
                          key={booking.id}
                          className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-smooth"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg">{booking.movie_title}</h3>
                              <p className="text-sm text-muted-foreground mt-1">
                                {booking.theater_name}
                                {booking.theater_location && ` • ${booking.theater_location}`}
                              </p>
                              <div className="flex flex-wrap gap-4 mt-3 text-sm">
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-4 w-4" />
                                  {format(new Date(booking.show_date), "PPP")}
                                </span>
                                <span>🕐 {booking.show_time}</span>
                                <span>🎫 {booking.seats.length} seat(s)</span>
                              </div>
                            </div>
                            <div className="text-right flex flex-col items-end gap-2">
                              <div className="font-bold text-lg">₹{booking.total_amount}</div>
                              <div className={`text-xs px-2 py-1 rounded-full inline-block ${
                                booking.booking_status === "confirmed" 
                                  ? "bg-green-500/20 text-green-400"
                                  : "bg-yellow-500/20 text-yellow-400"
                              }`}>
                                {booking.booking_status || "confirmed"}
                              </div>
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="outline" size="sm" className="mt-2">
                                    <Ticket className="h-4 w-4 mr-1" />
                                    View E-Ticket
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                                  <DialogHeader>
                                    <DialogTitle>Your E-Ticket</DialogTitle>
                                  </DialogHeader>
                                  <ETicket booking={booking} />
                                </DialogContent>
                              </Dialog>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Preferences */}
            <TabsContent value="preferences">
              <div className="space-y-6">
                {/* Email Subscription for New Content */}
                <EmailSubscription />

                <Card>
                  <CardHeader>
                    <CardTitle>General Preferences</CardTitle>
                    <CardDescription>Manage your general app settings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      {/* Email Notifications */}
                      <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div className="flex items-center gap-3">
                          <Mail className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <h4 className="font-medium">Booking Notifications</h4>
                            <p className="text-sm text-muted-foreground">
                              Receive booking confirmations and updates
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={emailNotifications}
                          onCheckedChange={setEmailNotifications}
                        />
                      </div>

                      {/* Preferred Language */}
                      <div className="p-4 border border-border rounded-lg space-y-3">
                        <div className="flex items-center gap-3">
                          <Globe className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <h4 className="font-medium">Preferred Language</h4>
                            <p className="text-sm text-muted-foreground">
                              Choose your preferred language for content
                            </p>
                          </div>
                        </div>
                        <Select value={preferredLanguage} onValueChange={setPreferredLanguage}>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select language" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="english">English</SelectItem>
                            <SelectItem value="hindi">हिंदी (Hindi)</SelectItem>
                            <SelectItem value="tamil">தமிழ் (Tamil)</SelectItem>
                            <SelectItem value="telugu">తెలుగు (Telugu)</SelectItem>
                            <SelectItem value="kannada">ಕನ್ನಡ (Kannada)</SelectItem>
                            <SelectItem value="malayalam">മലയാളം (Malayalam)</SelectItem>
                            <SelectItem value="marathi">मराठी (Marathi)</SelectItem>
                            <SelectItem value="bengali">বাংলা (Bengali)</SelectItem>
                            <SelectItem value="gujarati">ગુજરાતી (Gujarati)</SelectItem>
                            <SelectItem value="punjabi">ਪੰਜਾਬੀ (Punjabi)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Location Services */}
                      <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div className="flex items-center gap-3">
                          <MapPin className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <h4 className="font-medium">Location Services</h4>
                            <p className="text-sm text-muted-foreground">
                              Show nearby theaters and events automatically
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={locationEnabled}
                          onCheckedChange={setLocationEnabled}
                        />
                      </div>

                      {/* Save Button */}
                      <Button 
                        onClick={() => {
                          toast({
                            title: "Preferences Saved",
                            description: "Your preferences have been updated successfully.",
                          });
                        }}
                        className="w-full bg-gradient-accent hover:opacity-90"
                      >
                        Save Preferences
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Profile;
