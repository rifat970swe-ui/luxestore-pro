import type { Product } from "../types/product";

const products: Product[] = [
  {
    id: 1,
    name: "Milano Tailored Leather Jacket",
    price: 320,
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1400&q=80",
    category: "Outerwear",
    shortDescription: "Hand-finished lambskin with a sculpted modern silhouette.",
    description:
      "Designed for elevated everyday wear, this jacket blends Italian lambskin, soft lining, and a structured cut that stays sharp from day to night.",
    rating: 4.9,
    reviews: 318,
  },
  {
    id: 2,
    name: "Oslo Suede Bomber",
    price: 280,
    image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=1400&q=80",
    category: "Outerwear",
    shortDescription: "Matte suede texture with breathable inner mesh comfort.",
    description:
      "A balance of utility and sophistication. The Oslo bomber brings premium suede, lightweight warmth, and rich tonal details made for crisp urban evenings.",
    rating: 4.8,
    reviews: 247,
  },
  {
    id: 3,
    name: "Aero White Minimal Sneakers",
    price: 190,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=80",
    category: "Footwear",
    shortDescription: "Cushioned sole and clean geometry for premium daily wear.",
    description:
      "Built with supple leather and engineered comfort foam, Aero sneakers offer all-day support while preserving a minimal, gallery-inspired look.",
    rating: 4.8,
    reviews: 409,
  },
  {
    id: 4,
    name: "Noir Street Runner",
    price: 210,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1400&q=80",
    category: "Footwear",
    shortDescription: "Performance-grade outsole with an all-black luxury finish.",
    description:
      "The Noir runner merges technical grip and refined styling. Ideal for clients who want athletic function with editorial aesthetics.",
    rating: 4.7,
    reviews: 281,
  },
  {
    id: 5,
    name: "Chrono Silver Signature Watch",
    price: 390,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1400&q=80",
    category: "Accessories",
    shortDescription: "Sapphire glass, precision movement, and polished steel strap.",
    description:
      "A statement chronograph crafted with stainless steel casing and anti-scratch sapphire crystal. Designed to anchor every premium look.",
    rating: 4.9,
    reviews: 523,
  },
  {
    id: 6,
    name: "Aurora Gold Accent Sunglasses",
    price: 165,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1400&q=80",
    category: "Accessories",
    shortDescription: "UV-protected lenses with handcrafted metallic frame details.",
    description:
      "Sculpted for bold daytime style, Aurora offers lightweight wear and rich visual character. A perfect hero piece for fashion-forward clients.",
    rating: 4.7,
    reviews: 198,
  },
];

export default products;
