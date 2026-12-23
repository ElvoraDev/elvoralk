"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Megaphone } from "lucide-react";
import { AdBanner, loadPlatformData } from "@/lib/platform-store";

export function HomeAdSlider() {
  const [ads, setAds] = useState<AdBanner[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const refresh = () => {
      const data = loadPlatformData();
      const approved = data.ads.filter((ad) => ad.status === "approved");
      setAds(approved);
      setCurrentIndex((prev) => (approved.length > 0 ? prev % approved.length : 0));
    };

    refresh();
    window.addEventListener("elvora-platform-updated", refresh);
    return () => window.removeEventListener("elvora-platform-updated", refresh);
  }, []);

  // Automatically slide to next ad every 2 seconds
  useEffect(() => {
    if (ads.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ads.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [ads.length]);

  if (ads.length === 0) return null;

  const activeAd = ads[currentIndex] || ads[0];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 pb-4">
      <div className="flex items-center justify-between mb-4">
        <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#3b1d7a] font-semibold">
          <Megaphone className="w-3.5 h-3.5" />
          Featured Spotlights &amp; Ads
        </p>
        <div className="flex items-center gap-1.5">
          {ads.map((ad, idx) => (
            <button
              key={ad.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Show ad ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? "w-7 bg-[#3b1d7a]"
                  : "w-2 bg-[#3b1d7a]/25 hover:bg-[#3b1d7a]/50"
              }`}
            />
          ))}
        </div>
      </div>

      <div
        className="relative overflow-hidden rounded-3xl text-white p-7 sm:p-10 shadow-lg transition-all duration-500"
        style={{
          background: `linear-gradient(135deg, ${activeAd.accentFrom} 0%, ${activeAd.accentTo} 100%)`,
        }}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-purple-200 text-[10px] font-bold uppercase tracking-[0.2em]">
              {activeAd.badge}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold mt-3 leading-tight">
              {activeAd.title}
            </h2>
            <p className="text-sm sm:text-base text-white/80 mt-2 leading-relaxed">
              {activeAd.subtitle}
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href={activeAd.ctaHref || "/store"}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black hover:bg-[#ebe4f8] text-xs font-bold uppercase tracking-[0.16em] transition-colors"
            >
              <span>{activeAd.ctaLabel || "Explore"}</span>
              <ArrowRight className="w-4 h-4 text-[#3b1d7a]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
