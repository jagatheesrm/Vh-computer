import { Link } from 'react-router-dom';
import { MessageCircle, Eye } from 'lucide-react';
import { CONTACT } from '@/config/contact';

interface ProductCardProps {
  id: string | number;
  slug?: string;
  name: string;
  price: number | null;
  mrpPrice?: number | null;
  offerPrice?: number | null;
  offerPercentage?: number | null;
  isOfferActive?: boolean;
  finalPrice?: number | null;
  originalPrice?: number; // Legacy prop for backward compatibility
  image: string;
  category: string;
  stockStatus?: 'in_stock' | 'out_of_stock';
  priceType?: 'fixed' | 'contact';
}

const ProductCard = ({
  id,
  slug,
  name,
  price,
  mrpPrice,
  offerPrice,
  offerPercentage,
  isOfferActive,
  finalPrice,
  originalPrice,
  image,
  category,
  stockStatus,
  priceType = 'fixed'
}: ProductCardProps) => {
  // Use API's offer_percentage if available, otherwise calculate from legacy props
  const discount = isOfferActive && offerPercentage
    ? offerPercentage
    : (originalPrice && price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0);

  // Display price: prefer finalPrice from API, fallback to price
  const isContactPrice = priceType === 'contact';

  const displayPrice = !isContactPrice
    ? finalPrice ?? offerPrice ?? price
    : null;


  // MRP for strikethrough: use mrpPrice if offer active, otherwise originalPrice
  const strikethroughPrice = isOfferActive ? mrpPrice : originalPrice;

  const imageUrl = image?.startsWith('http') ? image : (image?.includes('/') ? `/storage/${image}` : `/storage/products/${image}`);
  const productLink = slug ? `/products/${slug}` : `/products/${id}`;

  const handleEnquire = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const priceText = priceType === 'contact' ? 'Contact for Price' : `₹${displayPrice?.toLocaleString('en-IN')}`;
    const message = `Hi, I'm interested in ${name} (${priceText}). Please share more details.`;
    window.open(`https://wa.me/${CONTACT.whatsapp.number}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <Link to={productLink} className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300 md:hover:-translate-y-1 block h-full flex flex-col">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-slate-50 p-4 flex items-center justify-center">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-contain mix-blend-multiply md:group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {discount > 0 && priceType !== 'contact' && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">
            {discount}% OFF
          </span>
        )}

        {stockStatus === 'out_of_stock' && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center backdrop-blur-[1px]">
            <span className="bg-slate-900 text-white text-xs font-bold px-3 py-1 rounded shadow-md">
              OUT OF STOCK
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex-1">
          <p className="text-xs text-slate-500 mb-1 font-medium uppercase tracking-wider">{category}</p>
          <h3 className="font-semibold text-slate-900 leading-tight mb-2 line-clamp-2 md:group-hover:text-primary transition-colors">
            {name}
          </h3>

          <div className="mb-4">
            {isContactPrice ? (
              <span className="text-lg font-bold text-primary">
                Contact for Price
              </span>
            ) : displayPrice ? (
              <>
                <div className="flex items-baseline gap-2">
                  <span
                    className={`text-lg font-bold ${isOfferActive ? 'text-red-500' : 'text-slate-900'
                      }`}
                  >
                    ₹{displayPrice.toLocaleString('en-IN')}
                  </span>

                  {strikethroughPrice &&
                    strikethroughPrice > displayPrice && (
                      <span className="text-xs text-slate-400 line-through">
                        ₹{strikethroughPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                </div>

                <p className="text-[11px] text-slate-500 mt-0.5">
                  (Inc. of all taxes)
                </p>
              </>
            ) : null}
          </div>


        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3 md:grid md:grid-cols-2 md:gap-2 mt-auto">
          <div className="flex items-center justify-center px-3 py-3 md:py-2 border border-slate-200 rounded-lg text-sm md:text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors min-h-[44px] md:min-h-0">
            View Details
          </div>

          <button
            onClick={handleEnquire}
            className="flex items-center justify-center gap-1.5 px-3 py-3 md:py-2 bg-primary text-primary-foreground rounded-lg text-sm md:text-xs font-semibold hover:bg-primary/90 transition-colors min-h-[44px] md:min-h-0"
          >
            <MessageCircle size={16} className="md:w-3.5 md:h-3.5" />
            Enquire Now
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
