import React from "react";
import Link from "next/link";
import { BRAND } from "@/lib/store-data";

export default function TermsPage() {
  return (
    <div className="bg-[#faf8f5] py-16 px-4 sm:px-8">
      <article className="max-w-3xl mx-auto bg-white rounded-3xl border border-[#6247aa]/12 p-8 sm:p-12 shadow-sm space-y-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#6247aa] font-semibold">
            Last updated: {BRAND.lastPolicyUpdate}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#191624] mt-2">
            Terms & Conditions
          </h1>
        </div>

        <section className="space-y-3 text-sm text-[#645f73] leading-relaxed">
          <h2 className="font-editorial text-2xl font-semibold text-[#191624]">
            1. General Access
          </h2>
          <p>
            By accessing or browsing ELVORA, you agree to comply with these
            Terms & Conditions and all applicable laws governing online
            commerce.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#645f73] leading-relaxed">
          <h2 className="font-editorial text-2xl font-semibold text-[#191624]">
            2. Product Descriptions & Accuracy
          </h2>
          <p>
            We strive to display curated pieces accurately. However, colours and
            finishes may vary slightly depending on your screen calibration and
            lighting conditions.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#645f73] leading-relaxed">
          <h2 className="font-editorial text-2xl font-semibold text-[#191624]">
            3. Purchasing Channels
          </h2>
          <p>
            Orders are currently coordinated via our official WhatsApp concierge
            channel. Card (Mastercard/Visa 3D Secure) and PayPal integrations
            will be enabled once announced.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#645f73] leading-relaxed">
          <h2 className="font-editorial text-2xl font-semibold text-[#191624]">
            4. Contact
          </h2>
          <p>
            For any enquiries regarding these terms, reach us at{" "}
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
            </a>
            .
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
