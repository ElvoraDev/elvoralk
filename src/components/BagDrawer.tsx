"use client";

import React from "react";
import Link from "next/link";
import {
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useElvora } from "@/context/ElvoraContext";
import { BRAND, formatLkr } from "@/lib/store-data";

export function BagDrawer() {
  const {
    cart,
    wishlist,
    cartCount,
    cartSubtotal,
    bagOpen,
    bagTab,
    setBagOpen,
    setBagTab,
    setCheckoutOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    addToCart,
    toggleWishlist,
  } = useElvora();

  if (!bagOpen) return null;

  const threshold = BRAND.freeDeliveryThresholdLkr;
  const remaining = Math.max(0, threshold - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / threshold) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <button
        type="button"
        onClick={() => setBagOpen(false)}
        aria-label="Close drawer"
        className="absolute inset-0 bg-[#191624]/55 backdrop-blur-xs"
      />

      {/* Drawer Panel */}
      <aside className="relative w-full max-w-md bg-[#faf8f5] h-full shadow-2xl border-l border-[#6247aa]/15 flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#6247aa]/12 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#6247aa] font-semibold">
              ELVORA Boutique
            </p>
            <h2 className="font-editorial text-3xl font-semibold text-[#191624] leading-none mt-0.5">
              Your Selection
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setBagOpen(false)}
            className="p-2 rounded-full border border-[#6247aa]/20 hover:bg-[#efeaf9] text-[#191624]"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 border-b border-[#6247aa]/12 bg-white/60">
          <button
            type="button"
            onClick={() => setBagTab("bag")}
            className={`py-3.5 text-xs uppercase tracking-[0.16em] font-semibold flex items-center justify-center gap-2 transition-colors ${
              bagTab === "bag"
                ? "text-[#6247aa] border-b-2 border-[#6247aa] bg-[#f7f4fc]"
                : "text-[#645f73] hover:text-[#191624]"
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Shopping Bag ({cartCount})</span>
          </button>
          <button
            type="button"
            onClick={() => setBagTab("wishlist")}
            className={`py-3.5 text-xs uppercase tracking-[0.16em] font-semibold flex items-center justify-center gap-2 transition-colors ${
              bagTab === "wishlist"
                ? "text-[#6247aa] border-b-2 border-[#6247aa] bg-[#f7f4fc]"
                : "text-[#645f73] hover:text-[#191624]"
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>Wishlist ({wishlist.length})</span>
          </button>
        </div>

        {/* Free Delivery Progress Bar */}
        {bagTab === "bag" && (
          <div className="px-6 py-4 bg-[#f7f4fc] border-b border-[#6247aa]/10">
            <div className="flex items-center gap-2 text-xs text-[#191624] font-medium mb-2">
              <Truck className="w-4 h-4 text-[#6247aa] shrink-0" />
              {remaining === 0 ? (
                <span>
                  You&apos;ve unlocked{" "}
                  <strong>Complimentary Worldwide Delivery</strong>!
                </span>
              ) : (
                <span>
                  Complimentary Worldwide Delivery over{" "}
                  <strong>{formatLkr(threshold)}</strong>
                  {cartSubtotal > 0 && ` (${formatLkr(remaining)} away)`}
                </span>
              )}
            </div>
            <div className="h-2 w-full rounded-full bg-[#efeaf9] overflow-hidden">
              <div
                className="h-full bg-[#6247aa] rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {bagTab === "bag" ? (
            cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-14 h-14 rounded-full bg-[#efeaf9] text-[#6247aa] flex items-center justify-center mb-4">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <p className="font-editorial text-2xl font-semibold text-[#191624]">
                  Your bag is currently empty
                </p>
                <p className="text-sm text-[#645f73] mt-1 max-w-xs">
                  Explore our curated store catalogue to discover distinctive
                  pieces.
                </p>
                <Link
                  href="/store"
                  onClick={() => setBagOpen(false)}
                  className="mt-6 px-6 py-2.5 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  Explore Store
                </Link>
              </div>
            ) : (
              <ul className="space-y-4">
                {cart.map(({ product, quantity }) => (
                  <li
                    key={product.id}
                    className="p-4 rounded-2xl border border-[#6247aa]/12 bg-white flex items-start gap-4"
                  >
                    <div className="w-16 h-16 rounded-xl bg-[#efeaf9] flex items-center justify-center shrink-0 text-[#6247aa] font-editorial text-2xl font-semibold">
                      {product.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-[#191624] truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#645f73]">
                        {product.collectionName}
                      </p>
                      <p className="text-sm font-semibold text-[#6247aa] mt-1">
                        {formatLkr(product.priceLkr)}
                      </p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#6247aa]/20 px-2 py-1">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity - 1)
                            }
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3 text-[#191624]" />
                          </button>
                          <span className="text-xs font-semibold w-5 text-center">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity + 1)
                            }
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3 text-[#191624]" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          className="text-[#645f73] hover:text-rose-600 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )
          ) : wishlist.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#efeaf9] text-[#6247aa] flex items-center justify-center mb-4">
                <Heart className="w-6 h-6" />
              </div>
              <p className="font-editorial text-2xl font-semibold text-[#191624]">
                No saved pieces yet
              </p>
              <p className="text-sm text-[#645f73] mt-1 max-w-xs">
                Save your favourite finds here while browsing the collection.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {wishlist.map((product) => (
                <li
                  key={product.id}
                  className="p-4 rounded-2xl border border-[#6247aa]/12 bg-white flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-[#191624] truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#6247aa] font-semibold">
                      {formatLkr(product.priceLkr)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="px-3 py-1.5 rounded-full bg-[#6247aa] text-white text-[11px] font-semibold"
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product)}
                      className="p-1.5 text-[#645f73] hover:text-rose-600"
                      aria-label="Remove from wishlist"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Actions */}
        {bagTab === "bag" && (
          <div className="px-6 py-5 border-t border-[#6247aa]/12 bg-white space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#645f73]">Subtotal</span>
              <span className="font-semibold text-[#191624]">
                {formatLkr(cartSubtotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setBagOpen(false);
                setCheckoutOpen(true);
              }}
              className="w-full py-3 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white text-xs font-semibold uppercase tracking-[0.18em] shadow-md shadow-[#6247aa]/20 transition-all"
            >
              Checkout Bag Items →
            </button>
            <button
              type="button"
              onClick={clearCart}
              disabled={cart.length === 0}
              className="w-full py-2.5 rounded-full border border-[#6247aa]/20 text-[#645f73] hover:text-[#191624] hover:border-[#6247aa]/40 text-xs font-semibold uppercase tracking-[0.14em] disabled:opacity-40 transition-colors"
            >
              Clear Shopping Bag
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
