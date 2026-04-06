import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Truck, BadgeCheck, MessageCircle } from 'lucide-react';
import Header from '@/components/Header';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import ProductCard from '@/components/ProductCard';
import CategoryHero from '@/components/CategoryHero';
import ChildCategoryShowcase from '@/components/ChildCategoryShowcase';
import { useProducts, Product, useCategories } from '@/hooks/useProducts';
import TestimonialsSection from '@/components/TestimonialsSection';
import Footer from '@/components/Footer';

import { CONTACT } from '@/config/contact';

const Index = () => {
  const { data: featuredProducts } = useProducts({ featured: true });

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${CONTACT.whatsapp.number}?text=Hi, I'm interested in your products.`, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <CategoryHero />

        {/* Child Category Showcase */}
        <ChildCategoryShowcase />

        {/* Trust Badges */}
        <section className="bg-card border-b border-border py-6">
          <div className="container-custom">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Shield, text: 'Genuine Products' },
                { icon: Truck, text: 'Fast Delivery' },
                { icon: BadgeCheck, text: 'Warranty Support' },
                { icon: MessageCircle, text: '24/7 WhatsApp Support' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Featured Products */}
        {featuredProducts && featuredProducts.length > 0 && (
          <section className="py-12 md:py-16 bg-muted/30">
            <div className="container-custom">
              <div className="flex items-center justify-between mb-8">
                <h2 className="section-title mb-0">Featured Products</h2>
                <Link to="/products" className="btn-secondary text-xs sm:text-sm px-4 py-2 flex items-center gap-2">
                  View All <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map((product: Product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    slug={product.slug}
                    name={product.name}
                    price={product.price}
                    mrpPrice={product.mrp_price}
                    offerPrice={product.offer_price}
                    offerPercentage={product.offer_percentage}
                    isOfferActive={product.is_offer_active}
                    finalPrice={product.final_price}
                    image={product.image}
                    category={product.categoryRelationship?.name || product.category}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Testimonials */}
        <TestimonialsSection />

        {/* CTA Banner */}
        <section className="py-12 md:py-16 bg-primary">
          <div className="container-custom text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              Can't find what you're looking for?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Contact us on WhatsApp and we'll help you find the perfect computer solution at the best price.
            </p>
            <button onClick={handleWhatsAppClick} className="btn-whatsapp px-8 py-4 text-base">
              <MessageCircle className="w-5 h-5" />
              Chat with Us Now
            </button>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-12 md:py-16 bg-card">
          <div className="container-custom">
            <h2 className="section-title text-center mb-12">Why Choose VH Computers?</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Genuine Products',
                  description: 'We only sell 100% genuine products with original manufacturer warranty.',
                  icon: Shield,
                },
                {
                  title: 'Best Prices',
                  description: 'Competitive pricing with regular offers and exchange options available.',
                  icon: BadgeCheck,
                },
                {
                  title: 'Expert Support',
                  description: 'Our trained staff helps you choose the right product for your needs.',
                  icon: MessageCircle,
                },
              ].map((item, i) => (
                <div key={i} className="text-center p-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main >
      <Footer />
      <WhatsAppFloat />
    </div >
  );
};

export default Index;
