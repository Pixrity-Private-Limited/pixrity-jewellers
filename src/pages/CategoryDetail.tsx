import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { categories, generateProducts } from "@/data/categories";
import { ChevronLeft } from "lucide-react";

const CategoryDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const category = categories.find((c) => c.slug === slug);
  const products = slug ? generateProducts(slug) : [];

  if (!category) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl text-foreground mb-4">Category Not Found</h1>
          <Link to="/collections" className="btn-hero inline-block">
            Back to Collections
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Category Header */}
      <section className="relative pt-20">
        {/* Background Image */}
        <div className="relative h-[50vh] min-h-[400px]">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-6">
              <p className="section-subtitle mb-4 animate-fade-up">Collection</p>
              <h1 className="font-display text-5xl md:text-7xl tracking-[0.15em] text-foreground mb-4 animate-fade-up animation-delay-200">
                {category.name}
              </h1>
              <div className="divider-gold animate-fade-up animation-delay-400" />
              <p className="max-w-lg mx-auto mt-6 text-foreground/80 animate-fade-up animation-delay-400">
                {category.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <section className="py-6 border-b border-border">
        <div className="container mx-auto px-6 lg:px-12">
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <ChevronLeft size={18} />
            <span className="text-sm tracking-wider uppercase">Back to Collections</span>
          </Link>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Filter Bar (decorative) */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-12 pb-6 border-b border-border">
            <p className="text-muted-foreground">
              <span className="text-foreground font-medium">{products.length}</span> pieces in this collection
            </p>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Sort by:</span>
              <select className="bg-transparent border border-border px-4 py-2 text-sm text-foreground focus:outline-none focus:border-primary">
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest</option>
              </select>
            </div>
          </div>

          {/* Products */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 75}ms` }}
              >
                <ProductCard
                  name={product.name}
                  image={product.image}
                  price={product.price}
                  categorySlug={category.slug}
                  index={index}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Categories */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-6 lg:px-12">
          <h2 className="font-display text-2xl md:text-3xl tracking-wider text-foreground text-center mb-12">
            Explore More Collections
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {categories
              .filter((c) => c.slug !== slug)
              .slice(0, 4)
              .map((cat) => (
                <Link
                  key={cat.id}
                  to={`/collections/${cat.slug}`}
                  className="px-8 py-3 border border-border hover:border-primary text-foreground hover:text-primary transition-colors text-sm tracking-[0.15em] uppercase"
                >
                  {cat.name}
                </Link>
              ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CategoryDetail;
