import { Link } from "react-router-dom";

interface CategoryCardProps {
  name: string;
  image: string;
  slug: string;
  delay?: number;
}

const CategoryCard = ({ name, image, slug, delay = 0 }: CategoryCardProps) => {
  return (
    <Link
      to={`/collections/${slug}`}
      className="category-card aspect-[3/4] block"
      style={{ animationDelay: `${delay}ms` }}
    >
      <img
        src={image}
        alt={name}
        className="category-card-image"
      />
      {/* Lightening Overlay: Tints black background to golden without washing out details */}
      <div className="absolute inset-0 bg-primary/20 mix-blend-screen pointer-events-none" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
        <div className="transform transition-transform duration-500 group-hover:translate-y-[-8px]">
          {/* Added text-shadow and slight background to ensure visibility without overlay */}
          <h3 className="font-display text-2xl md:text-3xl tracking-wider text-white mb-2 drop-shadow-md pb-1 border-b border-transparent inline-block">
            {name}
          </h3>
          <div className="flex items-center gap-2 text-primary">
            <span className="text-sm tracking-[0.2em] uppercase font-body">
              Explore
            </span>
            <svg
              className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Hover border effect */}
      <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/50 transition-colors duration-500" />
    </Link>
  );
};

export default CategoryCard;
