import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Gift, Heart, Star, Sparkles } from "lucide-react";
import { useState } from "react";

const giftCardDesigns = [
  { id: "1", name: "Classic", color: "from-red-500 to-pink-500", icon: Gift },
  { id: "2", name: "Love", color: "from-pink-500 to-rose-500", icon: Heart },
  { id: "3", name: "Premium", color: "from-purple-500 to-indigo-500", icon: Star },
  { id: "4", name: "Celebration", color: "from-yellow-500 to-orange-500", icon: Sparkles },
];

const amounts = [500, 1000, 2000, 5000];

const GiftCards = () => {
  const [selectedAmount, setSelectedAmount] = useState(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [selectedDesign, setSelectedDesign] = useState("1");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [message, setMessage] = useState("");

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-12 text-center animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Gift className="h-10 w-10 text-primary" />
            <h1 className="text-4xl font-bold">Gift Cards</h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Share the joy of entertainment! Buy gift cards for your loved ones and let them choose their perfect movie experience
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Gift Card Creator */}
          <Card className="animate-slide-up">
            <CardHeader>
              <CardTitle>Create Your Gift Card</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Amount Selection */}
              <div className="space-y-3">
                <Label>Select Amount</Label>
                <div className="grid grid-cols-2 gap-3">
                  {amounts.map((amount) => (
                    <Button
                      key={amount}
                      variant={selectedAmount === amount ? "default" : "outline"}
                      onClick={() => {
                        setSelectedAmount(amount);
                        setCustomAmount("");
                      }}
                      className="h-12"
                    >
                      ₹{amount}
                    </Button>
                  ))}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="custom">Custom Amount</Label>
                  <Input
                    id="custom"
                    type="number"
                    placeholder="Enter custom amount (min ₹100)"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount(0);
                    }}
                  />
                </div>
              </div>

              {/* Design Selection */}
              <div className="space-y-3">
                <Label>Choose Design</Label>
                <div className="grid grid-cols-2 gap-3">
                  {giftCardDesigns.map((design) => {
                    const Icon = design.icon;
                    return (
                      <button
                        key={design.id}
                        onClick={() => setSelectedDesign(design.id)}
                        className={`p-4 rounded-lg bg-gradient-to-br ${design.color} hover:scale-105 transition-smooth relative ${
                          selectedDesign === design.id ? "ring-4 ring-primary" : ""
                        }`}
                      >
                        <Icon className="h-8 w-8 text-white mx-auto mb-2" />
                        <p className="text-white font-medium text-sm">{design.name}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Recipient Details */}
              <div className="space-y-3">
                <Label htmlFor="email">Recipient Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="recipient@example.com"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                />
              </div>

              {/* Personal Message */}
              <div className="space-y-3">
                <Label htmlFor="message">Personal Message (Optional)</Label>
                <textarea
                  id="message"
                  className="w-full min-h-[100px] p-3 rounded-lg bg-secondary border border-border text-foreground resize-none"
                  placeholder="Write a heartfelt message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={200}
                />
                <p className="text-xs text-muted-foreground text-right">
                  {message.length}/200
                </p>
              </div>

              <Button className="w-full bg-gradient-accent hover:opacity-90 h-12 text-lg">
                Purchase Gift Card
              </Button>
            </CardContent>
          </Card>

          {/* Preview & Info */}
          <div className="space-y-6 animate-slide-up">
            {/* Gift Card Preview */}
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle>Gift Card Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className={`relative aspect-[1.6/1] rounded-xl bg-gradient-to-br ${
                    giftCardDesigns.find((d) => d.id === selectedDesign)?.color
                  } p-6 flex flex-col justify-between`}
                >
                  <div>
                    <h3 className="text-white font-bold text-2xl mb-2">ShowTime Gift Card</h3>
                    <p className="text-white/90 text-sm">The perfect gift for movie lovers</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                    <p className="text-white/80 text-sm mb-1">Value</p>
                    <p className="text-white font-bold text-3xl">
                      ₹{customAmount || selectedAmount}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card>
              <CardHeader>
                <CardTitle>Gift Card Benefits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "Valid for 1 year from date of purchase",
                  "Can be used for movies, events, and activities",
                  "No additional processing fees",
                  "Instant email delivery",
                  "Redeemable across all partner theaters",
                  "No expiry on unused balance"
                ].map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Badge variant="secondary" className="mt-1 shrink-0">✓</Badge>
                    <p className="text-sm text-muted-foreground">{benefit}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* How it Works */}
            <Card>
              <CardHeader>
                <CardTitle>How It Works</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { step: "1", title: "Purchase", desc: "Select amount and design" },
                  { step: "2", title: "Send", desc: "Email sent instantly to recipient" },
                  { step: "3", title: "Redeem", desc: "Use code at checkout" },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-accent flex items-center justify-center text-primary-foreground font-bold shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GiftCards;
