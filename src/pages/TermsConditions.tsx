import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollText, Shield, CreditCard, Ticket, Ban, AlertTriangle, Scale, FileText } from "lucide-react";

const TermsConditions = () => {
  const sections = [
    {
      icon: FileText,
      title: "1. Acceptance of Terms",
      content: [
        "By accessing and using Movie Time's services, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.",
        "These terms apply to all users, including visitors, registered users, and ticket purchasers.",
        "We reserve the right to modify these terms at any time. Continued use of our services after changes constitutes acceptance of the new terms.",
        "If you disagree with any part of these terms, please discontinue use of our platform immediately."
      ]
    },
    {
      icon: Ticket,
      title: "2. Ticket Booking & Purchases",
      content: [
        "All ticket bookings are subject to availability and confirmation by the respective theater.",
        "Ticket prices displayed include applicable taxes and convenience fees unless otherwise stated.",
        "Once a booking is confirmed and payment is processed, the transaction is considered final.",
        "Users must present valid booking confirmation (digital or printed) along with a valid ID at the theater.",
        "Movie Time acts as an intermediary between users and theaters; the actual service is provided by the theater."
      ]
    },
    {
      icon: CreditCard,
      title: "3. Payment Terms",
      content: [
        "We accept various payment methods including credit cards, debit cards, UPI, net banking, and digital wallets.",
        "All payments are processed through secure, PCI-DSS compliant payment gateways.",
        "Users are responsible for ensuring sufficient funds or credit limit for transactions.",
        "In case of payment failures, any debited amount will be refunded within 5-7 business days.",
        "Promotional codes and discounts are subject to specific terms and cannot be combined unless stated."
      ]
    },
    {
      icon: Ban,
      title: "4. Cancellation & Refunds",
      content: [
        "Cancellation policies vary by theater and are displayed at the time of booking.",
        "Generally, cancellations made 2+ hours before showtime are eligible for refund minus cancellation fees.",
        "Refunds for eligible cancellations are processed within 5-7 business days to the original payment method.",
        "No refunds are provided for no-shows, late arrivals, or cancellations within 2 hours of showtime.",
        "In case of show cancellation by the theater, full refunds will be processed automatically."
      ]
    },
    {
      icon: Shield,
      title: "5. User Responsibilities",
      content: [
        "Users must provide accurate personal information during registration and booking.",
        "Account credentials must be kept confidential; users are responsible for all activities under their account.",
        "Users must not engage in fraudulent activities, multiple booking abuse, or exploitation of promotional offers.",
        "Reselling or transferring tickets for profit is strictly prohibited.",
        "Users must comply with theater rules including age restrictions for certain films."
      ]
    },
    {
      icon: AlertTriangle,
      title: "6. Prohibited Activities",
      content: [
        "Using automated systems, bots, or scripts to access our services or make bulk bookings.",
        "Attempting to bypass security measures, hack, or interfere with our platform's functionality.",
        "Creating multiple accounts to abuse promotional offers or referral programs.",
        "Posting false reviews, spam, or engaging in any form of harassment on our platform.",
        "Any activity that violates applicable laws, regulations, or third-party rights."
      ]
    },
    {
      icon: Scale,
      title: "7. Limitation of Liability",
      content: [
        "Movie Time is not liable for any direct, indirect, incidental, or consequential damages arising from service use.",
        "We do not guarantee uninterrupted or error-free service availability.",
        "Theater-related issues including show cancellations, technical problems, or service quality are the theater's responsibility.",
        "Our liability is limited to the ticket value for any valid claims.",
        "Force majeure events release us from liability for non-performance of obligations."
      ]
    },
    {
      icon: ScrollText,
      title: "8. Intellectual Property",
      content: [
        "All content on Movie Time, including logos, designs, text, and graphics, is our intellectual property.",
        "Users may not reproduce, distribute, or create derivative works without written permission.",
        "User-generated content (reviews, ratings) grants us a non-exclusive license to use such content.",
        "Third-party trademarks and content belong to their respective owners."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-50" />
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-4 px-4 py-2">
              <ScrollText className="h-4 w-4 mr-2" />
              Legal
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Terms & Conditions</h1>
            <p className="text-lg text-muted-foreground">
              Please read these terms carefully before using our services. By using Movie Time, 
              you agree to these terms and conditions.
            </p>
            <p className="text-sm text-muted-foreground/70 mt-4">
              Last updated: December 2024
            </p>
          </div>
        </div>
      </section>

      {/* Terms Content */}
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

          {/* Contact for Questions */}
          <Card className="mt-12 bg-primary/5 border-primary/20">
            <CardContent className="p-6 text-center">
              <h3 className="text-lg font-semibold mb-2">Questions About Our Terms?</h3>
              <p className="text-muted-foreground mb-4">
                If you have any questions about these Terms and Conditions, please contact us.
              </p>
              <p className="text-sm text-muted-foreground">
                Email: <span className="text-primary">legal@movietime.com</span>
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsConditions;
