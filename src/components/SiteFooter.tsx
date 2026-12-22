import React from "react";
import Link from "next/link";
import { Mail, MessageCircle, Phone, Sparkles } from "lucide-react";
import { BRAND } from "@/lib/store-data";

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="bg-[#191330] text-white pt-20 pb-10 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#6247aa] text-white flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="font-editorial text-3xl font-semibold tracking-tight block leading-none">
                  {BRAND.wordmark}
                </span>
                <span className="text-[10px] uppercase tracking-[0.24em] text-purple-300 mt-1 block">
                  {BRAND.tagline}
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              A world of exceptional finds, distinctive collections and
              thoughtful discoveries. Discover the Art of Living.
            </p>
            <p className="text-[11px] uppercase tracking-[0.24em] text-purple-300/90 font-semibold">
              DISCOVER. EXPERIENCE. ENJOY.
            </p>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-purple-300 font-semibold">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#collections"
                  className="hover:text-white transition-colors"
                >
                  Collections
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="hover:text-white transition-colors"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/track-order"
                  className="hover:text-white transition-colors"
                >
                  Track Order
                </Link>
              </li>
              <li>
                <Link
                  href="/join-team"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <span>Join ELVORA Team</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#6247aa] text-[9px] font-bold uppercase tracking-wider text-white">
                    Soon
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies & Seller */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-purple-300 font-semibold">
              Policies & Partners
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link
                  href="/return-policy"
                  className="hover:text-white transition-colors"
                >
                  Return & Refund Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="hover:text-white transition-colors"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li className="pt-2 border-t border-white/10">
                <Link
                  href="/seller/register"
                  className="hover:text-white transition-colors"
                >
                  Become a Seller →
                </Link>
              </li>
              <li>
                <Link
                  href="/seller/login"
                  className="hover:text-white transition-colors"
                >
                  Seller Portal Sign In
                </Link>
              </li>
              <li>
                <Link
                  href="/admin/login"
                  className="hover:text-white transition-colors"
                >
                  Admin Portal Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-purple-300 font-semibold">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-purple-300 shrink-0" />
                <a
                  href={`tel:${BRAND.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {BRAND.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={`https://wa.me/${BRAND.whatsappPrimary}?text=${encodeURIComponent("Hello ELVORA Support, I need help.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp Help
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-purple-300 shrink-0" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-white transition-colors"
                >
                  {BRAND.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© 2026 {BRAND.name}. ALL RIGHTS RESERVED.</p>
          <p>
            Discover the Art of Living • Styled with Elegent Escape Editorial
            Theme
          </p>
        </div>
      </div>
    </footer>
  );
}
