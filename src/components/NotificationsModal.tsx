"use client";

import React from "react";
import Link from "next/link";
import { Bell, Check, User, X } from "lucide-react";
import { useElvora } from "@/context/ElvoraContext";

export function NotificationsModal() {
  const {
    notifications,
    unreadCount,
    notificationsOpen,
    setNotificationsOpen,
    markNotificationRead,
    markAllNotificationsRead,
  } = useElvora();

  if (!notificationsOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        onClick={() => setNotificationsOpen(false)}
        aria-label="Close notifications"
        className="absolute inset-0 bg-[#191624]/55 backdrop-blur-xs"
      />

      <div className="relative w-full max-w-md rounded-3xl bg-[#faf8f5] border border-[#6247aa]/15 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-[#191330] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Bell className="w-4 h-4 text-purple-300" />
            <h2 className="font-editorial text-2xl font-semibold">
              Notifications ({unreadCount})
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="text-[11px] font-semibold text-purple-300 hover:text-white"
              >
                Mark all read
              </button>
            )}
            <button
              type="button"
              onClick={() => setNotificationsOpen(false)}
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-5 space-y-3 max-h-80 overflow-y-auto">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-4 rounded-2xl border transition-colors ${
                n.read
                  ? "bg-white/70 border-[#6247aa]/10"
                  : "bg-[#efeaf9]/60 border-[#6247aa]/25"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-[#191624]">
                    {n.title}
                  </p>
                  <p className="text-xs text-[#645f73] mt-1 leading-relaxed">
                    {n.message}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#6247aa] font-semibold mt-2">
                    {n.timeAgo}
                  </p>
                </div>
                {!n.read && (
                  <button
                    type="button"
                    onClick={() => markNotificationRead(n.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#6247aa] text-white text-[10px] font-semibold shrink-0 hover:bg-[#4c3589]"
                  >
                    <Check className="w-3 h-3" />
                    Mark Read
                  </button>
                )}
              </div>
              <Link
                href={n.href}
                onClick={() => setNotificationsOpen(false)}
                className="inline-block mt-3 text-xs font-semibold text-[#6247aa] hover:underline"
              >
                View in Boutique →
              </Link>
            </div>
          ))}
        </div>

        <div className="px-5 py-4 border-t border-[#6247aa]/12 bg-white flex items-center justify-between gap-3">
          <p className="text-xs text-[#645f73]">
            Sign in for private drop alerts & order updates.
          </p>
          <Link
            href="/login"
            onClick={() => setNotificationsOpen(false)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#6247aa]/25 text-xs font-semibold text-[#191624] hover:border-[#6247aa] hover:text-[#6247aa] shrink-0"
          >
            <User className="w-3.5 h-3.5 text-[#6247aa]" />
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
