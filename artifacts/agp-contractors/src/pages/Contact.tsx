import { useEffect, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Phone, Mail, MapPin, Send, AlertCircle, CheckCircle2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { FaFacebook } from "react-icons/fa";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error' | 'unconfigured'>('idle');

  useEffect(() => {
    document.title = "Contact Us | AGP Contractors";
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const formspreeId = import.meta.env.VITE_FORMSPREE_ID as string | undefined;
      if (!formspreeId) {
        setSubmitStatus('unconfigured');
        setIsSubmitting(false);
        return;
      }
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setSubmitStatus('success');
        form.reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="bg-[#253252] text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-black mb-6">Contact Us</h1>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-xl text-gray-300">
            Ready to streamline your next build? Reach out to discuss your project needs and request a competitive bid.
          </p>
        </div>
      </div>

      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
            
            {/* Form Column */}
            <div className="lg:col-span-3 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-3xl font-bold text-[#253252] mb-8">Send us a message</h2>
              
              {submitStatus === 'success' && (
                <Alert className="mb-8 bg-green-50 border-green-200 text-green-800">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <AlertTitle>Success!</AlertTitle>
                  <AlertDescription>
                    Your message has been sent successfully. We'll get back to you shortly.
                  </AlertDescription>
                </Alert>
              )}

              {submitStatus === 'error' && (
                <Alert variant="destructive" className="mb-8">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>
                    There was a problem sending your message. Please try again or call us directly.
                  </AlertDescription>
                </Alert>
              )}

              {submitStatus === 'unconfigured' && (
                <Alert className="mb-8 bg-amber-50 border-amber-200 text-amber-800">
                  <AlertCircle className="h-4 w-4 text-amber-600" />
                  <AlertTitle>Form not yet configured</AlertTitle>
                  <AlertDescription>
                    The contact form requires a Formspree account to deliver submissions. Please call us at{" "}
                    <a href="tel:8646253788" className="font-semibold underline">864-625-3788</a> or email{" "}
                    <a href="mailto:agp@agpcontractors.com" className="font-semibold underline">agp@agpcontractors.com</a> directly.
                    See MIGRATION.md for setup instructions.
                  </AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input id="name" name="name" required placeholder="John Doe" className="bg-gray-50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" name="email" type="email" required placeholder="john@example.com" className="bg-gray-50" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" name="phone" type="tel" placeholder="(555) 123-4567" className="bg-gray-50" />
                </div>

                <div className="space-y-3">
                  <Label className="text-base">Services interested in</Label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100">
                    {["Siding", "Roofing", "Gutters", "Windows", "Decks/Railings/Screened Porches", "Other"].map((service) => {
                      const serviceId = `service-${service.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
                      return (
                      <div key={service} className="flex items-center space-x-2">
                        <Checkbox id={serviceId} name="services" value={service} />
                        <label
                          htmlFor={serviceId}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-700"
                        >
                          {service}
                        </label>
                      </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea 
                    id="message" 
                    name="message" 
                    placeholder="Tell us about your upcoming projects..." 
                    className="min-h-[150px] bg-gray-50" 
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-14 text-lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"} <Send className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </div>

            {/* Info Column */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-[#253252] p-8 rounded-2xl text-white shadow-xl">
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
                  Contact Information
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                      <Phone className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 font-medium mb-1">Call Us</p>
                      <a href="tel:864-625-3788" className="text-xl font-bold hover:text-primary transition-colors">
                        864-625-3788
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                      <Mail className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 font-medium mb-1">Email Us</p>
                      <a href="mailto:agp@agpcontractors.com" className="text-lg font-medium hover:text-primary transition-colors">
                        agp@agpcontractors.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                      <MapPin className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 font-medium mb-1">Office</p>
                      <p className="text-lg font-medium leading-relaxed">
                        3620 Pelham Rd.<br />
                        Suite 5-302<br />
                        Greenville, SC 29615
                      </p>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-sm text-gray-400 font-medium mb-4">Follow Us</p>
                    <a 
                      href="https://www.facebook.com/agpexteriors/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 text-white hover:text-primary transition-colors font-medium"
                    >
                      <FaFacebook className="w-6 h-6" /> Facebook
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-[#253252] mb-4">Service Areas</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Anderson", "Clemson", "Cleveland", "Conestee", "Duncan",
                    "Easley", "Fountain Inn", "Greenville", "Greer", "Landrum",
                    "Lyman", "Marietta", "Mauldin", "Moore", "Piedmont",
                    "Powdersville", "Seneca", "Simpsonville", "Slater", "Taylors",
                    "Tigerville", "Travelers Rest", "Woodruff"
                  ].map((area) => (
                    <span key={area} className="text-sm font-medium text-[#253252] bg-gray-100 px-3 py-1 rounded-full">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </Layout>
  );
}
