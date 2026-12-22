import React from "react";
import Link from "next/link";
import { BRAND } from "@/lib/store-data";

export default function ReturnPolicyPage() {
  return (
    <div className="bg-[#faf8f5] py-16 px-4 sm:px-8">
      <article className="max-w-3xl mx-auto bg-white rounded-3xl border border-[#6247aa]/12 p-8 sm:p-12 shadow-sm space-y-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#6247aa] font-semibold">
            Last updated: {BRAND.lastPolicyUpdate}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#191624] mt-2">
            Return & Refund Policy
          </h1>
        </div>

        <section className="space-y-3 text-sm text-[#645f73] leading-relaxed">
          <h2 className="font-editorial text-2xl font-semibold text-[#191624]">
            1. 14-Day Return Window
          </h2>
          <p>
            Eligible items purchased through ELVORA may be requested for return
            within <strong>14 days</strong> after delivery. Returned items must
            be unused, in their original condition, and accompanied by original
            packaging and proof of purchase.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#645f73] leading-relaxed">
          <h2 className="font-editorial text-2xl font-semibold text-[#191624]">
            2. Non-Returnable Items
          </h2>
          <p>
            Bespoke, personalised, hygiene-sensitive, and final-sale items are
            excluded from change-of-mind returns.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#645f73] leading-relaxed">
          <h2 className="font-editorial text-2xl font-semibold text-[#191624]">
            3. Requesting a Return
          </h2>
          <p>
            To initiate a return or refund review, contact our concierge at{" "}
            <a
              href={`mailto:${BRAND.email}`}
              className="text-[#6247aa] font-semibold hover:underline"
            >
              {BRAND.email}
            </a>{" "}
            or{" "}
            <a
              href={`tel:${BRAND.phone}`}
              className="text-[#6247aa] font-semibold hover:underline"
            >
              {BRAND.phone}
            </a>{" "}
            with your order reference code.
          </p>
        </section>

        <div className="pt-4 border-t border-[#6247aa]/12">
          <Link
            href="/"
            className="text-xs uppercase tracking-[0.16em] font-semibold text-[#6247aa] hover:underline"
          >
            ← Back to Home
          </Link>
        </div>
      </article>
    </div>
  );
}
