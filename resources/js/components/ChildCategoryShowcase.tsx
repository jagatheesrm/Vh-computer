import { Link } from 'react-router-dom';
import { useCategories } from '@/hooks/useProducts';
import { ChevronRight } from 'lucide-react';

const ChildCategoryShowcase = () => {
    const { data: categories } = useCategories();

    if (!categories) return null;

    return (
        <section className="py-12 bg-muted/30">

            <div className="container-custom">

                <div className="grid grid-cols-1 gap-16">
                    {categories.map((parent) => (
                        parent.children && parent.children.length > 0 && (
                            <div key={parent.slug} className="animate-fade-in-up">
                                <div className="flex items-center justify-between mb-8 border-b border-border pb-4">
                                    <h3 className="section-title mb-0 text-3xl">
                                        {parent.name}
                                    </h3>
                                    <Link
                                        to={`/category/${parent.slug}`}
                                        className="text-primary hover:text-primary/80 font-medium flex items-center gap-1 text-sm md:text-base transition-colors"
                                    >
                                        View All <ChevronRight className="w-4 h-4" />
                                    </Link>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                                    {parent.children.map((child: any) => (
                                        <div key={child.slug} className="flex flex-col gap-4">
                                            {/* Sub Category Card */}
                                            <Link
                                                to={`/category/${child.slug}`}
                                                className="group block bg-card rounded-xl border border-border shadow-sm hover:shadow-md transition-all overflow-hidden"
                                            >
                                                <div className="aspect-video bg-muted/30 relative flex items-center justify-center overflow-hidden">
                                                    {child.image ? (
                                                        <img
                                                            src={`/storage/${child.image}`}
                                                            alt={child.name}
                                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                            loading="lazy"
                                                        />
                                                    ) : (
                                                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl group-hover:bg-primary/20 transition-colors">
                                                            {child.name.charAt(0)}
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="p-4 border-t border-border">
                                                    <h4 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors truncate">
                                                        {child.name}
                                                    </h4>
                                                </div>
                                            </Link>

                                            {/* Sub-Sub Categories (Brands/Types) */}
                                            {child.children && child.children.length > 0 && (
                                                <div className="flex flex-wrap gap-2">
                                                    {child.children.map((grandChild: any) => (
                                                        <Link
                                                            key={grandChild.slug}
                                                            to={`/category/${grandChild.slug}`}
                                                            className="text-xs bg-muted hover:bg-primary hover:text-primary-foreground text-muted-foreground px-2 py-1 rounded-md transition-colors"
                                                        >
                                                            {grandChild.name}
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ChildCategoryShowcase;
