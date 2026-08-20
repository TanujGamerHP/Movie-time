import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  RotateCcw, 
  Clock, 
  CreditCard, 
  AlertCircle, 
  CheckCircle, 
  XCircle,
  HelpCircle,
  Wallet,
  Calendar,
  Percent
} from "lucide-react";

const RefundPolicy = () => {
  const refundRules = [
    {
      time: "More than 4 hours before showtime",
      refund: "Full refund (minus convenience fee)",
      percentage: "95%",
      color: "text-green-500",
      icon: CheckCircle
    },
    {
      time: "2-4 hours before showtime",
      refund: "75% refund",
      percentage: "75%",
      color: "text-yellow-500",
      icon: Clock
    },
    {
      time: "30 mins - 2 hours before showtime",
      refund: "50% refund",
      percentage: "50%",
      color: "text-orange-500",
      icon: AlertCircle
    },
    {
      time: "Less than 30 mins before showtime",
      refund: "No refund",
      percentage: "0%",
      color: "text-red-500",
      icon: XCircle
    }
  ];

  const sections = [
    {
      icon: RotateCcw,
      title: "General Refund Policy",
      content: [
        "Refunds are processed based on the time of cancellation relative to the showtime.",
        "All refunds are subject to the cancellation timeline shown above.",
        "Convenience fees and booking charges are non-refundable in most cases.",
        "Refunds will be credited to the original payment method within 5-7 business days.",
        "For wallet payments, refunds are instant and credited to your Movie Time wallet."
      ]
    },
    {
      icon: Calendar,
      title: "Show Cancellation by Theater",
      content: [
        "If a show is cancelled by the theater, you will receive a 100% refund including all fees.",
        "You will be notified via email and SMS about the cancellation.",
        "Refunds for theater-cancelled shows are processed automatically within 24 hours.",
        "You may also choose to reschedule to another showtime at no extra cost.",
        "In case of partial show cancellation (technical issues), pro-rated refunds apply."
      ]
    },
    {
      icon: Wallet,
      title: "Refund Methods",
      content: [
        "Credit/Debit Cards: Refund credited to the original card within 5-7 business days.",
        "UPI: Refund to the original UPI ID within 2-3 business days.",
        "Net Banking: Refund to the bank account within 5-7 business days.",
        "Movie Time Wallet: Instant refund as wallet balance.",
        "Gift Cards: Refund as wallet balance (original gift card validity applies)."
      ]
    },
    {
      icon: Percent,
      title: "Promotional Bookings",
      content: [
        "Bookings made with promotional codes may have different refund terms.",
        "Discount amount may be forfeited upon cancellation (varies by offer).",
        "BOGO (Buy One Get One) offers: Only the paid ticket amount is refundable.",
        "Cashback offers: Credited cashback will be reversed upon cancellation.",
        "Check specific offer terms and conditions at the time of booking."
      ]
    },
    {
      icon: CreditCard,
      title: "Failed Transactions",
      content: [
        "If payment was deducted but booking failed, amount will be auto-refunded.",
        "Failed transaction refunds are processed within 5-7 business days.",
        "Check your bank statement before requesting a duplicate refund.",
        "For persistent issues, contact customer support with transaction details.",
        "Double bookings due to system errors will be refunded for duplicate tickets."
      ]
    },
    {
      icon: HelpCircle,
      title: "Special Circumstances",
      content: [
        "Medical emergencies: Contact support with documentation for consideration.",
        "Natural disasters/force majeure: Special refund policies may apply.",
        "Technical issues during booking: Full refund if booking cannot be completed.",
        "Wrong ticket booking: Contact support immediately for assistance.",
        "Each case is reviewed individually by our customer support team."
      ]
    }
  ];

  const nonRefundable = [
    "No-shows (not arriving for the booked show)",
    "Late arrivals after the movie has started",
    "Cancellations within 30 minutes of showtime",
    "Food and beverage pre-orders (once processed)",
    "Cancellations after the showtime has passed"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-50" />
        <div className="absolute bottom-10 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-4 px-4 py-2">
              <RotateCcw className="h-4 w-4 mr-2" />
              Refunds
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Refund Policy</h1>
            <p className="text-lg text-muted-foreground">
              We want you to have a great experience. If plans change, here's everything 
              you need to know about cancellations and refunds.
            </p>
            <p className="text-sm text-muted-foreground/70 mt-4">
              Last updated: December 2024
            </p>
          </div>
        </div>
      </section>

      {/* Refund Timeline */}
      <section className="py-12 border-b border-border">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl font-bold text-center mb-8">Cancellation & Refund Timeline</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {refundRules.map((rule, index) => {
              const Icon = rule.icon;
              return (
                <Card key={index} className="bg-card border-border">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-4">
                      <div className={`flex-shrink-0 ${rule.color}`}>
                        <Icon className="h-8 w-8" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground">{rule.time}</p>
                        <p className="font-semibold text-foreground">{rule.refund}</p>
                      </div>
                      <div className={`text-2xl font-bold ${rule.color}`}>
                        {rule.percentage}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Sections */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-6">
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <Card key={index} className="bg-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mt-1">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-xl font-semibold mb-4 text-foreground">{section.title}</h2>
                        <ul className="space-y-3">
                          {section.content.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Non-Refundable Items */}
          <Card className="mt-8 bg-destructive/5 border-destructive/20">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                  <XCircle className="h-5 w-5 text-destructive" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-foreground">Non-Refundable Situations</h3>
                  <ul className="space-y-2">
                    {nonRefundable.map((item, index) => (
                      <li key={index} className="flex items-start gap-3 text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* How to Request Refund */}
          <Card className="mt-8 bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4 text-center">How to Cancel & Request Refund</h3>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
                    <span className="text-xl font-bold text-primary">1</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Go to "My Bookings" in your profile
                  </p>
                </div>
                <div>
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
                    <span className="text-xl font-bold text-primary">2</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Select the booking you want to cancel
                  </p>
                </div>
                <div>
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
                    <span className="text-xl font-bold text-primary">3</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Click "Cancel Booking" and confirm
                  </p>
                </div>
              </div>
              <p className="text-center text-sm text-muted-foreground mt-6">
                Need help? Contact us at <span className="text-primary">support@movietime.com</span> or call <span className="text-primary">1800-123-4567</span>
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RefundPolicy;
