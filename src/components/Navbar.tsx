import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-[#f6f1ea]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-3xl tracking-wide text-stone-900">
          LUXESTORE
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="/#products" className="text-sm font-semibold uppercase tracking-[0.12em] text-stone-600 transition hover:text-stone-900">
            Shop
          </a>
          <a href="/#story" className="text-sm font-semibold uppercase tracking-[0.12em] text-stone-600 transition hover:text-stone-900">
            Story
          </a>
          <a href="/#benefits" className="text-sm font-semibold uppercase tracking-[0.12em] text-stone-600 transition hover:text-stone-900">
            Benefits
          </a>
        </nav>

        <NavLink
          to="/cart"
          className="relative rounded-full bg-stone-900 px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-stone-800"
        >
          Cart
          <span className="absolute -right-2 -top-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-teal-600 px-1 text-[10px]">
            {totalItems}
          </span>
        </NavLink>
      </div>
    </header>
  );
}
