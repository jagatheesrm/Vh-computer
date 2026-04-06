import { useState, useEffect } from 'react';
import { useSearchParams, useParams, useNavigate } from 'react-router-dom';
import { Filter, X, Loader2 } from 'lucide-react';

import Header from '@/components/Header';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';

import {
  useProducts,
  useCategories,
  Product,
  Category,
} from '@/hooks/useProducts';

const Products = () => {
  const [searchParams] = useSearchParams();
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const activeCategorySlug = slug || searchParams.get('category') || undefined;

  const { data: products, isLoading: isProductsLoading } =
    useProducts(activeCategorySlug);

  const { data: categories, isLoading: isCategoriesLoading } =
    useCategories();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('name');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  /* -------------------------------------------
     Helpers
  ------------------------------------------- */

  const findCategoryBySlug = (
    categories: Category[],
    slug: string
  ): Category | null => {
    for (const cat of categories) {
      if (cat.slug === slug) return cat;
      if (cat.children?.length) {
        const found = findCategoryBySlug(cat.children, slug);
        if (found) return found;
      }
    }
    return null;
  };

  const getEffectivePrice = (p: Product): number => {
    return Number(
      p.final_price ??
      p.offer_price ??
      p.mrp_price ??
      p.price ??
      0
    );
  };

  /* -------------------------------------------
     Sync category name from URL
  ------------------------------------------- */

  useEffect(() => {
    if (activeCategorySlug && categories) {
      const matched = findCategoryBySlug(categories, activeCategorySlug);
      if (matched) {
        setSelectedCategory(matched.name);
        return;
      }
    }
    setSelectedCategory('All');
  }, [activeCategorySlug, categories]);

  /* -------------------------------------------
     Category change
  ------------------------------------------- */

  const handleCategoryChange = (categorySlug: string) => {
    setIsFilterOpen(false);
    if (categorySlug === 'All') {
      navigate('/products');
    } else {
      navigate(`/category/${categorySlug}`);
    }
  };

  /* -------------------------------------------
     Sorting (FIXED)
  ------------------------------------------- */

  const sortedProducts = [...(products || [])].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return getEffectivePrice(a) - getEffectivePrice(b);

      case 'price-high':
        return getEffectivePrice(b) - getEffectivePrice(a);

      case 'name':
      default:
        return a.name.localeCompare(b.name);
    }
  });

  const isLoading = isProductsLoading || isCategoriesLoading;

  /* -------------------------------------------
     Loading state
  ------------------------------------------- */

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  /* -------------------------------------------
     UI
  ------------------------------------------- */

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-background">
        {/* Header */}
        <section className="bg-primary py-8 md:py-12">
          <div className="container-custom">
            <h1 className="text-2xl md:text-3xl font-bold text-primary-foreground">
              All Products
            </h1>
            <p className="text-primary-foreground/80 mt-2">
              Browse our collection of quality computers & peripherals
            </p>
          </div>
        </section>

        <div className="container-custom py-8">
          <div className="flex flex-col lg:flex-row gap-8">

            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsFilterOpen(true)}
              className="lg:hidden flex items-center justify-center gap-2 py-3 px-4 bg-card border border-border rounded-lg"
            >
              <Filter className="w-5 h-5" />
              Filter & Sort
            </button>

            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24 space-y-6">

                {/* Categories */}
                <div className="bg-card rounded-xl border border-border p-5">
                  <h3 className="font-semibold mb-4">Categories</h3>

                  <button
                    onClick={() => handleCategoryChange('All')}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm ${selectedCategory === 'All'
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-muted'
                      }`}
                  >
                    All Products
                  </button>

                  {categories?.map(cat => (
                    <CategorySidebarItem
                      key={cat.id}
                      category={cat}
                      activeSlug={activeCategorySlug || ''}
                      onSelect={handleCategoryChange}
                    />
                  ))}
                </div>

                {/* Sort */}
                <div className="bg-card rounded-xl border border-border p-5">
                  <h3 className="font-semibold mb-4">Sort By</h3>
                  <select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border bg-background"
                  >
                    <option value="name">Name</option>
                    <option value="price-low">Price: Low → High</option>
                    <option value="price-high">Price: High → Low</option>
                  </select>
                </div>

              </div>
            </aside>

            {/* Product Grid */}
            <div className="flex-1">
              <div className="flex justify-between mb-6">
                <p className="text-sm text-muted-foreground">
                  Showing {sortedProducts.length} products
                  {selectedCategory !== 'All' && ` in ${selectedCategory}`}
                </p>

                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="hidden lg:block px-3 py-2 rounded-lg border bg-card"
                >
                  <option value="name">Name</option>
                  <option value="price-low">Price: Low → High</option>
                  <option value="price-high">Price: High → Low</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedProducts.map(product => (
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
                    category={
                      product.categoryRelationship?.name ||
                      product.category
                    }
                  />
                ))}
              </div>

              {sortedProducts.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  No products found.
                </div>
              )}
            </div>

          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Products;

/* -------------------------------------------
   Category Sidebar Item
------------------------------------------- */

const CategorySidebarItem = ({
  category,
  activeSlug,
  onSelect,
  depth = 0,
}: {
  category: Category;
  activeSlug: string;
  onSelect: (slug: string) => void;
  depth?: number;
}) => {
  const hasChildren = category.children?.length > 0;

  const hasActiveChild = (cat: Category): boolean =>
    cat.slug === activeSlug ||
    !!cat.children?.some(child => hasActiveChild(child));

  const [isExpanded, setIsExpanded] = useState(
    hasActiveChild(category)
  );

  useEffect(() => {
    if (hasActiveChild(category)) setIsExpanded(true);
  }, [activeSlug]);

  const isActive = category.slug === activeSlug;

  return (
    <div className="mt-1">
      <div
        className={`flex justify-between items-center px-3 py-2 rounded-lg text-sm cursor-pointer ${isActive
          ? 'bg-primary text-primary-foreground'
          : 'hover:bg-muted'
          }`}
        onClick={() => onSelect(category.slug)}
      >
        <span style={{ paddingLeft: depth * 12 }}>
          {category.name}
        </span>

        {hasChildren && (
          <button
            onClick={e => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
            className="text-xs"
          >
            {isExpanded ? '−' : '+'}
          </button>
        )}
      </div>

      {hasChildren && isExpanded && (
        <div>
          {category.children!.map(child => (
            <CategorySidebarItem
              key={child.id}
              category={child}
              activeSlug={activeSlug}
              onSelect={onSelect}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};
