"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Lock, Store } from "lucide-react";

export default function SellerLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(true);
  };

  return (
    <div className="bg-[#faf8f5] min-h-[70vh] py-16 px-4 sm:px-8 flex items-center">
      <div className="max-w-md w-full mx-auto rounded-3xl bg-white border border-[#6247aa]/15 p-8 sm:p-10 shadow-sm">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#efeaf9] text-[#6247aa] flex items-center justify-center mb-4">
            <Store className="w-6 h-6" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#6247aa] font-semibold">
            Approved Partners
          </p>
          <h1 className="font-editorial text-4xl font-semibold text-[#191624] mt-1">
            Seller Sign In
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label className="text-xs font-semibold text-[#191624] block mb-1.5">
              Business Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seller@brand.com"
              className="w-full px-4 py-2.5 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm focus:outline-none focus:border-[#6247aa]"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#191624] block mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm focus:outline-none focus:border-[#6247aa]"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            Sign In to Seller Panel
          </button>
        </form>

        {notice && (
          <p className="mt-4 p-3 rounded-xl bg-[#f7f4fc] border border-[#6247aa]/15 text-xs text-[#4c3589] text-center">
            Local UI preview: connect your authentication backend to enable live
            seller portal sessions.
          </p>
        )}

        <p className="mt-6 text-center text-xs text-[#645f73]">
          New brand?{" "}
          <Link
            href="/seller/register"
            className="text-[#6247aa] font-semibold hover:underline"
          >
            Register as a seller →
          </Link>
        </p>
      </div>
    </div>
  );
}
