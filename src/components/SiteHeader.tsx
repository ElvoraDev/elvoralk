"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  ChevronDown,
  Heart,
  Menu,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { useElvora } from "@/context/ElvoraContext";
import { BRAND, COLLECTIONS } from "@/lib/store-data";

export function SiteHeader() {
  const pathname = usePathname();
  const {
    cartCount,
    wishlist,
    unreadCount,
    setBagOpen,
    setNotificationsOpen,
  } = useElvora();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Announcement Bar */}
      <div className="bg-[#191330] text-[#efeaf9] text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] py-2 px-4 text-center">
        {BRAND.announcement}
      </div>

      {/* Main Navigation — Elegent Escape light editorial bar */}
      <div className="border-b border-[#6247aa]/12 bg-[#faf8f5]/92 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 rounded-full bg-[#6247aa] text-white flex items-center justify-center shadow-sm shadow-[#6247aa]/25 group-hover:bg-[#4c3589] transition-colors">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="font-editorial text-3xl font-semibold tracking-tight leading-none text-[#191624]">
                {BRAND.wordmark}
              </span>
              <span className="text-[9px] uppercase tracking-[0.24em] text-[#6247aa] font-semibold mt-0.5">
                Discover the Art of Living
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link
              href="/"
              className={`text-xs uppercase tracking-[0.18em] font-semibold transition-colors ${
                pathname === "/"
                  ? "text-[#6247aa]"
                  : "text-[#191624]/80 hover:text-[#6247aa]"
              }`}
            >
              Home
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setCollectionsOpen((v) => !v)}
                onBlur={() => setTimeout(() => setCollectionsOpen(false), 180)}
                className={`inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] font-semibold transition-colors ${
                  pathname.startsWith("/collections")
                    ? "text-[#6247aa]"
                    : "text-[#191624]/80 hover:text-[#6247aa]"
                }`}
              >
                <span>Collections</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {collectionsOpen && (
                <div className="absolute left-0 mt-3 w-64 rounded-2xl border border-[#6247aa]/15 bg-[#faf8f5] shadow-xl shadow-[#191624]/10 p-2">
                  {COLLECTIONS.map((col) => (
                    <Link
                      key={col.slug}
                      href={`/collections/${col.slug}`}
                      onClick={() => setCollectionsOpen(false)}
                      className="block px-4 py-3 rounded-xl hover:bg-[#efeaf9] transition-colors"
                    >
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6247aa] block">
                        {col.badge}
                      </span>
                      <span className="font-editorial text-xl font-semibold text-[#191624]">
                        {col.name}
                      </span>
                      <span className="text-xs text-[#645f73] block">
                        {col.tagline}
                      </span>
                    </Link>
                  ))}
                  <div className="border-t border-[#6247aa]/10 mt-1 pt-1">
                    <Link
                      href="/store"
                      onClick={() => setCollectionsOpen(false)}
                      className="block px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#6247aa] hover:bg-[#efeaf9] rounded-xl"
                    >
                      Explore All Store Pieces →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/#about"
              className="text-xs uppercase tracking-[0.18em] font-semibold text-[#191624]/80 hover:text-[#6247aa] transition-colors"
            >
              Our Story
            </Link>

            <Link
              href="/#contact"
              className="text-xs uppercase tracking-[0.18em] font-semibold text-[#191624]/80 hover:text-[#6247aa] transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <Link
              href="/store"
              className="px-4 py-2 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white text-[11px] font-semibold uppercase tracking-[0.18em] shadow-sm shadow-[#6247aa]/25 transition-all"
            >
              Shop Now
            </Link>

            <button
              type="button"
              onClick={() => setBagOpen(true, "bag")}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[#6247aa]/20 bg-white/70 hover:bg-[#efeaf9] text-[#191624] text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors"
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#6247aa]" />
              <span>Cart {cartCount}</span>
            </button>

            <button
              type="button"
              onClick={() => setBagOpen(true, "wishlist")}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[#6247aa]/20 bg-white/70 hover:bg-[#efeaf9] text-[#191624] text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors"
              aria-label="Open Wishlist"
            >
              <Heart className="w-3.5 h-3.5 text-[#6247aa]" />
              <span>{wishlist.length}</span>
            </button>

            <button
              type="button"
              onClick={() => setNotificationsOpen(true)}
              className="relative p-2 rounded-full border border-[#6247aa]/20 bg-white/70 hover:bg-[#efeaf9] text-[#191624] transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4 text-[#6247aa]" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#6247aa] text-white text-[9px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#6247aa]/25 text-[#191624] hover:border-[#6247aa] hover:text-[#6247aa] text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              <User className="w-3.5 h-3.5 text-[#6247aa]" />
              <span>Sign In</span>
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setNotificationsOpen(true)}
              className="relative p-2 rounded-full border border-[#6247aa]/20 text-[#191624]"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4 text-[#6247aa]" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#6247aa] text-white text-[9px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setBagOpen(true, "bag")}
              className="relative p-2 rounded-full border border-[#6247aa]/20 text-[#191624]"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4 text-[#6247aa]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#6247aa] text-white text-[9px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="p-2 rounded-xl border border-[#6247aa]/20 text-[#191624] hover:bg-[#efeaf9]"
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
          <div className="lg:hidden border-t border-[#6247aa]/10 bg-[#faf8f5] px-6 py-5 space-y-3">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-sm font-semibold text-[#191624] hover:text-[#6247aa]"
            >
              Home
            </Link>
            <Link
              href="/collections/craft-vault"
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-sm font-semibold text-[#191624] hover:text-[#6247aa]"
            >
              Collections — Craft Vault
            </Link>
            <Link
              href="/#about"
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-sm font-semibold text-[#191624] hover:text-[#6247aa]"
            >
              Our Story
            </Link>
            <Link
              href="/track-order"
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-sm font-semibold text-[#191624] hover:text-[#6247aa]"
            >
              Track Order
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 text-sm font-semibold text-[#191624] hover:text-[#6247aa]"
            >
              Contact
            </Link>
            <div className="pt-3 border-t border-[#6247aa]/10 flex flex-wrap gap-2">
              <Link
                href="/store"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-4 py-2.5 rounded-full bg-[#6247aa] text-white text-xs font-semibold uppercase tracking-[0.16em]"
              >
                Shop Now
              </Link>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-4 py-2.5 rounded-full border border-[#6247aa]/25 text-[#191624] text-xs font-semibold uppercase tracking-[0.16em]"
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
