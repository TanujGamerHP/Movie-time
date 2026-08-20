import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Database, 
  Share2, 
  Lock, 
  Cookie, 
  Eye, 
  Settings, 
  UserCheck,
  Globe,
  Mail
} from "lucide-react";

const PrivacyPolicy = () => {
  const sections = [
    {
      icon: Database,
      title: "1. Information We Collect",
      content: [
        {
          subtitle: "Personal Information",
          items: [
            "Name, email address, phone number, and date of birth during registration",
            "Billing address and payment information for transactions",
            "Government ID details when required for age verification"
          ]
        },
        {
          subtitle: "Usage Information",
          items: [
            "Browsing history, search queries, and movie preferences on our platform",
            "Device information including IP address, browser type, and operating system",
            "Location data when you enable location services for nearby theaters"
          ]
        }
      ]
    },
    {
      icon: Eye,
      title: "2. How We Use Your Information",
      content: [
        {
          subtitle: "Service Delivery",
          items: [
            "Processing ticket bookings and sending confirmation details",
            "Providing customer support and responding to inquiries",
            "Personalizing your experience with movie recommendations"
          ]
        },
        {
          subtitle: "Communication",
          items: [
            "Sending booking confirmations, reminders, and updates",
            "Marketing communications (with your consent)",
            "Important service announcements and policy updates"
          ]
        }
      ]
    },
    {
      icon: Share2,
      title: "3. Information Sharing",
      content: [
        {
          subtitle: "We may share your information with:",
          items: [
            "Theater partners to fulfill your bookings and provide services",
            "Payment processors to complete secure transactions",
            "Analytics providers to improve our services (anonymized data)",
            "Legal authorities when required by law or to protect our rights"
          ]
        },
        {
          subtitle: "We never:",
          items: [
            "Sell your personal information to third parties",
            "Share your data for purposes unrelated to our services",
            "Provide your information to advertisers without consent"
          ]
        }
      ]
    },
    {
      icon: Lock,
      title: "4. Data Security",
      content: [
        {
          subtitle: "Security Measures",
          items: [
            "Industry-standard SSL/TLS encryption for all data transmission",
            "PCI-DSS compliance for payment card data handling",
            "Regular security audits and vulnerability assessments",
            "Secure data centers with access controls and monitoring"
          ]
        },
        {
          subtitle: "Your Responsibility",
          items: [
            "Keep your account credentials confidential",
            "Use strong, unique passwords for your account",
            "Report any suspicious account activity immediately"
          ]
        }
      ]
    },
    {
      icon: Cookie,
      title: "5. Cookies & Tracking",
      content: [
        {
          subtitle: "Types of Cookies We Use",
          items: [
            "Essential cookies: Required for basic site functionality",
            "Analytics cookies: Help us understand how you use our platform",
            "Preference cookies: Remember your settings and preferences",
            "Marketing cookies: Deliver relevant advertisements (with consent)"
          ]
        },
        {
          subtitle: "Managing Cookies",
          items: [
            "You can control cookies through your browser settings",
            "Disabling certain cookies may affect site functionality",
            "We respect Do Not Track browser signals"
          ]
        }
      ]
    },
    {
      icon: UserCheck,
      title: "6. Your Rights",
      content: [
        {
          subtitle: "You have the right to:",
          items: [
            "Access: Request a copy of your personal data we hold",
            "Correction: Update or correct inaccurate information",
            "Deletion: Request deletion of your personal data",
            "Portability: Receive your data in a portable format",
            "Opt-out: Unsubscribe from marketing communications"
          ]
        },
        {
          subtitle: "How to Exercise Your Rights",
          items: [
            "Access your account settings to update preferences",
            "Contact our privacy team at privacy@movietime.com",
            "We will respond to requests within 30 days"
          ]
        }
      ]
    },
    {
      icon: Globe,
      title: "7. Data Retention & Transfer",
      content: [
        {
          subtitle: "Retention Period",
          items: [
            "Active account data: Retained while your account is active",
            "Transaction records: Retained for 7 years for legal compliance",
            "Inactive accounts: Data deleted after 2 years of inactivity"
          ]
        },
        {
          subtitle: "International Transfers",
          items: [
            "Your data may be processed in countries where our servers are located",
            "We ensure adequate data protection measures for all transfers",
            "We comply with applicable data protection regulations"
          ]
        }
      ]
    },
    {
      icon: Settings,
      title: "8. Policy Updates",
      content: [
        {
          subtitle: "Changes to This Policy",
          items: [
            "We may update this policy periodically to reflect changes in our practices",
            "Significant changes will be notified via email or platform notification",
            "Continued use after updates constitutes acceptance of the revised policy",
            "We encourage you to review this policy regularly"
          ]
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-50" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-4 px-4 py-2">
              <Shield className="h-4 w-4 mr-2" />
              Privacy
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Privacy Policy</h1>
            <p className="text-lg text-muted-foreground">
              Your privacy matters to us. This policy explains how we collect, use, and protect 
              your personal information when you use Movie Time.
            </p>
            <p className="text-sm text-muted-foreground/70 mt-4">
              Effective Date: December 2024 | Last Updated: December 2024
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Quick Summary */}
          <Card className="mb-8 bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Privacy at a Glance
              </h3>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-start gap-2">
                  <span className="text-primary">✓</span>
                  <span className="text-muted-foreground">We encrypt all sensitive data</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-primary">✓</span>
                  <span className="text-muted-foreground">We never sell your data</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-primary">✓</span>
                  <span className="text-muted-foreground">You control your preferences</span>
                </div>
              </div>
            </CardContent>
          </Card>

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
                        <div className="space-y-4">
                          {section.content.map((subsection, idx) => (
                            <div key={idx}>
                              <h4 className="font-medium text-foreground mb-2">{subsection.subtitle}</h4>
                              <ul className="space-y-2">
                                {subsection.items.map((item, itemIdx) => (
                                  <li key={itemIdx} className="flex items-start gap-3 text-muted-foreground text-sm">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Contact */}
          <Card className="mt-12 bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Contact Our Privacy Team</h3>
                  <p className="text-muted-foreground mb-3">
                    For any privacy-related questions or to exercise your rights, contact us:
                  </p>
                  <p className="text-sm">
                    Email: <span className="text-primary">privacy@movietime.com</span><br />
                    Data Protection Officer: <span className="text-primary">dpo@movietime.com</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
