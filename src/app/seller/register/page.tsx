"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, Upload } from "lucide-react";

export default function SellerRegisterPage() {
  const [logoName, setLogoName] = useState<string | null>(null);
  const [logoError, setLogoError] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLogoError(null);
    const file = e.target.files?.[0];
    if (!file) {
      setLogoName(null);
      return;
    }
    if (!["image/png", "image/jpeg"].includes(file.type)) {
      setLogoError("Please upload a PNG or JPEG image.");
      e.target.value = "";
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setLogoError("Business logo must be 4MB or smaller.");
      e.target.value = "";
      return;
    }
    setLogoName(file.name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (password !== confirmPassword) {
      setFormError("Passwords do not match.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="bg-[#faf8f5] min-h-[70vh] py-16 px-4 sm:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#6247aa] font-semibold">
            Partner With ELVORA
          </p>
          <h1 className="font-editorial text-5xl font-semibold text-[#191624] mt-2">
            Seller Registration
          </h1>
          <p className="text-sm text-[#645f73] mt-3 max-w-xl mx-auto">
            Introduce your curated pieces to a community that values distinction
            and quality. Already an approved seller?{" "}
            <Link
              href="/seller/login"
              className="text-[#6247aa] font-semibold hover:underline"
            >
              Sign in here
            </Link>
            .
          </p>
        </div>

        {submitted ? (
          <div className="mt-10 p-8 rounded-3xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <h2 className="font-editorial text-3xl font-semibold">
              Application Received
            </h2>
            <p className="text-sm max-w-md mx-auto">
              Thank you for applying to become an official ELVORA seller.
              (Local preview mode — connect your backend API to save and review
              seller registrations.)
            </p>
            <Link
              href="/"
              className="inline-block mt-3 px-6 py-2.5 rounded-full bg-[#6247aa] text-white text-xs font-semibold uppercase tracking-[0.18em]"
            >
              Return Home
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-8 rounded-3xl bg-white border border-[#6247aa]/15 p-8 sm:p-10 shadow-sm"
          >
            {/* 1. Contact Person Details */}
            <div className="space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-[#191624] border-b border-[#6247aa]/12 pb-2">
                1. Contact Person Details
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#191624] block mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Your full name"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm focus:outline-none focus:border-[#6247aa]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#191624] block mb-1.5">
                    Business Email *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="brand@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm focus:outline-none focus:border-[#6247aa]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#191624] block mb-1.5">
                    Mobile / WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+94 77 000 0000"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm focus:outline-none focus:border-[#6247aa]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#191624] block mb-1.5">
                    Business Address *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="City, Sri Lanka"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm focus:outline-none focus:border-[#6247aa]"
                  />
                </div>
              </div>
            </div>

            {/* 2. Brand & Collection Information */}
            <div className="space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-[#191624] border-b border-[#6247aa]/12 pb-2">
                2. Brand & Collection Information
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#191624] block mb-1.5">
                    Business Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Studio or brand name"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm focus:outline-none focus:border-[#6247aa]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#191624] block mb-1.5">
                    Proposed Collection Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Craft Vault"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm focus:outline-none focus:border-[#6247aa]"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#191624] block mb-1.5">
                  Description *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Tell us about your craft, pieces, and story..."
                  className="w-full px-4 py-2.5 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm focus:outline-none focus:border-[#6247aa]"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#191624] block mb-1.5">
                  Business Logo (Optional — PNG/JPEG, max 4MB)
                </label>
                <label className="flex items-center gap-3 px-4 py-3 rounded-xl border border-dashed border-[#6247aa]/30 bg-[#f7f4fc] hover:bg-[#efeaf9] cursor-pointer transition-colors">
                  <Upload className="w-4 h-4 text-[#6247aa]" />
                  <span className="text-xs font-medium text-[#4c3589]">
                    {logoName ? `Selected: ${logoName}` : "Upload logo image"}
                  </span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg"
                    onChange={handleLogoChange}
                    className="hidden"
                  />
                </label>
                {logoError && (
                  <p className="text-xs text-rose-600 mt-1">{logoError}</p>
                )}
              </div>
            </div>

            {/* 3. Seller Portal Credentials */}
            <div className="space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-[#191624] border-b border-[#6247aa]/12 pb-2">
                3. Seller Portal Credentials
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#191624] block mb-1.5">
                    Password *
                  </label>
                  <input
                    required
                    type="password"
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm focus:outline-none focus:border-[#6247aa]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#191624] block mb-1.5">
                    Confirm Password *
                  </label>
                  <input
                    required
                    type="password"
                    minLength={8}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#6247aa]/20 bg-[#faf8f5] text-sm focus:outline-none focus:border-[#6247aa]"
                  />
                </div>
              </div>
              {formError && (
                <p className="text-xs text-rose-600 font-medium">{formError}</p>
              )}
            </div>

            {/* Bilingual Seller Privacy Policy Reference */}
            <div className="p-4 rounded-2xl bg-[#f7f4fc] border border-[#6247aa]/15 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#6247aa] shrink-0 mt-0.5" />
              <div className="text-xs text-[#645f73] leading-relaxed">
                <p className="font-semibold text-[#191624]">
                  Seller Privacy Policy (English / සිංහල)
                </p>
                <p className="mt-1">
                  By submitting this registration, you agree that your contact
                  and brand information will be used strictly for seller review
                  and storefront onboarding under the ELVORA{" "}
                  <Link
                    href="/privacy-policy"
                    className="text-[#6247aa] underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
                <p className="mt-1">
                  මෙම ලියාපදිංචිය ඉදිරිපත් කිරීමෙන්, ඔබේ සම්බන්ධතා සහ වෙළඳ නාම
                  තොරතුරු ELVORA පෞද්ගලිකත්ව ප්‍රතිපත්තියට අනුව විකුණුම්කරු
                  සමාලෝචනය සහ වෙළඳසැල් සම්බන්ධීකරණය සඳහා පමණක් භාවිතා කරන බවට
                  ඔබ එකඟ වේ.
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#6247aa] hover:bg-[#4c3589] text-white text-xs font-semibold uppercase tracking-[0.18em] shadow-md shadow-[#6247aa]/20 transition-colors"
            >
              Submit Brand Registration →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
