import React from "react";
import Link from "next/link";
import { Mail, Phone, Sparkles, Store } from "lucide-react";
import { BRAND } from "@/lib/store-data";

const DEPARTMENTS = [
  {
    title: "Curation & Luxury",
    description:
      "Discovering distinctive artisan brands, limited editions, and timeless pieces for the ELVORA catalogue.",
  },
  {
    title: "Client Concierge",
    description:
      "Delivering attentive, personalized support across WhatsApp, email, and VIP Circle privileges.",
  },
  {
    title: "Digital & Creative",
    description:
      "Crafting editorial storytelling, brand visuals, and elevated e-commerce experiences.",
  },
];

export default function JoinTeamPage() {
  return (
    <div className="bg-[#faf8f5] min-h-[70vh] py-16 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#efeaf9] text-[#4c3589] text-[10px] font-bold uppercase tracking-[0.22em]">
            <Sparkles className="w-3.5 h-3.5" />
            Still Under Development • Stay Tuned
          </span>
          <h1 className="font-editorial text-5xl sm:text-6xl font-semibold text-[#191624] mt-5">
            Join the ELVORA Team
          </h1>
          <p className="text-sm sm:text-base text-[#645f73] mt-4 leading-relaxed">
            Our dedicated careers portal is currently under development. If
            you&apos;d like to share your portfolio ahead of launch, reach out
            to our concierge team directly.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {DEPARTMENTS.map((dept) => (
            <div
              key={dept.title}
              className="p-7 rounded-3xl bg-white border border-[#6247aa]/12 shadow-sm"
            >
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#6247aa] font-bold">
                {dept.title}
              </p>
              <p className="text-sm text-[#645f73] mt-3 leading-relaxed">
                {dept.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-[#191330] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-purple-300 font-semibold">
              Pre-Launch Portfolio Contact
            </p>
            <div className="mt-3 flex flex-wrap gap-5 text-sm text-white/85">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Mail className="w-4 h-4 text-purple-300" />
                {BRAND.email}
              </a>
              <a
                href={`tel:${BRAND.phone}`}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Phone className="w-4 h-4 text-purple-300" />
                {BRAND.phone}
              </a>
            </div>
          </div>

          <Link
            href="/seller/register"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white text-xs font-semibold uppercase tracking-[0.18em] shrink-0 transition-colors"
          >
            <Store className="w-4 h-4" />
            Sell With ELVORA
          </Link>
        </div>
      </div>
    </div>
  );
}
