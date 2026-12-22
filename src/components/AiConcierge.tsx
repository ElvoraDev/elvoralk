"use client";

import React, { useState } from "react";
import { RotateCcw, Send, Sparkles, X } from "lucide-react";
import { useElvora } from "@/context/ElvoraContext";
import { BRAND } from "@/lib/store-data";

interface Message {
  id: string;
  role: "assistant" | "user";
  text: string;
}

const INITIAL_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  text: "Welcome to ELVORA. I'm your personal shopping concierge — ask me about our collections, delivery & returns, VIP level tiers, becoming a seller, or direct contact.",
};

const QUICK_PROMPTS = [
  "✨ Products",
  "📦 Delivery & Returns",
  "👑 Levels & VIP",
  "🏪 Become Seller",
  "📞 Contact",
];

function replyFor(query: string): string {
  const q = query.toLowerCase();
  if (q.includes("product") || q.includes("store") || q.includes("craft")) {
    return "Our curated boutique features the Craft Vault collection (/collections/craft-vault) and our full catalogue (/store). New creations appear automatically in New Arrivals as soon as they are published.";
  }
  if (q.includes("delivery") || q.includes("return") || q.includes("refund")) {
    return `We offer Complimentary Worldwide Delivery on orders over LKR ${BRAND.freeDeliveryThresholdLkr.toLocaleString()}. Eligible items may be returned within 14 days of delivery; bespoke, personalised, hygiene-sensitive, and final-sale pieces are excluded for change-of-mind returns.`;
  }
  if (q.includes("vip") || q.includes("level") || q.includes("tier")) {
    return "ELVORA Rewards spans Level 0 Starter (Standard Price), Level 1 Bronze (LKR 10,000), Level 2 Silver (LKR 35,000), Level 3 Gold (LKR 75,000), and Level 4 Platinum (LKR 150,000) with Seller Tier Discounts and priority concierge access.";
  }
  if (q.includes("seller") || q.includes("partner") || q.includes("sell")) {
    return "Artisan brands can apply via /seller/register (Contact Details, Brand & Collection info, optional logo up to 4MB, and Portal Credentials). Approved sellers can sign in anytime at /seller/login.";
  }
  if (q.includes("contact") || q.includes("phone") || q.includes("whatsapp") || q.includes("email") || q.includes("help")) {
    return `For support and help, reach us via WhatsApp Help at ${BRAND.phone} or email us at ${BRAND.email}.`;
  }
  return `Thanks for asking! For tailored assistance with "${query}", browse /store, check /track-order with your reference code, or reach our help desk on ${BRAND.email} / WhatsApp Help (${BRAND.phone}).`;
}

export function AiConcierge() {
  const { aiOpen, setAiOpen } = useElvora();
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    const botMsg: Message = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      text: replyFor(trimmed),
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const reset = () => setMessages([INITIAL_MESSAGE]);

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {aiOpen ? (
        <div className="w-[340px] sm:w-[370px] rounded-3xl bg-[#faf8f5] border border-[#6247aa]/20 shadow-2xl overflow-hidden flex flex-col max-h-[520px]">
          {/* Header */}
          <div className="px-5 py-4 bg-[#191330] text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#6247aa] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-editorial text-xl font-semibold leading-none">
                  elvora. <span className="text-purple-300 font-sans text-xs uppercase tracking-widest">ai</span>
                </p>
                <p className="text-[10px] text-emerald-300 font-medium mt-0.5">
                  Online · Personal Shopping Concierge
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={reset}
                className="p-1.5 rounded-full hover:bg-white/15 text-purple-200"
                aria-label="Reset chat"
                title="Reset"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setAiOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/15 text-purple-200"
                aria-label="Close concierge"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#f7f4fc]/50">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${
                  m.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#6247aa] text-white rounded-br-sm"
                      : "bg-white text-[#191624] border border-[#6247aa]/12 rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-4 py-2.5 border-t border-[#6247aa]/10 bg-white flex gap-1.5 overflow-x-auto">
            {QUICK_PROMPTS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => send(chip)}
                className="px-2.5 py-1 rounded-full bg-[#efeaf9] hover:bg-[#6247aa] hover:text-white text-[#4c3589] text-[10px] font-semibold whitespace-nowrap transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="p-3 border-t border-[#6247aa]/12 bg-[#faf8f5] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask ELVORA AI anything..."
              className="flex-1 px-3.5 py-2 rounded-full border border-[#6247aa]/20 bg-white text-xs focus:outline-none focus:border-[#6247aa]"
            />
            <button
              type="submit"
              className="p-2 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white transition-colors"
              aria-label="Send message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setAiOpen(true)}
          className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white shadow-xl shadow-[#6247aa]/30 transition-all hover:scale-[1.03]"
        >
          <Sparkles className="w-4 h-4" />
          <span className="text-xs font-semibold uppercase tracking-[0.16em]">
            Ask Concierge
          </span>
        </button>
      )}
    </div>
  );
}
