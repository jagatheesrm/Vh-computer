import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCategories, Category } from '@/hooks/useProducts';

const CategoryHero = () => {
  const { data: categories, isLoading } = useCategories();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const [paused, setPaused] = useState(false);

  /* ---------------- Mobile Auto Rotate ---------------- */
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const speed = 0.5;

    const animate = () => {
      if (!paused) {
        container.scrollLeft += speed;

        if (
          container.scrollLeft + container.clientWidth >=
          container.scrollWidth - 5
        ) {
          container.scrollLeft = 0;
        }
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [paused]);

  /* ---------------- Skeleton Loader ---------------- */
  if (isLoading || !categories || !Array.isArray(categories)) {
    return (
      <section className="py-12">
        <div className="container-custom">
          <div className="text-center mb-10">
            <div className="h-8 w-64 bg-muted animate-pulse mx-auto mb-3 rounded" />
            <div className="h-4 w-96 bg-muted animate-pulse mx-auto rounded" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-80 bg-muted animate-pulse rounded-2xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-16 bg-background overflow-hidden">
      <div className="container-custom">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Welcome to VH Computers Online Store.
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            The most trusted seller of desktops, laptops, and printers in Madurai.
          </p>
        </div>

        {/* ---------------- Mobile Auto Slider ---------------- */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto scrollbar-hide md:hidden"
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          {[...categories, ...categories].map((category: Category, index) => (
            <Link
              key={`${category.slug}-${index}`}
              to={`/category/${category.slug}`}
              className="min-w-[80%] h-64 relative rounded-2xl overflow-hidden shadow-lg group"
            >
              {/* Image */}
              <img
                src={`/storage/${category.image}`}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
                draggable={false}
              />

              {/* Category Badge – SECONDARY COLOR */}
              <div className="absolute top-3 left-3 z-10">
                <span className="bg-secondary text-secondary-foreground text-xs font-semibold px-3 py-1 rounded-full shadow">
                  {category.name}
                </span>
              </div>

              {/* Soft Overlay */}
              <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors" />
            </Link>
          ))}
        </div>

        {/* ---------------- Desktop Grid ---------------- */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category: Category) => (
            <Link
              key={category.slug}
              to={`/category/${category.slug}`}
              className="h-96 relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl group"
            >
              {/* Image */}
              <img
                src={`/storage/${category.image}`}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
                draggable={false}
              />

              {/* Category Badge – SECONDARY COLOR */}
              <div className="absolute top-4 left-4 z-10">
                <span className="bg-secondary text-secondary-foreground text-sm font-semibold px-4 py-1.5 rounded-full shadow">
                  {category.name}
                </span>
              </div>

              {/* Soft Overlay */}
              <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryHero;
