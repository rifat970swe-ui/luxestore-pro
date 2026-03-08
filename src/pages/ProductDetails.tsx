import { Link, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import products from "../data/products";

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#f7eee3,_#f4f8f9_55%,_#f0ece6)] text-stone-900">
        <Navbar />
        <main className="mx-auto flex max-w-5xl flex-col items-center px-6 py-24 text-center">
          <h1 className="mb-4 font-display text-5xl">Product Not Found</h1>
          <p className="mb-8 text-stone-600">This product is unavailable right now. Browse the full collection instead.</p>
          <Link
            to="/"
            className="rounded-full bg-stone-900 px-8 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white"
          >
            Go Home
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#f7eee3,_#f4f8f9_55%,_#f0ece6)] text-stone-900">
      <Navbar />

      <main className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.1fr_1fr]">
        <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 p-4 shadow-[0_20px_70px_rgba(32,33,36,0.12)] backdrop-blur">
          <img src={product.image} alt={product.name} className="h-full min-h-[460px] w-full rounded-[1.5rem] object-cover" />
        </div>

        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-[0_20px_70px_rgba(32,33,36,0.12)] backdrop-blur">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">{product.category}</p>
          <h1 className="font-display text-5xl leading-tight text-stone-900">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-stone-600">
            <span className="rounded-full bg-stone-100 px-3 py-1">
              {product.rating} rating • {product.reviews} reviews
            </span>
          </div>
          <p className="mt-6 text-base leading-relaxed text-stone-700">{product.description}</p>
          <p className="mt-8 text-4xl font-semibold text-stone-900">${product.price.toFixed(2)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => addToCart(product)}
              className="rounded-full bg-stone-900 px-8 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:-translate-y-0.5 hover:bg-stone-800"
            >
              Add To Cart
            </button>
            <Link
              to="/cart"
              className="rounded-full border border-stone-300 bg-white px-8 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-stone-900 transition hover:-translate-y-0.5"
            >
              View Cart
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
