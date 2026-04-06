import { Shield, Award, Users, Clock, MessageCircle } from 'lucide-react';
import Header from '@/components/Header';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Footer from '@/components/Footer';

import { CONTACT } from '@/config/contact';

const About = () => {
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${CONTACT.whatsapp.number}?text=Hi, I'm interested in your products.`, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-background">
        {/* Page Header */}
        <section className="bg-primary py-8 md:py-12">
          <div className="container-custom">
            <h1 className="text-2xl md:text-3xl font-bold text-primary-foreground">About Us</h1>
            <p className="text-primary-foreground/80 mt-2">
              Your trusted computer partner in Madurai
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-12 md:py-16">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="section-title mb-6">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed">
                VH Computers has been serving the people of Madurai with genuine computers and accessories
                at competitive prices. What started as a small computer shop has grown into a trusted
                destination for desktops, laptops, printers, monitors, and PC peripherals.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
              {[
                { value: '10+', label: 'Years of Trust' },
                { value: '25,000+', label: 'Happy Customers' },
                { value: '50+', label: 'Brands Available' },
                { value: '10,000+', label: 'Products Sold' },
              ].map((stat, i) => (
                <div key={i} className="bg-card rounded-xl border border-border p-6 text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-12 md:py-16 bg-muted/50">
          <div className="container-custom">
            <h2 className="section-title text-center mb-12">Why Choose Us</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Shield,
                  title: 'Genuine Products',
                  description: 'We source directly from authorized distributors. Every product comes with original warranty.',
                },
                {
                  icon: Award,
                  title: 'Best Prices',
                  description: 'Competitive pricing with regular offers, exchange deals, and festival discounts.',
                },
                {
                  icon: Users,
                  title: 'Expert Guidance',
                  description: 'Our trained staff helps you find the perfect product for your budget and needs.',
                },
                {
                  icon: Clock,
                  title: 'After-Sales Support',
                  description: 'Reliable warranty service and product support even after your purchase.',
                },
              ].map((item, i) => (
                <div key={i} className="bg-card rounded-xl border border-border p-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Brands We Carry */}
        <section className="py-12 md:py-16">
          <div className="container-custom">
            <h2 className="section-title text-center mb-8">Brands We Carry</h2>
            <div className="flex flex-wrap justify-center gap-6 md:gap-8">
              {['HP', 'Dell', 'Lenovo', 'ASUS', 'Acer', 'Canon', 'Epson', 'LG', 'Samsung', 'Logitech', 'TP-Link', 'APC'].map((brand) => (
                <div key={brand} className="px-6 py-3 bg-card rounded-lg border border-border text-muted-foreground font-medium">
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 md:py-16 bg-primary">
          <div className="container-custom text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              Ready to Find Your Perfect Computer?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Visit our store or chat with us on WhatsApp. We're here to help you make the best choice.
            </p>
            <button onClick={handleWhatsAppClick} className="btn-whatsapp px-8 py-4 text-base">
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </button>
          </div>
        </section>

      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default About;
