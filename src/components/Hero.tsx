import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-stone-200/60 bg-[radial-gradient(circle_at_20%_10%,_#f3ddc3,_transparent_45%),radial-gradient(circle_at_80%_40%,_#d8ecea,_transparent_42%),linear-gradient(160deg,_#f7f1e8_0%,_#f5f8f8_55%,_#f2ebe2_100%)]">
      <div className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/60 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
            Curated Signature Collection
          </p>
          <h1 className="font-display text-5xl leading-tight text-stone-900 md:text-7xl">
            Premium Fashion
            <span className="block text-teal-800">For Modern Icons</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-700 md:text-lg">
            LuxeStore delivers editorial-grade shopping UI with refined typography, elegant spacing, and high-converting
            product presentation for portfolio-ready ecommerce projects.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#products"
              className="rounded-full bg-stone-900 px-7 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:-translate-y-0.5 hover:bg-stone-800"
            >
              Explore Products
            </a>
            <Link
              to="/cart"
              className="rounded-full border border-stone-300 bg-white/90 px-7 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-stone-900 transition hover:-translate-y-0.5"
            >
              View Cart
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-3xl border border-white/70 bg-white/60 p-6 shadow-[0_20px_50px_rgba(60,64,67,0.12)] backdrop-blur">
            <p className="text-sm uppercase tracking-[0.14em] text-stone-500">Fast Delivery</p>
            <h3 className="mt-3 text-3xl font-semibold text-stone-900">48h</h3>
            <p className="mt-2 text-sm text-stone-600">Premium packaging and global express dispatch.</p>
          </article>
          <article className="rounded-3xl border border-white/70 bg-white/60 p-6 shadow-[0_20px_50px_rgba(60,64,67,0.12)] backdrop-blur sm:mt-8">
            <p className="text-sm uppercase tracking-[0.14em] text-stone-500">Client Rating</p>
            <h3 className="mt-3 text-3xl font-semibold text-stone-900">4.9/5</h3>
            <p className="mt-2 text-sm text-stone-600">Loved for refined design and seamless checkout flow.</p>
          </article>
          <article className="rounded-3xl border border-white/70 bg-white/60 p-6 shadow-[0_20px_50px_rgba(60,64,67,0.12)] backdrop-blur sm:col-span-2">
            <p className="text-sm uppercase tracking-[0.14em] text-stone-500">Portfolio Advantage</p>
            <p className="mt-3 text-lg leading-relaxed text-stone-700">
              Structured sections, reusable components, and polished interactions that present strong value to ecommerce
              clients on Fiverr.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
