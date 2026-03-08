export default function Footer() {
  return (
    <footer className="border-t border-stone-200/80 bg-[#f4ede4]">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 md:grid-cols-3">
        <div>
          <h3 className="font-display text-3xl text-stone-900">LUXESTORE</h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-600">
            Crafted ecommerce experience with elegant typography, premium visuals, and conversion-focused interactions.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-stone-900">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm text-stone-600">
            <li>support@luxestore.com</li>
            <li>+880 1700 000000</li>
            <li>Dhaka, Bangladesh</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-stone-900">Portfolio Ready</h4>
          <p className="mt-4 text-sm leading-relaxed text-stone-600">
            Optimized as a Fiverr showcase with strong visual hierarchy, responsive sections, and full product-to-cart flow.
          </p>
        </div>
      </div>
      <div className="border-t border-stone-200 px-6 py-5 text-center text-xs uppercase tracking-[0.12em] text-stone-500">
        © 2026 LuxeStore. All rights reserved.
      </div>
    </footer>
  );
}
