import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { categories } from "@/data/categories";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-24 bg-gradient-to-b from-card to-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-subtitle mb-4 animate-fade-up">Our Story</p>
            <h1 className="section-title mb-6 animate-fade-up animation-delay-200">About Pixrity</h1>
            <div className="divider-gold animate-fade-up animation-delay-400" />
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative animate-fade-up">
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={categories[4].image} 
                  alt="Our heritage" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-2/3 aspect-square border border-primary -z-10" />
            </div>
            
            <div className="space-y-6 animate-fade-up animation-delay-200">
              <h2 className="font-display text-3xl md:text-4xl tracking-wider text-foreground">
                A Legacy of Excellence
              </h2>
              <div className="w-16 h-px bg-primary" />
              <p className="text-muted-foreground leading-relaxed">
                For over two decades, Pixrity Jewellers has been at the forefront of 
                luxury jewelry craftsmanship. What began as a small family atelier has 
                blossomed into a renowned name synonymous with elegance and quality.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our master artisans combine time-honored techniques with contemporary 
                design sensibilities, creating pieces that are not just ornaments, but 
                heirlooms meant to be treasured across generations.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every piece at Pixrity tells a story – of passion, precision, and the 
                relentless pursuit of perfection. We believe that jewelry is more than 
                adornment; it's an expression of identity, a celebration of moments, 
                and a legacy of love.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="section-subtitle mb-4">What Drives Us</p>
            <h2 className="font-display text-3xl md:text-4xl tracking-wider text-foreground">Our Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Craftsmanship",
                description: "Every piece is handcrafted with meticulous attention to detail by our master artisans.",
              },
              {
                title: "Authenticity",
                description: "We use only the finest materials, certified gems, and precious metals of the highest purity.",
              },
              {
                title: "Heritage",
                description: "We honor traditional techniques while embracing innovation to create timeless designs.",
              },
            ].map((value, index) => (
              <div 
                key={value.title} 
                className="text-center animate-fade-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="w-px h-12 bg-primary mx-auto mb-6" />
                <h3 className="font-display text-xl tracking-wider text-foreground mb-4">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
