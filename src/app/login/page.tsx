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
  ShieldCheck,
} from "lucide-react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { auth, googleProvider, initAnalytics } from "@/lib/firebase";

export default function LoginPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    void initAnalytics();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      if (mode === "signin") {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      } else {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
      }
      setPassword("");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Authentication failed.";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setSubmitting(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Google Sign-In failed.";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    setError("");
    try {
      await signOut(auth);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Sign out failed.";
      setError(message);
    }
  };

  return (
    <div className="bg-[#faf8f5] min-h-[70vh] py-16 px-4 sm:px-8 flex items-center">
      <div className="max-w-md w-full mx-auto rounded-3xl bg-white border border-[#6247aa]/15 p-8 sm:p-10 shadow-sm text-center">
        <div className="flex justify-center mb-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="ELVORA"
            className="h-12 w-auto object-contain"
          />
        </div>
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#6247aa] font-semibold">
          Member Access
        </p>

        {loading ? (
          <p className="text-sm text-[#645f73] mt-6">
            Checking your session...
          </p>
        ) : user ? (
          <div className="mt-4 space-y-5">
            <h1 className="font-editorial text-4xl font-semibold text-[#191624]">
              Welcome Back
            </h1>
            <div className="p-4 rounded-2xl bg-[#f7f4fc] border border-[#6247aa]/15 flex items-center gap-3 text-left">
              {user.photoURL ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.photoURL}
                  alt={user.displayName || "Member"}
                  className="w-11 h-11 rounded-full border border-[#6247aa]/20 object-cover"
                />
              ) : (
                <div className="w-11 h-11 rounded-full bg-[#6247aa] text-white flex items-center justify-center font-bold">
                  {(user.displayName || user.email || "E")[0].toUpperCase()}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#191624] truncate">
                  {user.displayName || "ELVORA Member"}
                </p>
                <p className="text-xs text-[#645f73] truncate">{user.email}</p>
              </div>
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            </div>

            <div className="flex flex-col gap-2.5">
              <Link
                href="/store"
                className="w-full py-3 px-6 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors"
              >
                Explore Store
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full border border-[#6247aa]/25 bg-[#faf8f5] hover:bg-[#efeaf9] text-[#191624] text-xs font-bold uppercase tracking-[0.16em] transition-colors"
              >
                <LogOut className="w-3.5 h-3.5 text-[#6247aa]" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            <h1 className="font-editorial text-4xl font-semibold text-[#191624] mt-1">
              {mode === "signin" ? "Sign In to ELVORA" : "Create Account"}
            </h1>
            <p className="text-sm text-[#645f73] mt-2 leading-relaxed">
              Access your VIP Circle rewards, wishlist, private drop alerts, and
              order updates.
            </p>

            {/* Mode Tabs */}
            <div className="mt-6 grid grid-cols-2 p-1 rounded-full bg-[#f7f4fc] border border-[#6247aa]/15">
              <button
                type="button"
                onClick={() => {
                  setMode("signin");
                  setError("");
                }}
                className={`py-2 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  mode === "signin"
                    ? "bg-[#6247aa] text-white"
                    : "text-[#645f73] hover:text-[#191624]"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  setError("");
                }}
                className={`py-2 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  mode === "signup"
                    ? "bg-[#6247aa] text-white"
                    : "text-[#645f73] hover:text-[#191624]"
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Email & Password Form */}
            <form onSubmit={handleEmailAuth} className="mt-5 space-y-3.5 text-left">
              <div>
                <label
                  htmlFor="member-email"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#191624] mb-1"
                >
                  Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#6247aa] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="member-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm text-[#191624] focus:outline-none focus:border-[#6247aa] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="member-password"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#191624] mb-1"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#6247aa] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="member-password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm text-[#191624] focus:outline-none focus:border-[#6247aa] focus:bg-white transition-colors"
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

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-6 rounded-full bg-[#6247aa] hover:bg-[#4c3589] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors"
              >
                {submitting
                  ? "Please wait..."
                  : mode === "signin"
                    ? "Sign In with Email"
                    : "Create Account"}
              </button>
            </form>

            <div className="my-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-[#645f73]">
              <span className="h-px flex-1 bg-[#6247aa]/15" />
              <span>or</span>
              <span className="h-px flex-1 bg-[#6247aa]/15" />
            </div>

            <button
              type="button"
              disabled={submitting}
              onClick={handleGoogleSignIn}
              className="w-full inline-flex items-center justify-center gap-3 py-3 px-6 rounded-full border border-[#6247aa]/25 bg-[#faf8f5] hover:bg-[#efeaf9] disabled:opacity-60 text-[#191624] text-xs font-bold uppercase tracking-[0.16em] transition-colors"
            >
              <span className="w-5 h-5 rounded-full bg-white border border-[#6247aa]/20 flex items-center justify-center font-bold text-[#6247aa]">
                G
              </span>
              <span>Continue with Google</span>
            </button>
          </>
        )}

        {error && (
          <p className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
            {error}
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
      </div>
    </div>
  );
}
