import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, subtotal, shipping, tax, total, clearCart } =
    useCart();

  if (cart.length === 0) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_#f7eee3,_#f4f8f9_55%,_#f0ece6)] text-stone-900">
        <Navbar />
        <main className="mx-auto flex max-w-5xl flex-col items-center px-6 py-24 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.24em] text-stone-500">Your bag is empty</p>
          <h1 className="mb-4 font-display text-5xl text-stone-900 md:text-6xl">Curate Your Signature Look</h1>
          <p className="mb-10 max-w-xl text-stone-600">
            Add premium pieces to your cart and showcase a polished shopping flow in your portfolio demo.
          </p>
          <Link
            to="/"
            className="rounded-full bg-stone-900 px-8 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:-translate-y-0.5 hover:bg-stone-800"
          >
            Back To Collection
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_#f7eee3,_#f4f8f9_55%,_#f0ece6)] text-stone-900">
      <Navbar />
      <main className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1.6fr_1fr]">
        <section className="rounded-[2rem] border border-white/70 bg-white/70 p-6 shadow-[0_20px_70px_rgba(32,33,36,0.12)] backdrop-blur">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="font-display text-4xl text-stone-900">Your Luxury Cart</h1>
            <button
              onClick={clearCart}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500 transition hover:text-stone-900"
            >
              Clear All
            </button>
          </div>

          <div className="space-y-5">
            {cart.map((item) => (
              <article
                key={item.id}
                className="grid gap-5 rounded-3xl border border-stone-200/70 bg-white p-4 sm:grid-cols-[120px_1fr_auto]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-28 w-full rounded-2xl object-cover sm:h-full sm:w-[120px]"
                />

                <div>
                  <p className="mb-2 text-xs uppercase tracking-[0.16em] text-teal-700">{item.category}</p>
                  <h2 className="mb-2 text-xl font-semibold text-stone-900">{item.name}</h2>
                  <p className="text-sm text-stone-600">{item.shortDescription}</p>
                </div>

                <div className="flex min-w-[140px] flex-col items-end justify-between gap-4">
                  <p className="text-lg font-semibold text-stone-900">${item.price.toFixed(2)}</p>
                  <div className="flex items-center gap-2 rounded-full border border-stone-300 bg-stone-100 px-2 py-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="h-7 w-7 rounded-full bg-white text-sm text-stone-700 shadow-sm"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="h-7 w-7 rounded-full bg-white text-sm text-stone-700 shadow-sm"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs font-semibold uppercase tracking-[0.12em] text-rose-600 transition hover:text-rose-700"
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="h-fit rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_20px_70px_rgba(32,33,36,0.12)] backdrop-blur">
          <h2 className="mb-6 font-display text-3xl text-stone-900">Order Summary</h2>
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between text-stone-600">
              <span>Subtotal</span>
              <span className="font-medium text-stone-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-stone-600">
              <span>Shipping</span>
              <span className="font-medium text-stone-900">${shipping.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-stone-600">
              <span>Tax (8%)</span>
              <span className="font-medium text-stone-900">${tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-stone-200 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-base font-semibold uppercase tracking-[0.12em] text-stone-700">Total</span>
                <span className="text-2xl font-semibold text-stone-900">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <button className="mt-8 w-full rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:-translate-y-0.5 hover:bg-stone-800">
            Secure Checkout
          </button>
          <p className="mt-3 text-center text-xs text-stone-500">Encrypted payment and tracked delivery worldwide.</p>
        </aside>
      </main>
      <Footer />
    </div>
  );
}
