"use client";

import React from "react";
import { CreditCard, MessageCircle, ShieldCheck, X } from "lucide-react";
import { useElvora } from "@/context/ElvoraContext";
import { BRAND, formatLkr } from "@/lib/store-data";

export function CheckoutModal() {
  const { cart, cartSubtotal, checkoutOpen, setCheckoutOpen } = useElvora();

  if (!checkoutOpen) return null;

  const summaryLines =
    cart.length > 0
      ? cart
          .map(
            (i) =>
              `• ${i.product.name} x${i.quantity} (${formatLkr(i.product.priceLkr * i.quantity)})`
          )
          .join("\n")
      : "• General Boutique Enquiry";

  const whatsappText = encodeURIComponent(
    `Hello ELVORA Concierge,\nI would like to place an order:\n${summaryLines}\nSubtotal: ${formatLkr(cartSubtotal)}`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        onClick={() => setCheckoutOpen(false)}
        aria-label="Close checkout"
        className="absolute inset-0 bg-[#191624]/60 backdrop-blur-xs"
      />

      <div className="relative w-full max-w-lg rounded-3xl bg-[#faf8f5] border border-[#6247aa]/15 shadow-2xl overflow-hidden">
        <div className="px-6 py-5 bg-[#191330] text-white flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-purple-300 font-semibold">
              Multi-Piece Checkout
            </p>
            <h2 className="font-editorial text-3xl font-semibold leading-none mt-1">
              Complete Your Order
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCheckoutOpen(false)}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Bag Summary */}
          <div className="p-4 rounded-2xl bg-white border border-[#6247aa]/12 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#645f73] font-semibold">
                Order Subtotal
              </p>
              <p className="font-editorial text-3xl font-semibold text-[#191624]">
                {formatLkr(cartSubtotal)}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#efeaf9] text-[#4c3589] text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Platform
            </span>
          </div>

          {/* WhatsApp Multi-Item Order (Available Now) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.18em] text-[#191624] font-semibold">
                WhatsApp Multi-Item Order
              </p>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider">
                Available Now
              </span>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <a
                href={`https://wa.me/${BRAND.whatsappPrimary}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Primary ({BRAND.phoneDisplay})</span>
              </a>
              <a
                href={`https://wa.me/${BRAND.whatsappAltNumber}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{BRAND.whatsappAltLabel}</span>
              </a>
            </div>
          </div>

          {/* Coming Soon Payment Channels */}
          <div className="pt-4 border-t border-[#6247aa]/12 space-y-2.5">
            <div className="p-3.5 rounded-2xl border border-[#6247aa]/12 bg-white/70 flex items-center justify-between opacity-75">
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-[#6247aa]" />
                <div>
                  <p className="text-sm font-semibold text-[#191624]">
                    Mastercard / Visa Card (3D Secure)
                  </p>
                  <p className="text-xs text-[#645f73]">
                    Instant encrypted card checkout
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#efeaf9] text-[#4c3589] text-[10px] font-bold uppercase tracking-wider">
                Coming Soon!
              </span>
            </div>

            <div className="p-3.5 rounded-2xl border border-[#6247aa]/12 bg-white/70 flex items-center justify-between opacity-75">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-[#6247aa]" />
                <div>
                  <p className="text-sm font-semibold text-[#191624]">PayPal</p>
                  <p className="text-xs text-[#645f73]">
                    International buyer protection
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#efeaf9] text-[#4c3589] text-[10px] font-bold uppercase tracking-wider">
                Coming Soon!
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
