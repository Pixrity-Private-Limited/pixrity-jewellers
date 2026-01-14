import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/data/categories";

const Collections = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Banner */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-card to-background">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <p className="section-subtitle mb-4 animate-fade-up">Explore Our World</p>
          <h1 className="section-title mb-6 animate-fade-up animation-delay-200">Collections</h1>
          <div className="divider-gold animate-fade-up animation-delay-400" />
          <p className="max-w-2xl mx-auto mt-8 text-muted-foreground leading-relaxed animate-fade-up animation-delay-400">
            Discover our exquisite range of handcrafted jewelry, where each piece 
            is a masterpiece of artistry and elegance.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <div
                key={category.id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CategoryCard
                  name={category.name}
                  image={category.image}
                  slug={category.slug}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <p className="section-subtitle mb-4">Can't find what you're looking for?</p>
          <h2 className="font-display text-3xl md:text-4xl tracking-wider text-foreground mb-8">
            Custom Creations
          </h2>
          <p className="max-w-xl mx-auto text-muted-foreground mb-8">
            Our master artisans can bring your unique vision to life. 
            Contact us for bespoke jewelry designed exclusively for you.
          </p>
          <a href="/contact" className="btn-hero inline-block">
            Get in Touch
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Collections;
