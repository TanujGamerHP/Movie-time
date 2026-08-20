import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Film, Users, Award, Heart, Target, Sparkles, MapPin, Calendar } from "lucide-react";
import teamTanuj from "@/assets/team-tanuj.jpg";
import teamKartik from "@/assets/team-kartik.jpg";
import teamNikhil from "@/assets/team-nikhil.jpg";

const AboutUs = () => {
  const stats = [
    { icon: Film, label: "Movies Screened", value: "10,000+" },
    { icon: Users, label: "Happy Customers", value: "5M+" },
    { icon: MapPin, label: "Cities Covered", value: "40+" },
    { icon: Calendar, label: "Years of Service", value: "10+" },
  ];

  const values = [
    {
      icon: Heart,
      title: "Passion for Cinema",
      description: "We live and breathe movies, bringing you the best theatrical experience possible."
    },
    {
      icon: Target,
      title: "Customer First",
      description: "Your satisfaction is our priority. We continuously improve based on your feedback."
    },
    {
      icon: Sparkles,
      title: "Innovation",
      description: "From seamless booking to cutting-edge technology, we're always evolving."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We partner with premium theaters to deliver world-class entertainment."
    },
  ];

  const team = [
    { name: "Tanuj Prakash", role: "Founder & CEO", image: teamTanuj },
    { name: "Kartik Chandel", role: "Head of Operations", image: teamKartik },
    { name: "Nikhil", role: "Chief Technology Officer", image: teamNikhil },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-50" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-4 px-4 py-2">
              <Film className="h-4 w-4 mr-2" />
              About Movie Time
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
              Your Gateway to Cinematic Magic
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Movie Time is India's premier movie ticket booking platform, connecting millions of movie lovers 
              with their favorite films across 40+ cities. We believe every movie deserves to be experienced 
              on the big screen.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-smooth">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{stat.value}</h3>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="outline" className="mb-4">Our Story</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                From a Simple Idea to India's Favorite Booking Platform
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2014, Movie Time started with a simple mission: to make movie ticket booking 
                  effortless and enjoyable. What began as a small startup has grown into a platform 
                  trusted by millions of Indians.
                </p>
                <p>
                  We've partnered with over 500 theaters across the country, from premium multiplexes 
                  to beloved local cinemas, ensuring that every movie lover finds their perfect seat.
                </p>
                <p>
                  Today, we're not just a booking platform – we're a community of cinema enthusiasts 
                  who believe in the magic of storytelling and the power of shared experiences.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-card">
                <img 
                  src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=450&fit=crop" 
                  alt="Cinema experience"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-card border border-border">
                <p className="text-sm text-muted-foreground">Trusted by</p>
                <p className="text-2xl font-bold text-primary">5M+ Users</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Our Values</Badge>
            <h2 className="text-3xl md:text-4xl font-bold">What Drives Us Forward</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="bg-card border-border hover:border-primary/50 transition-smooth group">
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-smooth">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Our Team</Badge>
            <h2 className="text-3xl md:text-4xl font-bold">Meet the People Behind Movie Time</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-4 overflow-hidden rounded-2xl">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full aspect-square object-cover group-hover:scale-105 transition-smooth"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
                </div>
                <h3 className="font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;
