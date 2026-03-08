import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import type { Product } from "../types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/80 shadow-[0_16px_45px_rgba(15,23,42,0.08)] backdrop-blur transition hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(15,23,42,0.14)]">
      <Link to={`/product/${product.id}`} className="block overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </Link>

      <div className="p-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">{product.category}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-2xl font-semibold text-stone-900 transition group-hover:text-teal-800">{product.name}</h3>
        </Link>
        <p className="mt-2 line-clamp-2 text-sm text-stone-600">{product.shortDescription}</p>
        <div className="mt-5 flex items-center justify-between">
          <div>
            <p className="text-xl font-semibold text-stone-900">${product.price.toFixed(2)}</p>
            <p className="text-xs text-stone-500">
              {product.rating} rating • {product.reviews} reviews
            </p>
          </div>
          <button
            onClick={() => addToCart(product)}
            className="rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-stone-800"
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
