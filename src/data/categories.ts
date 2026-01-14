import ringsImage from "@/assets/category-rings.jpg";
import noseringSpecialImage from "@/assets/category-nosering.jpg";
import noseringSpecialImage1 from "@/assets/antique-nath-white-gold-antique-nath-173519-39406865776796.webp";
import necklacesImage from "@/assets/category-necklaces.jpg";
import necklaceSpecialImage from "@/assets/necklace-special.jpg";
import earringsImage from "@/assets/category-earrings.jpg";
import earringsSpecialImage from "@/assets/earrings-special.jpg";
import banglesImage from "@/assets/category-bangles.jpg";
import banglesSpecialImage from "@/assets/bangles.jpg";
import bridalImage from "@/assets/category-bridal.jpg";
import mensImage from "@/assets/category-mens.jpg";

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
}

export const categories: Category[] = [
  {
    id: "1",
    name: "Nose Rings",
    slug: "nose-rings",
    image: ringsImage,
    description: "Elegant nose rings that add a touch of grace",
  },
  {
    id: "2",
    name: "Necklaces",
    slug: "necklaces",
    image: necklacesImage,
    description: "Elegant necklaces that define sophistication",
  },
  {
    id: "3",
    name: "Earrings",
    slug: "earrings",
    image: earringsImage,
    description: "Stunning earrings for every occasion",
  },
  {
    id: "4",
    name: "Bangles",
    slug: "bangles",
    image: banglesImage,
    description: "Traditional bangles with a modern twist",
  },
  {
    id: "5",
    name: "Maangtika",
    slug: "maangtika",
    image: bridalImage,
    description: "Complete Maangtika collections for your special day",
  },
  {
    id: "6",
    name: "Men's Jewelry",
    slug: "mens",
    image: mensImage,
    description: "Distinguished pieces for the modern gentleman",
  },
];

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  price: string;
  link?: string;
}

// Generate sample products for each category
export const generateProducts = (categorySlug: string): Product[] => {
  const category = categories.find((c) => c.slug === categorySlug);
  if (!category) return [];

  const productNames: Record<string, string[]> = {
    "nose-rings": [
      "Golden Peacock Nose Ring",
      "Diamond Studded Nat",

    ],
    necklaces: [
      "Empress Pearl Strand",
      "Diamond Cascade",

    ],
    earrings: [
      "Diamond Drops",
      "Chandbali Heritage",

    ],
    bangles: [
      "Traditional Kada",
      "Diamond Tennis Set",

    ],
    maangtika: [
      "Complete Bridal Set",
      "Kundan Magnificence",

    ],
    mens: [
      "Classic Chain Link",
      "Diamond Band Ring",

    ],
  };

  const names = productNames[categorySlug] || [];

  return names.map((name, index) => {
    let image = category.image;
    let link: string | undefined = undefined;

    if (categorySlug === "nose-rings" && index === 0) {
      image = noseringSpecialImage1;
      link = "https://nzgvg.zappar-us.io/5576272564108002916/";
    }

    if (categorySlug === "necklaces" && index === 0) {
      image = necklaceSpecialImage;
      link = "https://nzgvg.zappar-us.io/5750260274159234321/";
    }

    if (categorySlug === "earrings" && index === 0) {
      image = earringsSpecialImage;
      link = "https://nzgvg.zappar-us.io/8371417202965581743/";
    }

    if (categorySlug === "bangles" && index === 0) {
      image = banglesSpecialImage;
      link = "https://nzgvg.zappar-us.io/819637534285071676/";
    }

    if (categorySlug === "maangtika" && index === 0) {
      link = "https://nzgvg.zappar-us.io/2620708927595932060/";
    }

    return {
      id: `${categorySlug}-${index + 1}`,
      name,
      category: categorySlug,
      image,
      price: `₹${(Math.floor(Math.random() * 500) + 50).toLocaleString()},000`,
      link,
    };
  });
};
