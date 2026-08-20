import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Building2, Users, Gift, TrendingUp, CheckCircle } from "lucide-react";

const Corporates = () => {
  const [formData, setFormData] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    employeeCount: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Request submitted! Our corporate team will contact you within 24 hours.");
  };

  const packages = [
    {
      name: "Starter",
      price: "₹50,000",
      features: ["Up to 100 employees", "10% bulk discount", "Quarterly gift vouchers", "Basic reporting"],
    },
    {
      name: "Growth",
      price: "₹1,50,000",
      features: ["Up to 500 employees", "15% bulk discount", "Monthly gift vouchers", "Advanced analytics", "Dedicated account manager"],
    },
    {
      name: "Enterprise",
      price: "Custom",
      features: ["Unlimited employees", "20% bulk discount", "Custom voucher programs", "Priority support", "Dedicated account manager", "Custom integrations"],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 mt-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Corporate Solutions</h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Elevate employee engagement with exclusive entertainment packages, bulk bookings, and custom corporate vouchers
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardContent className="pt-6 text-center">
              <Building2 className="w-12 h-12 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">500+ Companies</h3>
              <p className="text-sm text-muted-foreground">Trust our platform</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <Users className="w-12 h-12 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">1M+ Employees</h3>
              <p className="text-sm text-muted-foreground">Using our services</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <Gift className="w-12 h-12 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">Custom Vouchers</h3>
              <p className="text-sm text-muted-foreground">Branded for your company</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-3 text-primary" />
              <h3 className="font-semibold mb-2">Up to 20% Discount</h3>
              <p className="text-sm text-muted-foreground">On bulk bookings</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="packages" className="mb-12">
          <TabsList className="grid w-full md:w-[400px] mx-auto grid-cols-2">
            <TabsTrigger value="packages">Packages</TabsTrigger>
            <TabsTrigger value="contact">Get Started</TabsTrigger>
          </TabsList>
          
          <TabsContent value="packages" className="mt-8">
            <div className="grid md:grid-cols-3 gap-6">
              {packages.map((pkg, index) => (
                <Card key={index} className={index === 1 ? "border-primary shadow-lg" : ""}>
                  <CardHeader>
                    <CardTitle>{pkg.name}</CardTitle>
                    <CardDescription>
                      <span className="text-3xl font-bold text-foreground">{pkg.price}</span>
                      {pkg.price !== "Custom" && <span className="text-muted-foreground">/year</span>}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full mt-6" variant={index === 1 ? "default" : "outline"}>
                      Choose Plan
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="contact" className="mt-8">
            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle>Request Corporate Account</CardTitle>
                <CardDescription>Fill in your details and we'll create a custom package for your organization</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name *</Label>
                      <Input
                        id="companyName"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        placeholder="Your company name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contactPerson">Contact Person *</Label>
                      <Input
                        id="contactPerson"
                        value={formData.contactPerson}
                        onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                        placeholder="Your name"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="corporate@company.com"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="employeeCount">Number of Employees</Label>
                    <Input
                      id="employeeCount"
                      type="number"
                      value={formData.employeeCount}
                      onChange={(e) => setFormData({ ...formData, employeeCount: e.target.value })}
                      placeholder="Approximate employee count"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Additional Requirements</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your specific needs..."
                      rows={4}
                    />
                  </div>

                  <Button type="submit" className="w-full">Submit Request</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card>
          <CardHeader>
            <CardTitle>Why Choose Our Corporate Program?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Employee Engagement</h3>
                <p className="text-sm text-muted-foreground">
                  Boost morale and retention with exclusive entertainment benefits and team outing packages
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Flexible Payment Options</h3>
                <p className="text-sm text-muted-foreground">
                  Monthly billing, credit terms, and customized payment schedules to fit your budget
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Branded Gift Vouchers</h3>
                <p className="text-sm text-muted-foreground">
                  Custom-branded vouchers perfect for rewards, recognition, and festival gifting
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Priority Support</h3>
                <p className="text-sm text-muted-foreground">
                  Dedicated account manager and 24/7 priority customer support for your team
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
};

export default Corporates;