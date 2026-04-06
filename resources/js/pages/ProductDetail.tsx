import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProduct, useProducts, Product } from '@/hooks/useProducts';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Thumbs, Pagination } from 'swiper/modules';
import {
  ArrowLeft,
  MessageCircle,
  Phone,
  CheckCircle,
  Package,
  ShoppingBag,
  CreditCard,
  ChevronRight,
  Truck,
  RotateCcw,

  // ✅ Terms & Conditions icons
  Wrench,
  Box,
  Clock,
  ShieldCheck,
  Ban,
  PackageCheck,
  FileCheck,
} from 'lucide-react';


import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CONTACT } from '@/config/contact';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import 'swiper/css/pagination';

const ProductDetail = () => {
  const { slug } = useParams();
  const { data: product, isLoading } = useProduct(slug || '');
  const { data: allProducts } = useProducts();
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center text-center p-4">
          <div>
            <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
            <Link to="/" className="text-primary hover:underline flex items-center justify-center gap-2">
              <ArrowLeft size={20} /> Back to Home
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const handleEnquire = () => {
    const priceText = product.price_type === 'contact' ? 'Contact for Price' : `₹${(product.final_price || product.mrp_price || product.price).toLocaleString('en-IN')}`;
    const message = `Hi, I'm interested in ${product.name} (${priceText}). Please share more details.`;
    window.open(`https://wa.me/${CONTACT.whatsapp.number}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleContactStore = () => {
    window.open(CONTACT.phone.link, '_self');
  };

  // Filter related products
  const relatedProducts = allProducts
    ? allProducts.filter((p: Product) => {
      const pCat = p.categoryRelationship?.name || p.category;
      const currentCat = product.categoryRelationship?.name || product.category;
      return pCat === currentCat && p.id !== product.id;
    }).slice(0, 4)
    : [];

  const isOutOfStock = product.stock_status === 'out_of_stock';
  const isContactPrice = product.price_type === 'contact';

  const mainImage = product.image;
  const galleryImages = product.images ? product.images.map(img => img.image_path) : [];
  const allImages = [mainImage, ...galleryImages].filter(Boolean);

  const getImageUrl = (path: string) => {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    return path.includes('/') ? `/storage/${path}` : `/storage/products/${path}`;
  };

  // Specifications
  // Safe checks for object entries
  const getSpecs = () => {
    try {
      if (!product.specifications || typeof product.specifications !== 'object') return [];
      return Object.entries(product.specifications).map(([key, value]) => ({ key, value }));
    } catch (e) {
      return [];
    }
  };

  const specs = getSpecs();

  return (
    <div className="min-h-screen flex flex-col bg-white text-foreground font-sans">
      <Header />

      <main className="flex-1 pb-24 lg:pb-16">
        {/* Breadcrumb */}
        <div className="container-custom py-4 text-xs font-medium text-muted-foreground flex items-center gap-2 uppercase tracking-wide flex-wrap">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight size={14} />
          <Link to="/products" className="hover:text-primary transition-colors">Products</Link>
          {/* Dynamic category breadcrumb */}
          {product.categoryRelationship?.parent?.parent && (
            <>
              <ChevronRight size={14} />
              <Link to={`/category/${product.categoryRelationship.parent.parent.slug}`} className="hover:text-primary transition-colors">
                {product.categoryRelationship.parent.parent.name}
              </Link>
            </>
          )}
          {product.categoryRelationship?.parent && (
            <>
              <ChevronRight size={14} />
              <Link to={`/category/${product.categoryRelationship.parent.slug}`} className="hover:text-primary transition-colors">
                {product.categoryRelationship.parent.name}
              </Link>
            </>
          )}
          {product.categoryRelationship && (
            <>
              <ChevronRight size={14} />
              <Link to={`/category/${product.categoryRelationship.slug}`} className="hover:text-primary transition-colors">
                {product.categoryRelationship.name}
              </Link>
            </>
          )}
          <ChevronRight size={14} />
          <span className="text-foreground truncate max-w-[200px]">{product.name}</span>
        </div>

        <div className="container-custom mt-2 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

            {/* LEFT COLUMN: IMAGE GALLERY */}
            <div className="lg:col-span-5 space-y-8">
              <div className="aspect-square bg-white rounded-xl overflow-hidden relative group border border-slate-100 shadow-sm">
                {allImages.length > 0 ? (
                  <Swiper
                    spaceBetween={0}
                    navigation={{
                      nextEl: '.swiper-button-next-custom',
                      prevEl: '.swiper-button-prev-custom',
                    }}
                    pagination={{ clickable: true }}
                    thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                    modules={[Navigation, Thumbs, Pagination]}
                    className="h-full w-full"
                  >
                    {allImages.map((img, index) => (
                      <SwiperSlide key={index} className="flex items-center justify-center p-4 bg-white">
                        <img
                          src={getImageUrl(img)}
                          alt={`${product.name} - View ${index + 1}`}
                          className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-500"
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground bg-secondary/10">
                    <Package size={48} className="opacity-20" />
                  </div>
                )}

                {/* Custom Navigation Buttons (Match Kamban Style) */}
                {allImages.length > 0 && (
                  <>
                    <button className="swiper-button-prev-custom absolute top-1/2 left-3 z-10 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white backdrop-blur-sm rounded-full shadow-md flex items-center justify-center text-slate-700 hover:text-primary transition-all duration-300 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 disabled:opacity-0 cursor-pointer">
                      <ChevronRight className="rotate-180 w-5 h-5" />
                    </button>
                    <button className="swiper-button-next-custom absolute top-1/2 right-3 z-10 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white backdrop-blur-sm rounded-full shadow-md flex items-center justify-center text-slate-700 hover:text-primary transition-all duration-300 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 disabled:opacity-0 cursor-pointer">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {allImages.length > 1 && (
                <Swiper
                  onSwiper={setThumbsSwiper}
                  spaceBetween={12}
                  slidesPerView={4}
                  freeMode={true}
                  watchSlidesProgress={true}
                  modules={[Navigation, Thumbs]}
                  className="w-full"
                >
                  {allImages.map((img, index) => (
                    <SwiperSlide key={index} className="cursor-pointer rounded-lg border border-transparent hover:border-primary/40 overflow-hidden aspect-square [&.swiper-slide-thumb-active]:border-primary [&.swiper-slide-thumb-active]:ring-1 [&.swiper-slide-thumb-active]:ring-primary/20 transition-all">
                      <img
                        src={getImageUrl(img)}
                        alt="Thumbnail"
                        className="w-full h-full object-contain p-1 bg-white"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              )}
            </div>

            {/* RIGHT COLUMN: INFO & DETAILS */}
            <div className="lg:col-span-7 flex flex-col pt-2">

              <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 leading-tight mb-3">
                {product.name}
              </h1>

              {/* Price Section - E-commerce Style */}
              {(isContactPrice || product.final_price || product.mrp_price || (product.price && product.price > 0)) && (
                <div className="mb-4">
                  {isContactPrice ? (
                    /* Contact for Price Mode */
                    <div className="flex items-center gap-3">
                      <span className="text-2xl lg:text-3xl font-bold text-primary">
                        Contact for Price
                      </span>
                    </div>
                  ) : product.is_offer_active && product.offer_price ? (
                    /* Offer Active: Show offer price with badge, percentage, and strikethrough MRP */
                    <div className="space-y-2">
                      {/* Red Pill Badge */}
                      <span className="inline-block bg-red-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                        Offer Price
                      </span>

                      {/* Offer Price - Large Red */}
                      <div className="text-3xl lg:text-4xl font-bold text-red-500">
                        ₹{product.offer_price.toLocaleString('en-IN')}
                      </div>

                      {/* Percentage Off + MRP Strikethrough */}
                      <div className="flex items-center gap-2 text-slate-500">
                        {product.offer_percentage && product.offer_percentage > 0 && (
                          <span className="text-sm">({product.offer_percentage}% off)</span>
                        )}
                        {product.mrp_price && (
                          <span className="text-sm line-through">
                            ₹{product.mrp_price.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    </div>
                  ) : (
                    /* Offer Inactive: Show only MRP price */
                    <div className="flex items-baseline gap-3">
                      <span className="text-2xl lg:text-3xl font-bold text-primary">
                        {product.mrp_price || product.price ? `₹${(product.mrp_price || product.price || 0).toLocaleString('en-IN')}` : 'N/A'}
                      </span>

                    </div>
                  )}
                  <div>

                    {/* Inc of all taxes - Hide if contact price */}
                    {!isContactPrice && (
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        (Inc. of all taxes)
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Short Highlights (One-liner) */}
              {product.short_description && (
                <p className="text-slate-600 text-base leading-relaxed mb-6">
                  {product.short_description}
                </p>
              )}

              {/* EMI / Offer Badge - Static for now */}
              {/* EMI / Offer Badge */}
              {product.emi_available && (
                <div className="mb-8 p-3 bg-primary/5 rounded-lg border border-primary/10 flex items-start gap-3">
                  <CreditCard className="text-primary shrink-0 mt-0.5" size={20} />
                  <div>
                    <h4 className="font-semibold text-sm text-primary">Easy EMI Options</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">Flexible payment plans available in-store.</p>
                  </div>
                </div>
              )}

              {/* Desktop CTAs */}
              <div className="hidden lg:flex flex-col sm:flex-row gap-4 mb-8">
                <button
                  onClick={handleEnquire}
                  disabled={isOutOfStock}
                  className={`flex-1 font-bold py-3.5 px-6 rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 ${isOutOfStock
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
                    : 'bg-primary hover:bg-primary/90 text-primary-foreground hover:shadow'
                    }`}
                >
                  {isOutOfStock ? (
                    <>
                      <Ban size={20} />
                      Out of Stock
                    </>
                  ) : (
                    <>
                      <MessageCircle size={20} />
                      Enquire on WhatsApp
                    </>
                  )}
                </button>
                <button
                  onClick={handleContactStore}
                  disabled={isOutOfStock}
                  className={`flex-1 border font-semibold py-3.5 px-6 rounded-lg transition-all flex items-center justify-center gap-2 ${isOutOfStock
                    ? 'bg-slate-50 border-slate-200 text-slate-300 cursor-not-allowed'
                    : 'bg-white border-slate-300 hover:bg-slate-50 text-slate-700'
                    }`}
                >
                  <ShoppingBag size={20} />
                  Contact Store
                </button>
              </div>

              {/* Metadata Row */}
              <div className="flex flex-wrap gap-x-10 gap-y-2 text-sm text-slate-500 border-b pb-6 mb-6">

                <div className="flex gap-2">
                  <span className="font-semibold text-slate-900">Category:</span>
                  <span>{product.categoryRelationship?.name || 'Electronics'}</span>
                </div>

                <div className={`flex gap-2 items-center font-semibold ${isOutOfStock ? 'text-red-500' : 'text-green-600'
                  }`}>
                  {isOutOfStock ? <Ban size={14} /> : <CheckCircle size={14} />}
                  {isOutOfStock ? 'Out of Stock' : 'In Stock'}
                </div>

              </div>
            </div>







          </div>
        </div>

        {/* SPECIFICATIONS & TABS */}
        {/* Desktop View: Tabs */}
        <div className="hidden lg:block mb-16 container-custom">
          <Tabs defaultValue="specs" className="w-full">
            <TabsList className="w-full justify-start border-b border-gray-200 bg-transparent h-auto p-0 mb-8 rounded-none space-x-8">
              <TabsTrigger
                value="specs"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent px-0 py-3 text-sm font-bold uppercase tracking-wide text-muted-foreground hover:text-foreground transition-colors"
              >
                Specifications
              </TabsTrigger>
              <TabsTrigger
                value="delivery"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent px-0 py-3 text-sm font-bold uppercase tracking-wide text-muted-foreground hover:text-foreground transition-colors"
              >
                Terms & Conditions
              </TabsTrigger>
            </TabsList>

            <TabsContent value="specs" className="mt-0">
              {specs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4">
                  {specs.map(({ key, value }, index) => (
                    <div key={index} className="flex flex-col py-3 border-b border-slate-100">
                      <span className="text-xs font-semibold text-slate-400 uppercase mb-1">{key}</span>
                      <span className="text-sm font-medium text-slate-900">{value}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center text-slate-400 italic bg-slate-50 rounded-lg">
                  Detailed specifications are being updated.
                  <br />
                  Please contact us for more info.
                </div>
              )}
            </TabsContent>

            <TabsContent value="delivery" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 text-sm text-slate-600 leading-relaxed max-w-5xl">
                {/* Complimentary Assembly */}
                <div className="flex gap-4">
                  <div className="p-2 bg-slate-50 rounded-full h-fit text-slate-800 shrink-0">
                    <Wrench size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Complimentary Assembly</h4>
                    <p>We provide professional assembly services free of charge for all specified components.</p>
                  </div>
                </div>

                {/* Package Handling */}
                <div className="flex gap-4">
                  <div className="p-2 bg-slate-50 rounded-full h-fit text-slate-800 shrink-0">
                    <Box size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Package Handling</h4>
                    <p>As this is a custom-built system, all individual component packaging will be opened by our technicians for installation and integration.</p>
                  </div>
                </div>

                {/* Lead Time */}
                <div className="flex gap-4">
                  <div className="p-2 bg-slate-50 rounded-full h-fit text-slate-800 shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Lead Time</h4>
                    <p>Please allow 3 to 5 working days for assembly, cable management, and rigorous benchmark testing to ensure system stability before shipment.</p>
                  </div>
                </div>

                {/* Physical Inspection & Liability */}
                <div className="flex gap-4">
                  <div className="p-2 bg-slate-50 rounded-full h-fit text-slate-800 shrink-0">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Physical Inspection & Liability</h4>
                    <p>All components are inspected for physical defects at the point of sale. VH Computers is not liable for physical damage once the goods have left our premises. Customers are advised to inspect the physical condition of all items at the time of purchase or pickup.</p>
                  </div>
                </div>

                {/* Transit Risk */}
                <div className="flex gap-4">
                  <div className="p-2 bg-slate-50 rounded-full h-fit text-slate-800 shrink-0">
                    <Truck size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Transit Risk</h4>
                    <p>All shipments are consigned at the buyer’s risk. VH Computers is not responsible for any loss, damage, or pilferage that occurs during transit.</p>
                  </div>
                </div>

                {/* Final Sale Policy */}
                <div className="flex gap-4">
                  <div className="p-2 bg-slate-50 rounded-full h-fit text-slate-800 shrink-0">
                    <Ban size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Final Sale Policy</h4>
                    <p>Once an invoice is generated, it is considered final. Orders cannot be modified, canceled, or exchanged. We do not accept returns on sold goods.</p>
                  </div>
                </div>

                {/* Packaging */}
                <div className="flex gap-4">
                  <div className="p-2 bg-slate-50 rounded-full h-fit text-slate-800 shrink-0">
                    <PackageCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Packaging</h4>
                    <p>Your system will be secured using premium-grade protective materials and industrial seals to ensure maximum safety during transport.</p>
                  </div>
                </div>

                {/* Warranty */}
                <div className="flex gap-4">
                  <div className="p-2 bg-slate-50 rounded-full h-fit text-slate-800 shrink-0">
                    <FileCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Warranty</h4>
                    <p>Warranty coverage for individual components is provided directly by the respective manufacturers.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 text-slate-500 italic text-sm">
                For any specific modifications to your build, please contact our support team immediately via phone.
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Mobile View: Accordion */}
        <div className="block lg:hidden mb-8 container-custom">
          <Accordion type="single" collapsible defaultValue="specs" className="w-full">
            <AccordionItem value="specs">
              <AccordionTrigger className="text-sm font-semibold uppercase tracking-wide text-slate-900 hover:no-underline">Specifications</AccordionTrigger>
              <AccordionContent>
                {specs.length > 0 ? (
                  <div className="space-y-4 pt-2">
                    {specs.map(({ key, value }, index) => (
                      <div key={index} className="flex flex-col py-2 border-b border-slate-100 last:border-0">
                        <span className="text-xs font-semibold text-slate-400 uppercase mb-1">{key}</span>
                        <span className="text-sm font-medium text-slate-900">{value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-4 text-center text-slate-400 italic bg-slate-50 rounded-lg">
                    Detailed specifications are being updated.
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="delivery">
              <AccordionTrigger className="text-sm font-semibold uppercase tracking-wide text-slate-900 hover:no-underline">
                Terms & Conditions
              </AccordionTrigger>

              <AccordionContent>
                <div className="space-y-6 text-sm text-slate-600 leading-relaxed pt-2">
                  {/* Complimentary Assembly */}
                  <div className="flex gap-4">
                    <div className="p-2 bg-slate-50 rounded-full h-fit text-slate-800">
                      <Wrench size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Complimentary Assembly</h4>
                      <p>We provide professional assembly services free of charge for all specified components.</p>
                    </div>
                  </div>

                  {/* Package Handling */}
                  <div className="flex gap-4">
                    <div className="p-2 bg-slate-50 rounded-full h-fit text-slate-800">
                      <Box size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Package Handling</h4>
                      <p>As this is a custom-built system, all individual component packaging will be opened by our technicians for installation and integration.</p>
                    </div>
                  </div>

                  {/* Lead Time */}
                  <div className="flex gap-4">
                    <div className="p-2 bg-slate-50 rounded-full h-fit text-slate-800">
                      <Clock size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Lead Time</h4>
                      <p>Please allow 3 to 5 working days for assembly, cable management, and rigorous benchmark testing to ensure system stability before shipment.</p>
                    </div>
                  </div>

                  {/* Physical Inspection & Liability */}
                  <div className="flex gap-4">
                    <div className="p-2 bg-slate-50 rounded-full h-fit text-slate-800">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Physical Inspection & Liability</h4>
                      <p>All components are inspected for physical defects at the point of sale. VH Computers is not liable for physical damage once the goods have left our premises. Customers are advised to inspect the physical condition of all items at the time of purchase or pickup.</p>
                    </div>
                  </div>

                  {/* Transit Risk */}
                  <div className="flex gap-4">
                    <div className="p-2 bg-slate-50 rounded-full h-fit text-slate-800">
                      <Truck size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Transit Risk</h4>
                      <p>All shipments are consigned at the buyer’s risk. VH Computers is not responsible for any loss, damage, or pilferage that occurs during transit.</p>
                    </div>
                  </div>

                  {/* Final Sale Policy */}
                  <div className="flex gap-4">
                    <div className="p-2 bg-slate-50 rounded-full h-fit text-slate-800">
                      <Ban size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Final Sale Policy</h4>
                      <p>Once an invoice is generated, it is considered final. Orders cannot be modified, canceled, or exchanged. We do not accept returns on sold goods.</p>
                    </div>
                  </div>

                  {/* Packaging */}
                  <div className="flex gap-4">
                    <div className="p-2 bg-slate-50 rounded-full h-fit text-slate-800">
                      <PackageCheck size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Packaging</h4>
                      <p>Your system will be secured using premium-grade protective materials and industrial seals to ensure maximum safety during transport.</p>
                    </div>
                  </div>

                  {/* Warranty */}
                  <div className="flex gap-4">
                    <div className="p-2 bg-slate-50 rounded-full h-fit text-slate-800">
                      <FileCheck size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Warranty</h4>
                      <p>Warranty coverage for individual components is provided directly by the respective manufacturers.</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 text-slate-500 italic">
                    For any specific modifications to your build, please contact our support team immediately via phone.
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

          </Accordion>
        </div>




        {/* SIMILAR PRODUCTS SECTION (Relocated Below Main Grid) */}
        {relatedProducts.length > 0 && (
          <div className="container-custom mt-16 pt-8 border-t border-slate-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Similar Products</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p: Product) => (
                <ProductCard
                  key={p.id}
                  id={p.slug || p.id.toString()}
                  name={p.name}
                  price={p.price}
                  mrpPrice={p.mrp_price}
                  offerPrice={p.offer_price}
                  offerPercentage={p.offer_percentage}
                  isOfferActive={p.is_offer_active}
                  finalPrice={p.final_price}
                  image={p.image}
                  category={p.categoryRelationship?.name || p.category}
                  stockStatus={p.stock_status}
                  priceType={p.price_type}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* MOBILE STICKY CTA BAR */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-3 bg-white border-t border-slate-200 z-50 flex gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button
          onClick={handleContactStore}
          disabled={isOutOfStock}
          className={`flex-1 border font-semibold py-3 rounded-lg flex items-center justify-center gap-2 ${isOutOfStock ? 'bg-slate-50 border-slate-200 text-slate-300' : 'bg-white border-slate-300 text-slate-700'
            }`}
        >
          <Phone size={18} />
          Call
        </button>
        <button
          onClick={handleEnquire}
          disabled={isOutOfStock}
          className={`flex-[2] font-bold py-3 rounded-lg flex items-center justify-center gap-2 ${isOutOfStock ? 'bg-slate-100 text-slate-400' : 'bg-primary text-primary-foreground'
            }`}
        >
          {isOutOfStock ? 'Out of Stock' : (
            <>
              <MessageCircle size={18} />
              Enquire
            </>
          )}
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
