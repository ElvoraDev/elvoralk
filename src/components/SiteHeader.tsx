"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  ChevronDown,
  Globe,
  Heart,
  Menu,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useElvora } from "@/context/ElvoraContext";
import { BRAND, COLLECTIONS } from "@/lib/store-data";
import { CURRENCIES, CurrencyCode } from "@/lib/currency";

export function SiteHeader() {
  const pathname = usePathname();
  const {
    cartCount,
    wishlist,
    unreadCount,
    currency,
    setCurrency,
    setBagOpen,
    setNotificationsOpen,
  } = useElvora();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Announcement Bar */}
      <div className="bg-[#110628] text-[#ebe4f8] text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] py-2 px-4 text-center">
        {BRAND.announcement}
      </div>

      {/* Main Navigation */}
      <div className="border-b border-[#3b1d7a]/15 bg-[#faf8f5]/95 backdrop-blur-md">
        <div className="w-full px-3 sm:px-5 lg:px-6 min-h-20 py-2 flex items-center justify-between gap-3">
          {/* Left Corner: Tightly framed large logoblack.png — no extra text */}
          <Link
            href="/"
            className="flex items-center justify-center shrink-0 overflow-hidden h-12 sm:h-14 w-44 sm:w-56"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logoblack.png"
              alt={BRAND.name}
              className="w-full h-full object-contain scale-[1.8]"
            />
          </Link>

          {/* Center: Desktop Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
            <Link
              href="/"
              className={`text-xs uppercase tracking-[0.18em] font-semibold transition-colors whitespace-nowrap ${
                pathname === "/"
                  ? "text-[#3b1d7a]"
                  : "text-black/80 hover:text-[#3b1d7a]"
              }`}
            >
              Home
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setCollectionsOpen((v) => !v)}
                onBlur={() => setTimeout(() => setCollectionsOpen(false), 180)}
                className={`inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] font-semibold transition-colors whitespace-nowrap ${
                  pathname.startsWith("/collections")
                    ? "text-[#3b1d7a]"
                    : "text-black/80 hover:text-[#3b1d7a]"
                }`}
              >
                <span>Collections</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {collectionsOpen && (
                <div className="absolute left-0 mt-3 w-64 rounded-2xl border border-[#3b1d7a]/20 bg-[#faf8f5] shadow-xl shadow-[#110628]/15 p-2 z-50">
                  {COLLECTIONS.map((col) => (
                    <Link
                      key={col.slug}
                      href={`/collections/${col.slug}`}
                      onClick={() => setCollectionsOpen(false)}
                      className="block px-4 py-3 rounded-xl hover:bg-[#ebe4f8] transition-colors"
                    >
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3b1d7a] block">
                        {col.badge}
                      </span>
                      <span className="font-editorial text-xl font-semibold text-black">
                        {col.name}
                      </span>
                      <span className="text-xs text-[#5a536b] block">
                        {col.tagline}
                      </span>
                    </Link>
                  ))}
                  <div className="border-t border-[#3b1d7a]/10 mt-1 pt-1">
                    <Link
                      href="/store"
                      onClick={() => setCollectionsOpen(false)}
                      className="block px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#3b1d7a] hover:bg-[#ebe4f8] rounded-xl"
                    >
                      Explore All Store Pieces →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/#about"
              className="text-xs uppercase tracking-[0.18em] font-semibold text-black/80 hover:text-[#3b1d7a] transition-colors whitespace-nowrap"
            >
              Our Story
            </Link>

            <Link
              href="/#contact"
              className="text-xs uppercase tracking-[0.18em] font-semibold text-black/80 hover:text-[#3b1d7a] transition-colors whitespace-nowrap"
            >
              Contact
            </Link>
          </nav>

          {/* Right: Actions & Mobile Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden md:flex items-center gap-2">
              <Link
                href="/store"
                className="px-4 py-2 rounded-full bg-[#3b1d7a] hover:bg-[#281058] text-white text-[11px] font-semibold uppercase tracking-[0.18em] shadow-sm shadow-[#3b1d7a]/30 transition-all whitespace-nowrap"
              >
                Shop Now
              </Link>

              <div className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-[#3b1d7a]/25 bg-white/80 text-black text-[11px] font-semibold">
                <Globe className="w-3.5 h-3.5 text-[#3b1d7a]" />
                <select
                  aria-label="Currency"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="bg-transparent text-black text-[11px] font-semibold focus:outline-none cursor-pointer"
                >
                  {Object.values(CURRENCIES).map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} ({c.symbol.trim()})
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => setBagOpen(true, "bag")}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[#3b1d7a]/25 bg-white/80 hover:bg-[#ebe4f8] text-black text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors"
                aria-label="Open Shopping Bag"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#3b1d7a]" />
                <span>{cartCount}</span>
              </button>

              <button
                type="button"
                onClick={() => setBagOpen(true, "wishlist")}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[#3b1d7a]/25 bg-white/80 hover:bg-[#ebe4f8] text-black text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors"
                aria-label="Open Wishlist"
              >
                <Heart className="w-3.5 h-3.5 text-[#3b1d7a]" />
                <span>{wishlist.length}</span>
              </button>

              <button
                type="button"
                onClick={() => setNotificationsOpen(true)}
                className="relative p-2 rounded-full border border-[#3b1d7a]/25 bg-white/80 hover:bg-[#ebe4f8] text-black transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4 text-[#3b1d7a]" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#3b1d7a] text-white text-[9px] font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#3b1d7a]/30 text-black hover:border-[#3b1d7a] hover:text-[#3b1d7a] text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
              >
                <User className="w-3.5 h-3.5 text-[#3b1d7a]" />
                <span>Sign In</span>
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex md:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={() => setBagOpen(true, "bag")}
                className="relative p-2 rounded-full border border-[#3b1d7a]/25 text-black"
                aria-label="Shopping Bag"
              >
                <ShoppingBag className="w-4 h-4 text-[#3b1d7a]" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#3b1d7a] text-white text-[9px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setNotificationsOpen(true)}
                className="relative p-2 rounded-full border border-[#3b1d7a]/25 text-black"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4 text-[#3b1d7a]" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#3b1d7a] text-white text-[9px] font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl border border-[#3b1d7a]/25 text-black hover:bg-[#ebe4f8] shrink-0"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#3b1d7a]/15 bg-[#faf8f5] px-6 py-5 space-y-3">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-sm font-semibold text-black hover:text-[#3b1d7a]"
            >
              Home
            </Link>
            <Link
              href="/collections/craft-vault"
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-sm font-semibold text-black hover:text-[#3b1d7a]"
            >
              Collections — Craft Vault
            </Link>
            <Link
              href="/#about"
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-sm font-semibold text-black hover:text-[#3b1d7a]"
            >
              Our Story
            </Link>
            <Link
              href="/track-order"
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-sm font-semibold text-black hover:text-[#3b1d7a]"
            >
              Track Order
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-sm font-semibold text-black hover:text-[#3b1d7a]"
            >
              Contact
            </Link>
            <div className="pt-2 flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#3b1d7a]" />
              <select
                aria-label="Currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="px-3 py-1.5 rounded-full border border-[#3b1d7a]/25 bg-white text-xs font-semibold text-black"
              >
                {Object.values(CURRENCIES).map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} — {c.name} ({c.symbol.trim()})
                  </option>
                ))}
              </select>
            </div>
            <div className="pt-3 border-t border-[#3b1d7a]/10 flex flex-wrap gap-2">
              <Link
                href="/store"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-4 py-2.5 rounded-full bg-[#3b1d7a] text-white text-xs font-semibold uppercase tracking-[0.16em]"
              >
                Shop Now
              </Link>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-4 py-2.5 rounded-full border border-[#3b1d7a]/30 text-black text-xs font-semibold uppercase tracking-[0.16em]"
              >
                Sign In
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
