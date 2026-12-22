"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Mail,
  Package,
  ShieldCheck,
  Users,
} from "lucide-react";
import { BRAND, COLLECTIONS, INITIAL_PRODUCTS } from "@/lib/store-data";

const ADMIN_EMAIL = "info@elvoralk.com";
const ADMIN_PASS = "Nuwanga@9763";
const SESSION_KEY = "elvora_admin_session";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(SESSION_KEY) === ADMIN_EMAIL) {
        setAuthenticated(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (
      email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() &&
      password === ADMIN_PASS
    ) {
      try {
        localStorage.setItem(SESSION_KEY, ADMIN_EMAIL);
      } catch {
        // ignore storage errors
      }
      setAuthenticated(true);
      return;
    }

    setError("Invalid admin email or password. Please try again.");
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore storage errors
    }
    setAuthenticated(false);
    setPassword("");
  };

  if (authenticated) {
    return (
      <div className="bg-[#faf8f5] min-h-[75vh] py-16 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="rounded-3xl bg-[#191330] text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 shadow-xl">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6247aa]/40 text-purple-200 text-[10px] font-bold uppercase tracking-[0.2em]">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Authenticated</span>
              </div>
              <h1 className="font-editorial text-4xl font-semibold mt-3">
                ELVORA Admin Console
              </h1>
              <p className="text-sm text-white/75 mt-1">
                Signed in as <span className="text-purple-200 font-semibold">{ADMIN_EMAIL}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors self-start sm:self-center"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="rounded-2xl bg-white border border-[#6247aa]/15 p-6 shadow-xs">
              <div className="w-10 h-10 rounded-full bg-[#efeaf9] text-[#6247aa] flex items-center justify-center mb-3">
                <Package className="w-5 h-5" />
              </div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#645f73] font-semibold">
                Active Products
              </p>
              <p className="font-editorial text-4xl font-semibold text-[#191624] mt-1">
                {INITIAL_PRODUCTS.length}
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#6247aa]/15 p-6 shadow-xs">
              <div className="w-10 h-10 rounded-full bg-[#efeaf9] text-[#6247aa] flex items-center justify-center mb-3">
                <Users className="w-5 h-5" />
              </div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#645f73] font-semibold">
                Collections
              </p>
              <p className="font-editorial text-4xl font-semibold text-[#191624] mt-1">
                {COLLECTIONS.length}
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#6247aa]/15 p-6 shadow-xs">
              <div className="w-10 h-10 rounded-full bg-[#efeaf9] text-[#6247aa] flex items-center justify-center mb-3">
                <Mail className="w-5 h-5" />
              </div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#645f73] font-semibold">
                Primary Email
              </p>
              <p className="text-sm font-semibold text-[#191624] mt-2 break-all">
                {BRAND.email}
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-[#6247aa]/15 p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#191624]">
                Quick Storefront Links
              </h2>
              <p className="text-xs text-[#645f73] mt-1">
                Jump directly to key areas of the ELVORA storefront.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/store"
                className="px-4 py-2 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                View Store
              </Link>
              <Link
                href="/collections/craft-vault"
                className="px-4 py-2 rounded-full border border-[#6247aa]/25 text-[#191624] hover:bg-[#efeaf9] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                Craft Vault
              </Link>
              <Link
                href="/seller/login"
                className="px-4 py-2 rounded-full border border-[#6247aa]/25 text-[#191624] hover:bg-[#efeaf9] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                Seller Portal
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#faf8f5] min-h-[75vh] py-16 px-4 sm:px-8 flex items-center">
      <div className="max-w-md w-full mx-auto rounded-3xl bg-white border border-[#6247aa]/15 p-8 sm:p-10 shadow-sm">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#191330] text-white flex items-center justify-center mb-4">
            <ShieldCheck className="w-5 h-5 text-purple-300" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#6247aa] font-semibold">
            Restricted Access
          </p>
          <h1 className="font-editorial text-4xl font-semibold text-[#191624] mt-1">
            Admin Login
          </h1>
          <p className="text-sm text-[#645f73] mt-2">
            Sign in with your ELVORA administrator credentials.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#191624] mb-1.5"
            >
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#6247aa] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="info@elvoralk.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm text-[#191624] focus:outline-none focus:border-[#6247aa] focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#191624] mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#6247aa] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-11 py-3 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm text-[#191624] focus:outline-none focus:border-[#6247aa] focus:bg-white transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#645f73] hover:text-[#6247aa]"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white text-xs font-bold uppercase tracking-[0.18em] shadow-sm shadow-[#6247aa]/25 transition-colors"
          >
            Sign In to Admin Console
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#6247aa]/10 text-center text-xs text-[#645f73]">
          <Link href="/login" className="text-[#6247aa] font-semibold hover:underline">
            ← Back to Member Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
