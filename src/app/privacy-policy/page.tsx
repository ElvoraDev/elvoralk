import React from "react";
import Link from "next/link";
import { BRAND } from "@/lib/store-data";

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#faf8f5] py-16 px-4 sm:px-8">
      <article className="max-w-3xl mx-auto bg-white rounded-3xl border border-[#6247aa]/12 p-8 sm:p-12 shadow-sm space-y-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#6247aa] font-semibold">
            Last updated: {BRAND.lastPolicyUpdate}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#191624] mt-2">
            Privacy Policy
          </h1>
        </div>

        <section className="space-y-3 text-sm text-[#645f73] leading-relaxed">
          <h2 className="font-editorial text-2xl font-semibold text-[#191624]">
            1. Information We Collect
          </h2>
          <p>
            ELVORA may collect contact details (such as your name, email
            address, phone number, and delivery address), order details, payment
            information, WhatsApp and email messages exchanged with our
            concierge, and technical usage data required to operate the store.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#645f73] leading-relaxed">
          <h2 className="font-editorial text-2xl font-semibold text-[#191624]">
            2. How We Use Your Data
          </h2>
          <p>
            Information is used to fulfil orders, provide customer concierge
            support, administer VIP Circle rewards, review seller registrations,
            and send private drop alerts when you subscribe.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#645f73] leading-relaxed">
          <h2 className="font-editorial text-2xl font-semibold text-[#191624]">
            3. Contact for Privacy Enquiries
          </h2>
          <p>
            Questions regarding this Privacy Policy may be sent to{" "}
            <a
              href={`mailto:${BRAND.email}`}
              className="text-[#6247aa] font-semibold hover:underline"
            >
              {BRAND.email}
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
