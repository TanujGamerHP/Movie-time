import { Navbar } from "@/components/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Gift, Percent, CreditCard, Tag } from "lucide-react";

const offers = [
  {
    id: "1",
    title: "First Booking Offer",
    description: "Get 50% off on your first movie booking",
    discount: "50% OFF",
    code: "FIRST50",
    icon: Gift,
    validTill: "31 Dec 2024",
    terms: "Valid on first booking only. Maximum discount ₹150"
  },
  {
    id: "2",
    title: "Credit Card Bonanza",
    description: "Exclusive offers for HDFC, ICICI & SBI cards",
    discount: "Up to ₹200 OFF",
    code: "CARD200",
    icon: CreditCard,
    validTill: "31 Dec 2024",
    terms: "Valid on credit card payments only"
  },
  {
    id: "3",
    title: "Weekend Special",
    description: "Book weekend shows and save big",
    discount: "30% OFF",
    code: "WEEKEND30",
    icon: Percent,
    validTill: "Every Weekend",
    terms: "Valid on Saturday & Sunday bookings"
  },
  {
    id: "4",
    title: "Group Booking",
    description: "Book 4 or more tickets and get instant discount",
    discount: "₹100 OFF",
    code: "GROUP100",
    icon: Tag,
    validTill: "Ongoing",
    terms: "Minimum 4 tickets required"
  },
  {
    id: "5",
    title: "Student Discount",
    description: "Special offers for students",
    discount: "25% OFF",
    code: "STUDENT25",
    icon: Gift,
    validTill: "31 Dec 2024",
    terms: "Valid student ID required"
  },
  {
    id: "6",
    title: "Premium Experience",
    description: "Upgrade to premium seats at special prices",
    discount: "15% OFF",
    code: "PREMIUM15",
    icon: Percent,
    validTill: "Limited Period",
    terms: "Valid on premium & recliner seats"
  }
];

const Offers = () => {
  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-4">
            <Gift className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold">Exclusive Offers</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Save more with our special offers and promotional codes
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {offers.map((offer) => {
            const Icon = offer.icon;
            return (
              <Card key={offer.id} className="group overflow-hidden hover:shadow-glow transition-smooth">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-lg bg-gradient-accent">
                      <Icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <Badge variant="secondary" className="text-primary font-bold">
                      {offer.discount}
                    </Badge>
                  </div>
                  
                  <h3 className="font-bold text-xl mb-2 group-hover:text-primary transition-smooth">
                    {offer.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-4">
                    {offer.description}
                  </p>
                  
                  <div className="p-3 bg-secondary rounded-lg mb-4 border border-border">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Promo Code</p>
                        <p className="font-mono font-bold text-primary">{offer.code}</p>
                      </div>
                      <Button variant="outline" size="sm">Copy</Button>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <p className="flex items-center gap-2">
                      <span className="font-medium">Valid till:</span>
                      <span>{offer.validTill}</span>
                    </p>
                    <p className="text-xs">{offer.terms}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Terms & Conditions */}
        <Card className="mt-12 animate-fade-in">
          <CardContent className="p-6">
            <h3 className="font-bold text-lg mb-4">Terms & Conditions</h3>
            <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
              <li>All offers are subject to availability and may be withdrawn without prior notice</li>
              <li>Offers cannot be combined with other promotions or discounts</li>
              <li>Offer codes are case-sensitive and must be entered correctly</li>
              <li>Company reserves the right to modify terms and conditions</li>
              <li>Offers are valid only on the ShowTime platform</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Offers;
