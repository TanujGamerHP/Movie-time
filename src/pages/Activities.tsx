import { Navbar } from "@/components/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Users } from "lucide-react";

const activities = [
  {
    id: "1",
    title: "Adventure Park Pass",
    category: "Outdoor Adventure",
    location: "Multiple Locations",
    price: "₹999",
    duration: "Full Day",
    participants: "2-10 people",
    image: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=800&h=600&fit=crop"
  },
  {
    id: "2",
    title: "Cooking Masterclass",
    category: "Workshop",
    location: "Mumbai, Delhi, Bangalore",
    price: "₹1,499",
    duration: "3 hours",
    participants: "1-20 people",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=600&fit=crop"
  },
  {
    id: "3",
    title: "Escape Room Challenge",
    category: "Gaming",
    location: "Major Cities",
    price: "₹599",
    duration: "1 hour",
    participants: "2-6 people",
    image: "https://images.unsplash.com/photo-1511882150382-421056c89033?w=800&h=600&fit=crop"
  },
  {
    id: "4",
    title: "Yoga & Meditation Retreat",
    category: "Wellness",
    location: "Goa, Rishikesh",
    price: "₹2,999",
    duration: "Full Day",
    participants: "1-30 people",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop"
  },
  {
    id: "5",
    title: "Paintball Arena",
    category: "Sports",
    location: "Noida, Pune, Hyderabad",
    price: "₹799",
    duration: "2 hours",
    participants: "6-20 people",
    image: "https://images.unsplash.com/photo-1585944173445-5ff36c1e7c1d?w=800&h=600&fit=crop"
  },
  {
    id: "6",
    title: "Stand-up Comedy Workshop",
    category: "Entertainment",
    location: "Mumbai, Delhi",
    price: "₹1,999",
    duration: "4 hours",
    participants: "5-15 people",
    image: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=800&h=600&fit=crop"
  }
];

const Activities = () => {
  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-4">Activities & Experiences</h1>
          <p className="text-muted-foreground text-lg">
            Discover unique experiences and create unforgettable memories
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {["All Activities", "Outdoor", "Indoor", "Workshops", "Sports", "Wellness", "Food & Drinks"].map((cat) => (
            <Badge
              key={cat}
              variant={cat === "All Activities" ? "default" : "secondary"}
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-smooth whitespace-nowrap"
            >
              {cat}
            </Badge>
          ))}
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {activities.map((activity) => (
            <Card key={activity.id} className="group overflow-hidden hover:shadow-glow transition-smooth cursor-pointer">
              <div className="relative overflow-hidden">
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-smooth"
                />
                <Badge className="absolute top-3 right-3 bg-background/90 text-foreground">
                  {activity.category}
                </Badge>
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-xl mb-2 group-hover:text-primary transition-smooth">
                  {activity.title}
                </h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{activity.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{activity.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span>{activity.participants}</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">{activity.price}</span>
                  <span className="text-sm text-muted-foreground">per person</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Activities;
