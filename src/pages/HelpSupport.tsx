import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { MessageCircle, Mail, Phone, HelpCircle } from "lucide-react";

const HelpSupport = () => {
  const [ticketForm, setTicketForm] = useState({
    name: "",
    email: "",
    category: "",
    subject: "",
    description: "",
  });

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Support ticket created! We'll get back to you within 24 hours.");
    setTicketForm({ name: "", email: "", category: "", subject: "", description: "" });
  };

  const faqs = [
    {
      category: "Booking",
      questions: [
        {
          q: "How do I book tickets?",
          a: "Select your movie/event, choose date and time, select seats, and proceed to payment. You'll receive a confirmation email with your booking details and QR code."
        },
        {
          q: "Can I cancel my booking?",
          a: "Yes, you can cancel bookings up to 2 hours before the show time. Cancellation charges may apply based on the venue's policy."
        },
        {
          q: "How do I get my tickets?",
          a: "After successful payment, you'll receive an email with your e-tickets. You can also access them from your profile under 'My Bookings'."
        },
      ]
    },
    {
      category: "Payment",
      questions: [
        {
          q: "What payment methods are accepted?",
          a: "We accept all major credit/debit cards, UPI, net banking, and digital wallets like Paytm, PhonePe, and Google Pay."
        },
        {
          q: "Is it safe to pay online?",
          a: "Yes, all transactions are encrypted and secured with industry-standard SSL certificates. We never store your card details."
        },
        {
          q: "When will I get my refund?",
          a: "Refunds are processed within 5-7 business days to your original payment method after cancellation approval."
        },
      ]
    },
    {
      category: "Account",
      questions: [
        {
          q: "How do I reset my password?",
          a: "Click on 'Sign In', then 'Forgot Password'. Enter your registered email and follow the instructions sent to reset your password."
        },
        {
          q: "Can I change my registered mobile number?",
          a: "Yes, go to your profile settings and update your mobile number. You'll receive an OTP for verification."
        },
        {
          q: "How do I delete my account?",
          a: "Contact our support team through the ticket system or email to request account deletion. This process may take 7-10 days."
        },
      ]
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 mt-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Help & Support</h1>
          <p className="text-muted-foreground text-lg">We're here to help you with any questions or concerns</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="pt-6">
              <MessageCircle className="w-12 h-12 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">Live Chat</h3>
              <p className="text-sm text-muted-foreground mb-4">Chat with our support team</p>
              <Button variant="outline" size="sm">Start Chat</Button>
            </CardContent>
          </Card>
          
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <Mail className="w-12 h-12 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">Email Support</h3>
              <p className="text-sm text-muted-foreground mb-4">support@bookmyshow.com</p>
              <Button variant="outline" size="sm">Send Email</Button>
            </CardContent>
          </Card>
          
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <Phone className="w-12 h-12 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">Phone Support</h3>
              <p className="text-sm text-muted-foreground mb-4">1800-123-4567 (Toll Free)</p>
              <Button variant="outline" size="sm">Call Now</Button>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="faq" className="mb-12">
          <TabsList className="grid w-full md:w-[400px] mx-auto grid-cols-2">
            <TabsTrigger value="faq">FAQs</TabsTrigger>
            <TabsTrigger value="ticket">Submit Ticket</TabsTrigger>
          </TabsList>
          
          <TabsContent value="faq" className="mt-8">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-2 mb-6">
                <HelpCircle className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
              </div>
              
              {faqs.map((category, index) => (
                <div key={index} className="mb-8">
                  <h3 className="text-xl font-semibold mb-4">{category.category}</h3>
                  <Accordion type="single" collapsible className="space-y-2">
                    {category.questions.map((item, i) => (
                      <AccordionItem key={i} value={`${index}-${i}`} className="border rounded-lg px-4">
                        <AccordionTrigger className="text-left hover:no-underline">
                          {item.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                          {item.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
              
                <Card className="mt-8 bg-muted/50">
                <CardContent className="pt-6 text-center">
                  <p className="text-muted-foreground mb-4">Didn't find what you're looking for?</p>
                  <Button onClick={() => {
                    const ticketTab = document.querySelector('[value="ticket"]') as HTMLElement;
                    ticketTab?.click();
                  }}>
                    Submit a Support Ticket
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="ticket" className="mt-8">
            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle>Submit Support Ticket</CardTitle>
                <CardDescription>Describe your issue and our team will assist you</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleTicketSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Your Name *</Label>
                      <Input
                        id="name"
                        value={ticketForm.name}
                        onChange={(e) => setTicketForm({ ...ticketForm, name: e.target.value })}
                        placeholder="Enter your name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={ticketForm.email}
                        onChange={(e) => setTicketForm({ ...ticketForm, email: e.target.value })}
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <select
                      id="category"
                      value={ticketForm.category}
                      onChange={(e) => setTicketForm({ ...ticketForm, category: e.target.value })}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      required
                    >
                      <option value="">Select category</option>
                      <option value="booking">Booking Issue</option>
                      <option value="payment">Payment Problem</option>
                      <option value="refund">Refund Request</option>
                      <option value="account">Account Related</option>
                      <option value="technical">Technical Issue</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      value={ticketForm.subject}
                      onChange={(e) => setTicketForm({ ...ticketForm, subject: e.target.value })}
                      placeholder="Brief description of your issue"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      value={ticketForm.description}
                      onChange={(e) => setTicketForm({ ...ticketForm, description: e.target.value })}
                      placeholder="Please provide detailed information about your issue..."
                      rows={6}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full">Submit Ticket</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
};

export default HelpSupport;