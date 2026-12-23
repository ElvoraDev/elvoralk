"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { loadPlatformData, SellerCollection } from "@/lib/platform-store";

const FALLBACK_COLLECTIONS = [
  {
    id: "fallback-1",
    slug: "craft-vault",
    name: "Craft Vault",
    description: "Curated artisan creations brought together under the ELVORA Edition.",
    bannerUrl: "",
    sellerBrand: "ELVORA EDITION",
  },
  {
    id: "fallback-2",
    slug: "craft-vault",
    name: "Heritage Home",
    description: "Hand-finished brass, ceramics, and sculptural objects for modern spaces.",
    bannerUrl: "",
    sellerBrand: "ARTISAN LIVING",
  },
  {
    id: "fallback-3",
    slug: "craft-vault",
    name: "Botanical Luxury",
    description: "Small-batch soy candles and botanical diffusers crafted to inspire.",
    bannerUrl: "",
    sellerBrand: "SIGNATURE SCENTS",
  },
  {
    id: "fallback-4",
    slug: "craft-vault",
    name: "Private Reserve",
    description: "Rare seasonal releases curated exclusively for the ELVORA community.",
    bannerUrl: "",
    sellerBrand: "LIMITED DROP",
  },
];

const GRADIENTS = [
  "from-[#180838] via-[#281058] to-[#3b1d7a]",
  "from-[#110628] via-[#2b1060] to-[#4c1d95]",
  "from-[#1a093b] via-[#3b1d7a] to-[#5b21b6]",
  "from-[#14072e] via-[#281058] to-[#3b1d7a]",
];

export function CollectionsMarquee() {
  const [approvedCols, setApprovedCols] = useState<SellerCollection[]>([]);

  useEffect(() => {
    const refresh = () => {
      const data = loadPlatformData();
      setApprovedCols(
        data.collections.filter((c) => c.status === "approved" && !c.pendingDelete)
      );
    };
    refresh();
    window.addEventListener("elvora-platform-updated", refresh);
    return () => window.removeEventListener("elvora-platform-updated", refresh);
  }, []);

  const baseList =
    approvedCols.length >= 2
      ? approvedCols
      : [
          ...approvedCols,
          ...FALLBACK_COLLECTIONS.filter(
            (fb) => !approvedCols.some((c) => c.name.toLowerCase() === fb.name.toLowerCase())
          ),
        ];

  const items = [...baseList, ...baseList];

  return (
    <div className="relative overflow-hidden py-2 font-sans">
      <div className="elvora-marquee-right gap-5">
        {items.map((col, idx) => (
          <Link
            key={`${col.id}-${idx}`}
            href={`/collections/${col.slug || "craft-vault"}`}
            className="group w-[300px] sm:w-[360px] lg:w-[400px] shrink-0 rounded-3xl overflow-hidden border border-[#3b1d7a]/20 bg-white shadow-sm hover:shadow-xl hover:shadow-[#3b1d7a]/15 transition-all flex flex-col"
          >
            <div
              className={`relative bg-gradient-to-br ${GRADIENTS[idx % GRADIENTS.length]} p-6 sm:p-7 text-white min-h-[180px] flex flex-col justify-between overflow-hidden`}
            >
              {col.bannerUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={col.bannerUrl}
                  alt={col.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-500"
                />
              )}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-black/35 backdrop-blur-xs text-[10px] font-bold uppercase tracking-[0.18em]">
                  {col.sellerBrand || "ELVORA EDITION"}
                </span>
              </div>
              <div className="relative z-10 pt-6">
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {col.name}
                </h3>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <p className="text-sm text-[#5a536b] leading-relaxed">
                {col.description}
              </p>
              <div className="mt-5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#3b1d7a]">
                <span className="inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
