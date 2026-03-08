import { useMemo, useState } from "react";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import products from "../data/products";
import type { Product } from "../types/product";

type CategoryFilter = "All" | Product["category"];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((product) => product.category)))] as CategoryFilter[],
    []
  );

  const filteredProducts = useMemo(
    () => (activeCategory === "All" ? products : products.filter((product) => product.category === activeCategory)),
    [activeCategory]
  );

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#f7eee3,_#f4f8f9_55%,_#f0ece6)] text-stone-900">
      <Navbar />
      <Hero />

      <section id="products" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">Featured Pieces</p>
            <h2 className="font-display text-4xl text-stone-900 md:text-5xl">Luxury Edit For 2026</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                  activeCategory === category
                    ? "bg-stone-900 text-white"
                    : "border border-stone-300 bg-white/80 text-stone-700 hover:border-stone-500"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section id="benefits" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-6 rounded-[2rem] border border-white/70 bg-white/70 p-8 shadow-[0_20px_70px_rgba(32,33,36,0.12)] backdrop-blur md:grid-cols-3">
          <article>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Premium Build</p>
            <h3 className="mt-3 text-2xl font-semibold text-stone-900">Component-Based</h3>
            <p className="mt-2 text-sm text-stone-600">Reusable architecture for fast customization across client brands.</p>
          </article>
          <article>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Strong UX</p>
            <h3 className="mt-3 text-2xl font-semibold text-stone-900">Conversion Focused</h3>
            <p className="mt-2 text-sm text-stone-600">Clear product hierarchy, quick CTA actions, and polished cart summary flow.</p>
          </article>
          <article>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Responsive First</p>
            <h3 className="mt-3 text-2xl font-semibold text-stone-900">Portfolio Ready</h3>
            <p className="mt-2 text-sm text-stone-600">Balanced spacing and premium visual rhythm for desktop and mobile screens.</p>
          </article>
        </div>
      </section>

      <section id="story" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
          <div className="rounded-[2rem] border border-stone-200/70 bg-[#f3e8db] p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-800">Brand Story</p>
            <h3 className="mt-3 font-display text-4xl text-stone-900">Designing Aspirational Ecommerce Experiences</h3>
            <p className="mt-4 text-sm leading-relaxed text-stone-700">
              LuxeStore was rebuilt to present high-end visual quality with maintainable React structure. This makes it a
              strong showcase project for attracting premium fashion and lifestyle clients on Fiverr.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/60 bg-white/80 p-8 shadow-[0_20px_70px_rgba(32,33,36,0.1)]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">Project Highlights</p>
            <ul className="mt-4 space-y-3 text-sm text-stone-700">
              <li>• Modern React + TypeScript structure</li>
              <li>• Premium typography and atmospheric background layers</li>
              <li>• Interactive product filters and dynamic cart controls</li>
              <li>• Consistent visual language across all pages</li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
