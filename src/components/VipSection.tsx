"use client";

import React, { useState } from "react";
import { CheckCircle2, Crown, Sparkles } from "lucide-react";
import { useElvora } from "@/context/ElvoraContext";

export function VipSection() {
  const { setVipModalOpen } = useElvora();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section
      id="vip"
      className="py-24 px-4 sm:px-8 bg-[#f7f4fc] border-t border-[#6247aa]/10"
    >
      <div className="max-w-4xl mx-auto text-center">
        <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#efeaf9] text-[#4c3589] text-[11px] font-semibold uppercase tracking-[0.22em]">
          <Sparkles className="w-3.5 h-3.5" />
          VIP Private Circle & Rewards
        </p>

        <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#191624] mt-5">
          Join the ELVORA VIP Circle
        </h2>

        <p className="text-sm sm:text-base text-[#645f73] max-w-2xl mx-auto mt-4 leading-relaxed">
          Subscribe for private drop alerts or submit a VIP Membership Request
          to unlock priority concierge privileges and track your Bronze to
          Platinum tier rewards.
        </p>

        {/* Newsletter Form */}
        {subscribed ? (
          <div className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>You&apos;re on the ELVORA VIP Private Drop list.</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubscribe}
            className="mt-8 max-w-lg mx-auto flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email for private drops..."
              className="flex-1 px-5 py-3 rounded-full border border-[#6247aa]/25 bg-white text-sm text-[#191624] focus:outline-none focus:border-[#6247aa]"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white text-xs font-semibold uppercase tracking-[0.18em] shadow-md shadow-[#6247aa]/20 transition-colors"
            >
              Join VIP List
            </button>
          </form>
        )}

        <div className="mt-6">
          <button
            type="button"
            onClick={() => setVipModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#6247aa]/30 bg-white hover:bg-[#efeaf9] text-[#4c3589] text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
          >
            <Crown className="w-4 h-4 text-amber-600" />
            <span>View Level Tiers & Request VIP</span>
          </button>
        </div>
      </div>
    </section>
  );
}
