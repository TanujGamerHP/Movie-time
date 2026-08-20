import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Film, Calendar, MapPin, Upload } from "lucide-react";

const ListYourShow = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    showType: "",
    showName: "",
    organizer: "",
    contactEmail: "",
    contactPhone: "",
    venue: "",
    city: "",
    description: "",
    startDate: "",
    endDate: "",
    language: "",
    genre: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Show submission received! Our team will review and contact you within 48 hours.");
    setTimeout(() => navigate("/"), 2000);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 mt-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">List Your Show</h1>
            <p className="text-muted-foreground text-lg">
              Partner with us to showcase your events, movies, plays, and sports to millions of users
            </p>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Why List With Us?</CardTitle>
              <CardDescription>Benefits of partnering with our platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Film className="w-12 h-12 mx-auto mb-3 text-primary" />
                  <h3 className="font-semibold mb-2">Wide Reach</h3>
                  <p className="text-sm text-muted-foreground">Access to millions of active users across India</p>
                </div>
                <div className="text-center">
                  <Calendar className="w-12 h-12 mx-auto mb-3 text-primary" />
                  <h3 className="font-semibold mb-2">Easy Management</h3>
                  <p className="text-sm text-muted-foreground">Manage bookings and schedules effortlessly</p>
                </div>
                <div className="text-center">
                  <MapPin className="w-12 h-12 mx-auto mb-3 text-primary" />
                  <h3 className="font-semibold mb-2">Marketing Support</h3>
                  <p className="text-sm text-muted-foreground">Get featured promotions and marketing</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Submit Your Show</CardTitle>
              <CardDescription>Fill in the details below and our team will get back to you</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="showType">Show Type *</Label>
                    <Select value={formData.showType} onValueChange={(value) => handleChange("showType", value)} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select show type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="movie">Movie</SelectItem>
                        <SelectItem value="event">Event</SelectItem>
                        <SelectItem value="play">Play/Theatre</SelectItem>
                        <SelectItem value="sports">Sports</SelectItem>
                        <SelectItem value="concert">Concert</SelectItem>
                        <SelectItem value="comedy">Comedy Show</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="showName">Show Name *</Label>
                    <Input
                      id="showName"
                      value={formData.showName}
                      onChange={(e) => handleChange("showName", e.target.value)}
                      placeholder="Enter show name"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="organizer">Organizer Name *</Label>
                    <Input
                      id="organizer"
                      value={formData.organizer}
                      onChange={(e) => handleChange("organizer", e.target.value)}
                      placeholder="Your company/organization name"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Contact Email *</Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      value={formData.contactEmail}
                      onChange={(e) => handleChange("contactEmail", e.target.value)}
                      placeholder="your@email.com"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactPhone">Contact Phone *</Label>
                    <Input
                      id="contactPhone"
                      type="tel"
                      value={formData.contactPhone}
                      onChange={(e) => handleChange("contactPhone", e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="venue">Venue Name *</Label>
                    <Input
                      id="venue"
                      value={formData.venue}
                      onChange={(e) => handleChange("venue", e.target.value)}
                      placeholder="Theater/venue name"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      placeholder="City name"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="language">Language</Label>
                    <Input
                      id="language"
                      value={formData.language}
                      onChange={(e) => handleChange("language", e.target.value)}
                      placeholder="Hindi, English, etc."
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="genre">Genre/Category</Label>
                    <Input
                      id="genre"
                      value={formData.genre}
                      onChange={(e) => handleChange("genre", e.target.value)}
                      placeholder="Action, Drama, etc."
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date *</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => handleChange("startDate", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="endDate">End Date</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => handleChange("endDate", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Show Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleChange("description", e.target.value)}
                    placeholder="Provide a detailed description of your show..."
                    rows={5}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="poster">Show Poster/Images</Label>
                  <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                    <Upload className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Click to upload or drag and drop<br />
                      PNG, JPG up to 10MB
                    </p>
                    <Input id="poster" type="file" className="hidden" accept="image/*" multiple />
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button type="submit" className="flex-1">Submit Show for Review</Button>
                  <Button type="button" variant="outline" onClick={() => navigate("/")} className="flex-1">
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ListYourShow;