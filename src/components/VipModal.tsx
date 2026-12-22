"use client";

import React, { useState } from "react";
import { CheckCircle2, Crown, X } from "lucide-react";
import { useElvora } from "@/context/ElvoraContext";
import { LOYALTY_TIERS } from "@/lib/store-data";

export function VipModal() {
  const { vipModalOpen, setVipModalOpen } = useElvora();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!vipModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setNote("");
    setVipModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        onClick={resetAndClose}
        aria-label="Close VIP modal"
        className="absolute inset-0 bg-[#191624]/60 backdrop-blur-xs"
      />

      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#faf8f5] border border-[#6247aa]/15 shadow-2xl">
        <div className="sticky top-0 z-10 px-6 py-5 bg-[#191330] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-400/20 text-amber-300 flex items-center justify-center">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-purple-300 font-semibold">
                VIP Private Circle & Rewards
              </p>
              <h2 className="font-editorial text-3xl font-semibold leading-none mt-0.5">
                Level Tiers & VIP Access
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Tiers Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {LOYALTY_TIERS.map((tier) => (
              <div
                key={tier.level}
                className={`p-4 rounded-2xl border ${tier.accent}`}
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] font-bold">
                  <span>Level {tier.level}</span>
                  <Crown className="w-3.5 h-3.5" />
                </div>
                <p className="font-editorial text-2xl font-semibold mt-1">
                  {tier.name}
                </p>
                <p className="text-xs font-bold mt-1">{tier.thresholdLabel}</p>
                <p className="text-[11px] opacity-85 mt-1.5 leading-relaxed">
                  {tier.benefit}
                </p>
              </div>
            ))}
          </div>

          {/* VIP Membership Request Form */}
          <div className="p-5 rounded-2xl bg-white border border-[#6247aa]/12">
            <h3 className="font-editorial text-2xl font-semibold text-[#191624]">
              VIP Membership Request
            </h3>
            <p className="text-xs text-[#645f73] mt-1">
              Submit your request to unlock priority concierge privileges and
              track your Bronze to Platinum tier rewards.
            </p>

            {submitted ? (
              <div className="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold">
                    VIP request received for {name}
                  </p>
                  <p className="text-xs mt-0.5 text-emerald-800">
                    Our concierge team will review {email} and follow up with
                    your VIP Circle confirmation. (Local preview mode — connect
                    your backend endpoint to persist requests.)
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#645f73] block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm focus:outline-none focus:border-[#6247aa]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#645f73] block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm focus:outline-none focus:border-[#6247aa]"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#645f73] block mb-1">
                    Optional Note
                  </label>
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Share collections or private drops you are interested in..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm focus:outline-none focus:border-[#6247aa]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  Request VIP ✦
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
