import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { COLLECTIONS } from "@/lib/store-data";

export default function CraftVaultPage() {
  const collection = COLLECTIONS[0];

  return (
    <div className="bg-[#faf8f5] min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14">
        <nav className="text-[11px] uppercase tracking-[0.2em] text-[#645f73] font-semibold flex items-center gap-2">
          <Link href="/" className="hover:text-[#6247aa]">
            Home
          </Link>
          <span>/</span>
          <Link href="/#collections" className="hover:text-[#6247aa]">
            Collections
          </Link>
          <span>/</span>
          <span className="text-[#6247aa]">{collection.name}</span>
        </nav>

        <div className="mt-8 rounded-3xl bg-[#191330] text-white p-10 sm:p-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-purple-200 text-[10px] font-bold uppercase tracking-[0.22em]">
            <Sparkles className="w-3.5 h-3.5" />
            {collection.badge}
          </span>
          <h1 className="font-editorial text-5xl sm:text-6xl font-semibold mt-4">
            {collection.name}
          </h1>
          <p className="text-sm sm:text-base text-white/75 mt-3 max-w-xl">
            Curated by {collection.curator}. {collection.tagline}.
          </p>
        </div>

        <div className="mt-10 flex items-center justify-between border-b border-[#6247aa]/12 pb-4">
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#645f73]">
            0 Curated Pieces
          </p>
          <Link
            href="/store"
            className="text-xs uppercase tracking-[0.16em] font-semibold text-[#6247aa] hover:underline"
          >
            Explore All Store Pieces →
          </Link>
        </div>

        <div className="mt-8 rounded-3xl border border-dashed border-[#6247aa]/25 bg-[#f7f4fc] p-16 text-center">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#191624]">
            Creations arriving shortly.
          </h2>
          <p className="text-sm text-[#645f73] mt-2">
            Craft Vault pieces will appear here as soon as they are published.
          </p>
        </div>
      </div>
    </div>
  );
}
