"use client";

import React, { useState } from "react";
import { MessageCircle, PackageSearch, Search } from "lucide-react";
import { BRAND } from "@/lib/store-data";

export default function TrackOrderPage() {
  const [code, setCode] = useState("");
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setSubmittedCode(code.trim().toUpperCase());
  };

  return (
    <div className="bg-[#faf8f5] min-h-[70vh] py-16 px-4 sm:px-8">
      <div className="max-w-xl mx-auto">
        <div className="text-center">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#efeaf9] text-[#6247aa] flex items-center justify-center mb-4">
            <PackageSearch className="w-6 h-6" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#6247aa] font-semibold">
            Client Concierge
          </p>
          <h1 className="font-editorial text-5xl font-semibold text-[#191624] mt-2">
            Track Your Order
          </h1>
          <p className="text-sm text-[#645f73] mt-3">
            Enter your ELVORA order reference code (e.g.{" "}
            <code className="px-1.5 py-0.5 rounded bg-[#efeaf9] text-[#4c3589] font-semibold">
              ELV-8F2K9A
            </code>
            ) to check delivery status.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 p-6 rounded-3xl bg-white border border-[#6247aa]/15 shadow-sm space-y-4"
        >
          <label className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#645f73] block">
            Order Reference Code
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-[#645f73] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="ELV-8F2K9A"
              className="w-full pl-11 pr-4 py-3 rounded-full border border-[#6247aa]/25 bg-[#faf8f5] text-sm uppercase tracking-wider focus:outline-none focus:border-[#6247aa]"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
          >
            Track Order
          </button>
        </form>

        {submittedCode && (
          <div className="mt-6 p-6 rounded-3xl bg-[#f7f4fc] border border-[#6247aa]/20 text-center space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-[#6247aa] font-semibold">
              Reference: {submittedCode}
            </p>
            <p className="text-sm text-[#191624]">
              Live order lookup requires connecting your order database. For
              immediate status updates, message our concierge directly on
              WhatsApp.
            </p>
            <a
              href={`https://wa.me/${BRAND.whatsappPrimary}?text=${encodeURIComponent(`Hello ELVORA Concierge, please check status for order ${submittedCode}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold uppercase tracking-[0.14em]"
            >
              <MessageCircle className="w-4 h-4" />
              Check via WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
