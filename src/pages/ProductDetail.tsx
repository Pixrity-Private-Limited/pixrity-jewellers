import { useParams, useNavigate } from "react-router-dom";
import { categories, generateProducts } from "@/data/categories";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Share2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ProductDetail = () => {
    const { slug, index } = useParams();
    const navigate = useNavigate();
    const [activeImage, setActiveImage] = useState(0);

    const category = categories.find((c) => c.slug === slug);

    if (!category || !index) {
        return <div className="p-10 text-center">Product not found</div>;
    }

    const products = generateProducts(category.slug);
    const productIndex = parseInt(index);
    const product = products[productIndex];

    if (!product) {
        return <div className="p-10 text-center">Product not found</div>;
    }

    const handleAddToCart = () => {
        toast.success("Added to cart");
    };

    const handleARView = () => {
        if (product.link) {
            window.open(product.link, "_blank");
        } else {
            toast.error("AR view not available for this product");
        }
    };

    // Placeholder images for the gallery view
    const images = [
        product.image,
        product.image, // In a real app, these would be different views
        product.image,
        product.image,
    ];

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <main className="flex-grow pt-24 pb-16">
                <div className="container mx-auto px-6">
                    <Button
                        variant="ghost"
                        className="mb-8 hover:bg-transparent pl-0 text-muted-foreground hover:text-foreground transition-colors"
                        onClick={() => navigate(-1)}
                    >
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        Back to Collection
                    </Button>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                        {/* Image Gallery */}
                        <div className="space-y-6 animate-fade-up">
                            <div className="aspect-square relative overflow-hidden rounded-lg bg-secondary/20">
                                <img
                                    src={images[activeImage]}
                                    alt={product.name}
                                    className="w-full h-full object-cover object-center"
                                />
                            </div>
                            <div className="grid grid-cols-4 gap-4">
                                {images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveImage(idx)}
                                        className={`aspect-square rounded-md overflow-hidden bg-secondary/20 border-2 transition-all ${activeImage === idx ? 'border-primary' : 'border-transparent hover:border-primary/50'
                                            }`}
                                    >
                                        <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="flex flex-col justify-center animate-fade-up animation-delay-200">
                            <span className="text-primary font-elegant tracking-widest text-sm mb-4 uppercase">
                                {category.name} Collection
                            </span>
                            <h1 className="font-display text-4xl lg:text-5xl text-foreground mb-6">
                                {product.name}
                            </h1>

                            <div className="text-3xl font-light text-foreground mb-8">
                                {product.price}
                            </div>

                            <div className="prose prose-stone dark:prose-invert max-w-none mb-10 text-muted-foreground leading-relaxed">
                                <p>
                                    Experience the epitome of luxury with this exquisite piece from our {category.name} collection.
                                    Meticulously crafted to perfection, it embodies elegance and sophistication.
                                    Perfect for those special moments that deserve to be cherished forever.
                                </p>
                                <ul className="mt-4 space-y-2 list-disc pl-5">
                                    <li>Premium quality craftsmanship</li>
                                    <li>Authentic materials</li>
                                    <li>Certificate of authenticity included</li>
                                    <li>Lifetime maintenance warranty</li>
                                </ul>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                                <Button
                                    size="lg"
                                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full h-14"
                                    onClick={handleAddToCart}
                                >
                                    <ShoppingBag className="w-5 h-5 mr-2" />
                                    Add to Cart
                                </Button>

                                {product.link && (
                                    <Button
                                        size="lg"
                                        variant="outline"
                                        className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full h-14"
                                        onClick={handleARView}
                                    >
                                        <Share2 className="w-5 h-5 mr-2" />
                                        View in AR
                                    </Button>
                                )}
                            </div>

                            {!product.link && (
                                <p className="text-sm text-muted-foreground italic mb-6">
                                    * AR view is not available for this specific item.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default ProductDetail;
