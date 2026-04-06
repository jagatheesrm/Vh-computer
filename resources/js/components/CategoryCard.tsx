import { Link } from 'react-router-dom';


interface CategoryCardProps {
  name: string;
  productCount: number;
  image?: string;
  slug: string;
}

const CategoryCard = ({ name, productCount, image, slug }: CategoryCardProps) => {
  return (
    <Link
      to={`/category/${slug}`}
      className="group relative overflow-hidden rounded-xl bg-card border border-border h-48 flex flex-col items-center justify-center text-center hover:shadow-lg hover:border-primary/30 transition-all duration-200"
    >
      {/* Background Image */}
      {image ? (
        <div className="absolute inset-0">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-200" />
        </div>
      ) : (
        /* Fallback if no image is present, though requirement says images are mandatory, we handle gracefully just in case */
        <div className="absolute inset-0 bg-secondary/20" />
      )}

      {/* Content */}
      <div className="relative z-10 p-4 text-white">
        <h3 className="font-bold text-lg mb-1 drop-shadow-md">{name}</h3>
        <p className="text-sm font-medium opacity-90 drop-shadow-md">{productCount} Products</p>
      </div>
    </Link>
  );
};

export default CategoryCard;
