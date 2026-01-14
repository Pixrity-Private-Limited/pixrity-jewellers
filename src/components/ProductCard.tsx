import { Link } from "react-router-dom";

interface ProductCardProps {
  name: string;
  image: string;
  price?: string;
  categorySlug: string;
  index: number;
}

const ProductCard = ({ name, image, price, categorySlug, index }: ProductCardProps) => {
  return (
    <div className="product-card group">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Lightening Overlay */}
        <div className="absolute inset-0 bg-primary/20 mix-blend-screen pointer-events-none" />

        {/* Overlay on hover */}
        {/* Overlay on hover - REMOVED as requested */}
        <div className="absolute inset-0 bg-transparent transition-colors duration-500" />

        {/* Quick view button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <Link
            to={`/collections/${categorySlug}/product/${index}`}
            className="px-6 py-2 bg-primary text-primary-foreground text-xs tracking-[0.2em] uppercase font-body transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500 hover:bg-primary/90"
          >
            View Details
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 md:p-6">
        <h3 className="font-display text-lg tracking-wide text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
          {name}
        </h3>
        {price && (
          <p className="font-body text-sm text-muted-foreground">
            {price}
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
