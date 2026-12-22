"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Sparkles } from "lucide-react";

export default function LoginPage() {
  const [notice, setNotice] = useState(false);

  return (
    <div className="bg-[#faf8f5] min-h-[70vh] py-16 px-4 sm:px-8 flex items-center">
      <div className="max-w-md w-full mx-auto rounded-3xl bg-white border border-[#6247aa]/15 p-8 sm:p-10 shadow-sm text-center">
        <div className="w-12 h-12 mx-auto rounded-full bg-[#6247aa] text-white flex items-center justify-center mb-4">
          <Sparkles className="w-5 h-5" />
        </div>
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#6247aa] font-semibold">
          Member Access
        </p>
        <h1 className="font-editorial text-4xl font-semibold text-[#191624] mt-1">
          Sign In to ELVORA
        </h1>
        <p className="text-sm text-[#645f73] mt-3 leading-relaxed">
          Access your VIP Circle rewards, wishlist, private drop alerts, and
          order updates.
        </p>

        <button
          type="button"
          onClick={() => setNotice(true)}
          className="mt-8 w-full inline-flex items-center justify-center gap-3 py-3.5 px-6 rounded-full border border-[#6247aa]/25 bg-[#faf8f5] hover:bg-[#efeaf9] text-[#191624] text-xs font-bold uppercase tracking-[0.16em] transition-colors"
        >
          <span className="w-5 h-5 rounded-full bg-white border border-[#6247aa]/20 flex items-center justify-center font-bold text-[#6247aa]">
            G
          </span>
          <span>Continue with Google</span>
        </button>

        {notice && (
          <p className="mt-4 p-3 rounded-xl bg-[#f7f4fc] border border-[#6247aa]/15 text-xs text-[#4c3589]">
            Firebase Authentication placeholder: add your{" "}
            <code className="font-semibold">NEXT_PUBLIC_FIREBASE_*</code> keys
            in <code className="font-semibold">.env.local</code> to activate
            Google Sign-In.
          </p>
        )}

        <div className="mt-6 pt-5 border-t border-[#6247aa]/10 flex items-center justify-center gap-2 text-xs text-[#645f73]">
          <ShieldCheck className="w-4 h-4 text-[#6247aa]" />
          <span>Secured by Firebase Authentication</span>
        </div>

        <p className="mt-5 text-xs text-[#645f73]">
          Selling with us?{" "}
          <Link
            href="/seller/login"
            className="text-[#6247aa] font-semibold hover:underline"
          >
            Seller Portal →
          </Link>
        </p>

        <p className="mt-2 text-xs text-[#645f73]">
          Administrator?{" "}
          <Link
            href="/admin/login"
            className="text-[#6247aa] font-semibold hover:underline"
          >
            Admin Login →
          </Link>
        </p>
      </div>
    </div>
  );
}
