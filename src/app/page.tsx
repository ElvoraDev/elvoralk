import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { COLLECTIONS, INITIAL_PRODUCTS } from "@/lib/store-data";
import { VipSection } from "@/components/VipSection";

const PILLARS = [
  {
    number: "01",
    title: "Curated Collections",
    description: "Thoughtfully selected pieces",
  },
  {
    number: "02",
    title: "Distinctive Finds",
    description: "Discover something different",
  },
  {
    number: "03",
    title: "Thoughtful Details",
    description: "The art of thoughtful discovery",
  },
];

export default function HomePage() {
  const craftVault = COLLECTIONS[0];

  return (
    <div className="bg-[#faf8f5]">
      {/* 1. Hero Section — Styled with Elegent Escape editorial luxury palette */}
      <section className="relative overflow-hidden bg-[#191330] text-white">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(circle at 20% 20%, #6247aa 0%, transparent 50%), radial-gradient(circle at 80% 70%, #4c3589 0%, transparent 50%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 pt-20 pb-16 sm:pt-28 sm:pb-24">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-purple-200 text-[11px] font-semibold uppercase tracking-[0.26em]">
              <Sparkles className="w-3.5 h-3.5" />
              A World of Exceptional Finds
            </p>

            <h1 className="font-editorial text-5xl sm:text-7xl font-semibold tracking-tight leading-[1.03] mt-6">
              Timeless Elegance.
            </h1>

            <p className="text-base sm:text-lg text-white/80 mt-6 max-w-xl leading-relaxed">
              Discover a carefully curated world of distinctive products,
              thoughtful details and collections chosen to inspire.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <Link
                href="/#collections"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white text-xs font-semibold uppercase tracking-[0.18em] shadow-lg shadow-[#6247aa]/30 transition-all"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/#about"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/25 hover:bg-white/10 text-white text-xs font-semibold uppercase tracking-[0.18em] transition-all"
              >
                <span>Discover ELVORA</span>
              </Link>
            </div>
          </div>

          {/* Three Pillar Cards — Curated with Intention */}
          <div className="mt-16 pt-8 border-t border-white/12">
            <p className="text-[10px] uppercase tracking-[0.28em] text-purple-300 font-semibold mb-5">
              Curated With Intention
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="p-6 rounded-2xl bg-white/6 border border-white/12 backdrop-blur-sm hover:bg-white/10 transition-colors"
                >
                  <span className="font-editorial text-2xl font-semibold text-purple-300">
                    {pillar.number}
                  </span>
                  <h2 className="font-editorial text-2xl font-semibold text-white mt-2">
                    {pillar.title}
                  </h2>
                  <p className="text-sm text-white/70 mt-1">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Collections (#collections) — Clean non-overlapping Craft Vault card */}
      <section
        id="collections"
        className="max-w-7xl mx-auto px-4 sm:px-8 py-24"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#6247aa] font-semibold">
              Find Your Something
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#191624] mt-2">
              The Collections.
            </h2>
          </div>
          <Link
            href="/store"
            className="text-xs uppercase tracking-[0.18em] font-semibold text-[#6247aa] hover:text-[#4c3589] transition-colors"
          >
            Explore All Store Pieces →
          </Link>
        </div>

        <Link
          href={`/collections/${craftVault.slug}`}
          className="group block rounded-3xl overflow-hidden border border-[#6247aa]/15 bg-white shadow-sm hover:shadow-xl hover:shadow-[#6247aa]/10 transition-all"
        >
          <div className="grid md:grid-cols-12">
            {/* Editorial Visual Panel */}
            <div className="md:col-span-5 bg-gradient-to-br from-[#2d1e59] via-[#4c3589] to-[#6247aa] p-8 sm:p-10 flex flex-col justify-between min-h-[260px] text-white">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-white/15 text-[10px] font-bold uppercase tracking-[0.2em]">
                  {craftVault.badge}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-200">
                  elvora
                </span>
              </div>
              <div className="pt-8">
                <p className="text-[11px] uppercase tracking-[0.24em] text-purple-200 font-semibold">
                  Curated Collection
                </p>
                <p className="font-editorial text-4xl sm:text-5xl font-semibold mt-1">
                  {craftVault.name}
                </p>
              </div>
            </div>

            {/* Details Panel — Zero overlapping labels */}
            <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#6247aa] font-semibold">
                  {craftVault.tagline}
                </p>
                <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#191624] mt-2 group-hover:text-[#6247aa] transition-colors">
                  {craftVault.name}
                </h3>
                <p className="text-sm sm:text-base text-[#645f73] mt-3 leading-relaxed max-w-xl">
                  Curated collection by {craftVault.curator}. Thoughtfully
                  selected creations brought together under the ELVORA Edition.
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6247aa] group-hover:translate-x-1 transition-transform">
                  Explore Collection →
                </span>
                <span className="px-3 py-1 rounded-full bg-[#efeaf9] text-[#4c3589] text-[11px] font-semibold">
                  {INITIAL_PRODUCTS.filter(
                    (p) => p.collectionSlug === craftVault.slug
                  ).length}{" "}
                  Curated Pieces
                </span>
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* 3. New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 pb-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#6247aa] font-semibold">
              Newly Added
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#191624] mt-2">
              New Arrivals.
            </h2>
          </div>
          <Link
            href="/store"
            className="text-xs uppercase tracking-[0.18em] font-semibold text-[#6247aa] hover:text-[#4c3589]"
          >
            Explore All Store Pieces →
          </Link>
        </div>

        {INITIAL_PRODUCTS.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#6247aa]/25 bg-[#f7f4fc] p-12 sm:p-16 text-center">
            <p className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#efeaf9] text-[#4c3589] text-[10px] font-bold uppercase tracking-[0.22em]">
              Incoming Creations
            </p>
            <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#191624] mt-4">
              New products arriving soon.
            </h3>
            <p className="text-sm text-[#645f73] max-w-md mx-auto mt-2">
              Newly created products in your store catalogue will automatically
              appear here.
            </p>
            <Link
              href="/store"
              className="inline-flex items-center gap-2 mt-7 px-7 py-3 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white text-xs font-semibold uppercase tracking-[0.18em] shadow-md shadow-[#6247aa]/20 transition-colors"
            >
              <span>Explore Store</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : null}
      </section>

      {/* 4. Brand Showcase Banner */}
      <section className="bg-[#2d1e59] text-white py-20 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-purple-300 font-semibold">
            The World of ELVORA
          </p>
          <h2 className="font-editorial text-4xl sm:text-6xl font-semibold mt-4 leading-tight">
            Discover the extraordinary in the everyday.
          </h2>
          <p className="text-sm sm:text-base text-white/75 max-w-xl mx-auto mt-4">
            A destination for distinctive products, thoughtful craftsmanship and
            exceptional discoveries.
          </p>
          <p className="text-[11px] uppercase tracking-[0.26em] text-purple-300 font-semibold mt-6">
            DISTINCTION • CRAFTSMANSHIP • ELEGANCE
          </p>
          <Link
            href="/store"
            className="inline-flex items-center gap-2 mt-8 px-7 py-3 rounded-full bg-white text-[#191624] hover:bg-[#efeaf9] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
          >
            Explore ELVORA
          </Link>
        </div>
      </section>

      {/* 5. Our Story (#about) */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-8 py-24">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#6247aa] font-semibold">
              Our Story
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#191624] mt-3 leading-tight">
              More than a store. A discovery.
            </h2>
            <p className="text-sm sm:text-base text-[#645f73] mt-5 leading-relaxed">
              ELVORA brings together distinctive products and creative
              collections in one carefully considered destination. Every
              collection is an invitation to discover something different,
              meaningful, and exceptional.
            </p>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6247aa] font-semibold mt-5">
              THOUGHTFULLY SELECTED • CRAFTED TO INSPIRE
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <Link
                href="/store"
                className="px-6 py-3 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
              >
                Explore Store
              </Link>
              <Link
                href="/#collections"
                className="px-6 py-3 rounded-full border border-[#6247aa]/25 hover:bg-[#efeaf9] text-[#191624] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
              >
                Collections
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-gradient-to-br from-[#efeaf9] via-[#f7f4fc] to-white border border-[#6247aa]/15 p-10 sm:p-14 text-center">
              <p className="font-editorial text-5xl sm:text-6xl font-semibold text-[#6247aa]">
                elvora.
              </p>
              <p className="text-xs uppercase tracking-[0.26em] text-[#4c3589] font-semibold mt-4">
                Discover the Art of Living
              </p>
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#6247aa]/15 pt-6 text-xs text-[#645f73]">
                <div>
                  <p className="font-editorial text-2xl font-semibold text-[#191624]">
                    100%
                  </p>
                  <p>Authentic</p>
                </div>
                <div>
                  <p className="font-editorial text-2xl font-semibold text-[#191624]">
                    14 Days
                  </p>
                  <p>Easy Returns</p>
                </div>
                <div>
                  <p className="font-editorial text-2xl font-semibold text-[#191624]">
                    Worldwide
                  </p>
                  <p>Delivery</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Seller Partnership Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 pb-24">
        <div className="rounded-3xl bg-[#191330] text-white p-10 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.24em] text-amber-300 font-semibold">
              <Star className="w-3.5 h-3.5" />
              Partner With ELVORA
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold mt-3 leading-tight">
              Want to sell your product on our website? Join with us.
            </h2>
            <p className="text-sm sm:text-base text-white/75 mt-4 leading-relaxed">
              Introduce your curated pieces to a community that values
              distinction and quality. Submit your brand registration request
              and become an official ELVORA seller.
            </p>
            <div className="flex flex-wrap gap-2 mt-6">
              {["OWN COLLECTION", "SELLER PANEL", "WORLDWIDE"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-semibold uppercase tracking-[0.18em] text-purple-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <Link
              href="/seller/register"
              className="px-7 py-3.5 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white text-xs font-semibold uppercase tracking-[0.18em] text-center transition-colors"
            >
              Register Here →
            </Link>
            <Link
              href="/seller/login"
              className="px-7 py-3.5 rounded-full border border-white/25 hover:bg-white/10 text-white text-xs font-semibold uppercase tracking-[0.18em] text-center transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* 7. VIP Private Circle & Rewards */}
      <VipSection />
    </div>
  );
}
