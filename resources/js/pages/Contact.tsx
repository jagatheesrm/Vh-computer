import { Phone, Mail, MapPin, Clock, MessageCircle, Send, Loader2, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import Header from '@/components/Header';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Footer from '@/components/Footer';
import { useEnquiry } from '@/hooks/useProducts';
import { toast } from 'sonner';

import { CONTACT } from '@/config/contact';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const enquiryMutation = useEnquiry();

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${CONTACT.whatsapp.number}?text=Hi, I'm interested in your products.`, '_blank');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    enquiryMutation.mutate(formData, {
      onSuccess: () => {
        setIsSubmitted(true);
        toast.success("Enquiry submitted successfully!");
        // Also open WhatsApp as fallback/convenience if desired, or just API
        // For now, let's keep the user requirement: "Success confirmation"
      },
      onError: () => {
        toast.error("Failed to submit enquiry. Please try again.");
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-background">
        {/* Page Header */}
        <section className="bg-primary py-8 md:py-12">
          <div className="container-custom">
            <h1 className="text-2xl md:text-3xl font-bold text-primary-foreground">Contact Us</h1>
            <p className="text-primary-foreground/80 mt-2">
              We're here to help. Reach out to us anytime.
            </p>
          </div>
        </section>

        <div className="container-custom py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-6">Get in Touch</h2>
                <p className="text-muted-foreground">
                  Have questions about our products? Want to know about availability or pricing?
                  Contact us via WhatsApp for instant response.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    icon: MapPin,
                    title: 'Visit Our Store',
                    content: CONTACT.address.full,
                  },
                  {
                    icon: Phone,
                    title: 'Call Us',
                    content: CONTACT.phone.display,
                    link: CONTACT.phone.link,
                  },
                  {
                    icon: Mail,
                    title: 'Email Us',
                    content: CONTACT.email.address,
                    link: CONTACT.email.link,
                  },
                  {
                    icon: Clock,
                    title: 'Business Hours',
                    content: 'Mon - Sat: 10:00 AM - 9:00 PM | Sun: 11:00 AM - 6:00 PM',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">{item.title}</h3>
                      {item.link ? (
                        <a href={item.link} className="text-muted-foreground hover:text-primary transition-colors">
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-muted-foreground text-sm">{item.content}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-whatsapp/10 border border-whatsapp/20 rounded-xl p-6 text-center">
                <MessageCircle className="w-12 h-12 text-whatsapp mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Fastest Response on WhatsApp</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Get instant replies and personalized product recommendations.
                </p>
                <button onClick={handleWhatsAppClick} className="btn-whatsapp">
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </button>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-card rounded-xl border border-border p-6 md:p-8">
                <h2 className="text-xl font-semibold text-foreground mb-6">Send us a Message</h2>

                {isSubmitted ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">Thank You!</h3>
                    <p className="text-muted-foreground">
                      Your message has been sent successfully. We will get back to you shortly.
                    </p>
                    <button
                      onClick={() => { setIsSubmitted(false); setFormData({ name: '', phone: '', message: '' }); }}
                      className="text-primary hover:underline font-medium"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Enter your phone number"
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Message
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="What product are you looking for?"
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={enquiryMutation.isPending}
                      className="w-full btn-enquire py-3 flex items-center justify-center gap-2"
                    >
                      {enquiryMutation.isPending ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Send className="w-5 h-5" />
                      )}
                      {enquiryMutation.isPending ? 'Sending...' : 'Submit Enquiry'}
                    </button>
                  </form>
                )}

                {!isSubmitted && (
                  <p className="text-center text-xs text-muted-foreground mt-4">
                    Your details are secure with us.
                  </p>
                )}
              </div>

              {/* Map Placeholder */}
              <div className="text-center">
                <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground text-sm">
                  {CONTACT.address.line1} {CONTACT.address.line2} {CONTACT.address.line3}
                </p>
                <a href={CONTACT.social.googleMap} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm font-medium mt-2 block">
                  View on Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>

      </main >

      <Footer />
      <WhatsAppFloat />
    </div >
  );
};

export default Contact;
