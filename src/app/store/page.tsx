"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Award, Search, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { BRAND, formatLkr, INITIAL_PRODUCTS } from "@/lib/store-data";

export default function StorePage() {
  const [filter, setFilter] = useState<"all" | "craft-vault">("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  const products = useMemo(() => {
    return INITIAL_PRODUCTS.filter((p) => {
      if (filter !== "all" && p.collectionSlug !== filter) return false;
      if (
        search.trim() &&
        !`${p.name} ${p.collectionName} ${p.description}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [filter, search]);

  return (
    <div className="bg-[#faf8f5] min-h-[70vh]">
      {/* Banner */}
      <div className="bg-[#f7f4fc] border-b border-[#6247aa]/12 py-3 px-4 text-center">
        <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#4c3589]">
          <Truck className="w-4 h-4 text-[#6247aa]" />
          Complimentary Worldwide Delivery on orders over{" "}
          {formatLkr(BRAND.freeDeliveryThresholdLkr)}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#6247aa]/12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#6247aa] font-semibold">
              ELVORA Boutique
            </p>
            <h1 className="font-editorial text-5xl sm:text-6xl font-semibold text-[#191624] mt-2">
              Store Catalogue
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#6247aa]/15 text-xs font-semibold text-[#191624]">
              <Award className="w-4 h-4 text-[#6247aa]" />
              100% Authentic · Certified Quality
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#6247aa]/15 text-xs font-semibold text-[#191624]">
              <ShieldCheck className="w-4 h-4 text-[#6247aa]" />
              Safe & Secure · Verified Platform
            </span>
          </div>
        </div>

        {/* Filters, Search, Sort */}
        <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                filter === "all"
                  ? "bg-[#6247aa] text-white"
                  : "border border-[#6247aa]/20 bg-white text-[#191624] hover:bg-[#efeaf9]"
              }`}
            >
              All Pieces
            </button>
            <button
              type="button"
              onClick={() => setFilter("craft-vault")}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                filter === "craft-vault"
                  ? "bg-[#6247aa] text-white"
                  : "border border-[#6247aa]/20 bg-white text-[#191624] hover:bg-[#efeaf9]"
              }`}
            >
              Craft Vault
            </button>
            <span className="text-xs font-semibold text-[#645f73] ml-2">
              {products.length} PIECES
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#645f73] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search pieces..."
                className="pl-10 pr-4 py-2.5 rounded-full border border-[#6247aa]/20 bg-white text-sm w-full sm:w-64 focus:outline-none focus:border-[#6247aa]"
              />
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-4 py-2.5 rounded-full border border-[#6247aa]/20 bg-white text-xs font-semibold uppercase tracking-[0.14em] text-[#191624] focus:outline-none focus:border-[#6247aa]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Sort: Price Low to High</option>
              <option value="price-desc">Sort: Price High to Low</option>
            </select>
          </div>
        </div>

        {/* Empty State */}
        <div className="mt-6 rounded-3xl border border-dashed border-[#6247aa]/25 bg-[#f7f4fc] p-16 text-center">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#efeaf9] text-[#6247aa] flex items-center justify-center mb-4">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#191624]">
            New collections arriving soon.
          </h2>
          <p className="text-sm text-[#645f73] mt-2 max-w-md mx-auto">
            Add products to{" "}
            <code className="px-1.5 py-0.5 rounded bg-[#efeaf9] text-[#4c3589]">
              src/lib/store-data.ts
            </code>{" "}
            or connect your database catalogue to display live pieces here.
          </p>
          <Link
            href="/"
            className="inline-block mt-6 px-6 py-2.5 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
