import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/data/categories";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Collections Preview */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="section-subtitle mb-4">Discover Excellence</p>
            <h2 className="section-title mb-6">Our Collections</h2>
            <div className="divider-gold" />
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {categories.slice(0, 3).map((category, index) => (
              <div
                key={category.id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 150}ms` }}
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

      {/* Brand Story Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <p className="section-subtitle">Our Legacy</p>
              <h2 className="section-title text-3xl md:text-4xl lg:text-5xl">
                Crafting Dreams Since Generations
              </h2>
              <div className="divider-gold !mx-0" />
              <p className="text-muted-foreground leading-relaxed">
                At Pixrity Jewellers, every piece tells a story. Our master craftsmen 
                blend traditional techniques with contemporary design, creating jewelry 
                that transcends time. Each creation is a testament to our commitment 
                to excellence and our passion for beauty.
              </p>
              <div className="flex gap-12 pt-4">
                <div>
                  <span className="text-gold-gradient font-display text-4xl">25+</span>
                  <p className="text-muted-foreground text-sm mt-1 tracking-wider uppercase">Years of Excellence</p>
                </div>
                <div>
                  <span className="text-gold-gradient font-display text-4xl">10K+</span>
                  <p className="text-muted-foreground text-sm mt-1 tracking-wider uppercase">Happy Clients</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-muted shimmer overflow-hidden">
                <img 
                  src={categories[4].image} 
                  alt="Bridal jewelry collection" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-primary" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
