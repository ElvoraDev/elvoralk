"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  BarChart3,
  Eye,
  EyeOff,
  FolderKanban,
  Lock,
  LogOut,
  Megaphone,
  Package,
  Plus,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Store,
  Trash2,
  User,
  Wallet,
} from "lucide-react";
import {
  countSellerViews,
  loadPlatformData,
  PlatformData,
  savePlatformData,
} from "@/lib/platform-store";
import { useElvora } from "@/context/ElvoraContext";

const TEST_SELLER_EMAIL = "info@elvoralk.com";
const TEST_SELLER_PASS = "Nuwanga@9763";
const SELLER_SESSION_KEY = "elvora_seller_session";
const SELLER_POLICY_KEY = "elvora_seller_policy_accepted_v1";

type SellerTab =
  | "analytics"
  | "orders"
  | "collections"
  | "products"
  | "ads"
  | "settings";
type AnalyticsRange = "today" | "7d" | "30d" | "90d";

const PAYHERE_FEE_RATE = 0.033; // 3.3% PayHere transaction fee
const ELVORA_BRAND_FEE_RATE = 0.1; // 10% ELVORA brand deduction

export default function SellerLoginPage() {
  const { formatUsd } = useElvora();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [sellerEmail, setSellerEmail] = useState<string | null>(null);
  const [policyAccepted, setPolicyAccepted] = useState(false);
  const [policyCheckbox, setPolicyCheckbox] = useState(false);
  const [activeTab, setActiveTab] = useState<SellerTab>("analytics");
  const [range, setRange] = useState<AnalyticsRange>("30d");
  const [data, setData] = useState<PlatformData | null>(null);
  const [toast, setToast] = useState("");
  const [cashoutNotice, setCashoutNotice] = useState(false);

  // New Collection form
  const [colName, setColName] = useState("");
  const [colDesc, setColDesc] = useState("");
  const [colBanner, setColBanner] = useState("");

  // New Product form
  const [selectedColId, setSelectedColId] = useState("");
  const [prodName, setProdName] = useState("");
  const [prodSku, setProdSku] = useState("");
  const [prodStock, setProdStock] = useState("10");
  const [prodPriceUsd, setProdPriceUsd] = useState("");
  const [prodDesc, setProdDesc] = useState("");
  const [returnEligible, setReturnEligible] = useState(true);
  const [returnDays, setReturnDays] = useState(14);

  // New Ad form
  const [adTitle, setAdTitle] = useState("");
  const [adSubtitle, setAdSubtitle] = useState("");
  const [adBadge, setAdBadge] = useState("SELLER SPOTLIGHT");
  const [adCta, setAdCta] = useState("Shop Now");

  // Store Settings
  const [storeName, setStoreName] = useState("ELVORA Studio");
  const [storeBio, setStoreBio] = useState("");
  const [vacationMode, setVacationMode] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SELLER_SESSION_KEY);
      if (saved) {
        setSellerEmail(saved);
        if (localStorage.getItem(`${SELLER_POLICY_KEY}_${saved}`) === "true") {
          setPolicyAccepted(true);
        }
      }
    } catch {
      // ignore
    }
    setData(loadPlatformData());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const normalized = email.trim().toLowerCase();
    if (
      normalized === TEST_SELLER_EMAIL.toLowerCase() &&
      password === TEST_SELLER_PASS
    ) {
      try {
        localStorage.setItem(SELLER_SESSION_KEY, TEST_SELLER_EMAIL);
        const alreadyAccepted =
          localStorage.getItem(`${SELLER_POLICY_KEY}_${TEST_SELLER_EMAIL}`) ===
          "true";
        setPolicyAccepted(alreadyAccepted);
      } catch {
        // ignore
      }
      setSellerEmail(TEST_SELLER_EMAIL);
      setData(loadPlatformData());
      return;
    }
    setError(
      "Invalid seller credentials. Use your approved seller email and password."
    );
  };

  const handleAcceptPolicy = () => {
    if (!policyCheckbox || !sellerEmail) return;
    try {
      localStorage.setItem(`${SELLER_POLICY_KEY}_${sellerEmail}`, "true");
    } catch {
      // ignore
    }
    setPolicyAccepted(true);
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem(SELLER_SESSION_KEY);
    } catch {
      // ignore
    }
    setSellerEmail(null);
    setPassword("");
  };

  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data || !sellerEmail || !colName.trim()) return;
    const slug = colName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const next: PlatformData = {
      ...data,
      collections: [
        {
          id: `col-${Date.now()}`,
          slug: slug || "collection",
          name: colName.trim(),
          description: colDesc.trim() || "Curated seller collection.",
          bannerUrl: colBanner.trim(),
          sellerEmail,
          sellerBrand: storeName || "ELVORA Studio",
          status: "pending",
          submittedAt: new Date().toISOString().slice(0, 10),
        },
        ...data.collections,
      ],
    };
    setData(next);
    savePlatformData(next);
    setColName("");
    setColDesc("");
    setColBanner("");
    setToast("New collection submitted for Admin approval.");
  };

  const handleRequestDeleteCollection = (id: string) => {
    if (!data) return;
    const next: PlatformData = {
      ...data,
      collections: data.collections.map((c) =>
        c.id === id ? { ...c, pendingDelete: true } : c
      ),
    };
    setData(next);
    savePlatformData(next);
    setToast("Collection deletion request sent to Admin for approval.");
  };

  const handleRequestProductPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data || !sellerEmail || !prodName.trim()) return;
    const myApprovedCols = data.collections.filter(
      (c) =>
        c.sellerEmail === sellerEmail &&
        c.status === "approved" &&
        !c.pendingDelete
    );
    if (myApprovedCols.length === 0) return;

    const chosenCol =
      myApprovedCols.find((c) => c.id === selectedColId) || myApprovedCols[0];
    const clampedDays = returnEligible
      ? Math.min(28, Math.max(1, Number(returnDays) || 1))
      : 0;

    const next: PlatformData = {
      ...data,
      products: [
        {
          id: `prod-${Date.now()}`,
          name: prodName.trim(),
          sku: prodSku.trim() || undefined,
          stock: Math.max(0, Number(prodStock) || 0),
          sellerEmail,
          sellerBrand: storeName || "ELVORA Studio",
          collectionId: chosenCol.id,
          collectionSlug: chosenCol.slug,
          priceUsd: Math.max(1, Number(prodPriceUsd) || 1),
          description: prodDesc.trim() || "Curated artisan piece.",
          returnEligible,
          returnDays: clampedDays,
          views: 0,
          sold: 0,
          status: "pending",
          submittedAt: new Date().toISOString().slice(0, 10),
        },
        ...data.products,
      ],
    };
    setData(next);
    savePlatformData(next);
    setProdName("");
    setProdSku("");
    setProdPriceUsd("");
    setProdDesc("");
    setToast("Product post request submitted for Admin approval.");
  };

  const handleAddAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data || !sellerEmail || !adTitle.trim()) return;
    const next: PlatformData = {
      ...data,
      ads: [
        {
          id: `ad-${Date.now()}`,
          title: adTitle.trim(),
          subtitle: adSubtitle.trim() || "Discover our latest curated release.",
          ctaLabel: adCta.trim() || "Explore",
          ctaHref: "/store",
          badge: adBadge.trim() || "SELLER AD",
          sellerEmail,
          accentFrom: "#180838",
          accentTo: "#3b1d7a",
          status: "pending",
          submittedAt: new Date().toISOString().slice(0, 10),
        },
        ...data.ads,
      ],
    };
    setData(next);
    savePlatformData(next);
    setAdTitle("");
    setAdSubtitle("");
    setToast("Ad submitted for Admin approval.");
  };

  // POLICY ACCEPTANCE GATE
  if (sellerEmail && !policyAccepted) {
    return (
      <div className="min-h-[80vh] bg-[#f8f9fc] font-sans py-14 px-4 sm:px-8 flex items-center">
        <div className="max-w-2xl w-full mx-auto rounded-2xl bg-white border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-[#110628] text-white px-6 py-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-200">
              <ShieldCheck className="w-4 h-4" />
              <span>Seller Agreement Required</span>
            </div>
            <h1 className="text-2xl font-bold mt-1">
              Seller Privacy Policy &amp; Company Policy
            </h1>
          </div>

          <div className="p-6 space-y-5 text-sm text-gray-700">
            <div className="max-h-64 overflow-y-auto rounded-xl border border-gray-200 bg-gray-50 p-4 space-y-3 text-xs leading-relaxed">
              <p className="font-bold text-gray-900">1. Seller Privacy Policy</p>
              <p>
                As an approved ELVORA Seller, you agree to handle customer order
                details strictly for fulfillment and delivery. Customer emails,
                phone numbers, and shipping addresses must never be shared, sold,
                or used for unauthorized marketing.
              </p>
              <p className="font-bold text-gray-900">
                2. ELVORA Company Privacy &amp; Marketplace Policy
              </p>
              <p>
                All collections, collection deletions, products, and home screen
                advertisements are subject to ELVORA Admin approval. Sellers
                must maintain at least one approved collection before requesting
                to post products.
              </p>
              <p className="font-bold text-gray-900">
                3. Fees, Returns &amp; Payouts
              </p>
              <p>
                Seller net earnings are calculated after deducting the PayHere
                transaction fee (3.3%) and the ELVORA brand commission (10%).
                Return eligibility and return windows (up to a maximum of 28
                days) are set per product by the seller and must be honored once
                approved.
              </p>
            </div>

            <label className="flex items-start gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={policyCheckbox}
                onChange={(e) => setPolicyCheckbox(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#3b1d7a] rounded"
              />
              <span className="text-xs text-gray-800 font-medium">
                I have read and agree to the{" "}
                <strong>Seller Privacy Policy</strong> and{" "}
                <strong>ELVORA Company Privacy Policy</strong> for sellers.
              </span>
            </label>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50"
              >
                Sign Out
              </button>
              <button
                type="button"
                disabled={!policyCheckbox}
                onClick={handleAcceptPolicy}
                className="px-6 py-2.5 rounded-xl bg-[#110628] hover:bg-[#3b1d7a] disabled:opacity-40 text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Accept &amp; Enter Seller Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SELLER DASHBOARD
  if (sellerEmail && data) {
    const myCollections = data.collections.filter(
      (c) => c.sellerEmail === sellerEmail
    );
    const myApprovedCollections = myCollections.filter(
      (c) => c.status === "approved" && !c.pendingDelete
    );
    const myProducts = data.products.filter(
      (p) => p.sellerEmail === sellerEmail
    );
    const myAds = data.ads.filter((a) => a.sellerEmail === sellerEmail);
    const myOrders = data.orders.filter((o) => o.sellerEmail === sellerEmail);

    // Real Analytics calculations (zero fake data)
    const viewsByRange: Record<AnalyticsRange, number> = {
      today: countSellerViews(data.viewEvents, sellerEmail, 1),
      "7d": countSellerViews(data.viewEvents, sellerEmail, 7),
      "30d": countSellerViews(data.viewEvents, sellerEmail, 30),
      "90d": countSellerViews(data.viewEvents, sellerEmail, 90),
    };
    const totalSold = myProducts.reduce((sum, p) => sum + (p.sold || 0), 0);
    const grossUsd = myProducts.reduce(
      (sum, p) => sum + p.priceUsd * (p.sold || 0),
      0
    );
    const payhereFeeUsd = grossUsd * PAYHERE_FEE_RATE;
    const elvoraFeeUsd = grossUsd * ELVORA_BRAND_FEE_RATE;
    const netEarningsUsd = Math.max(0, grossUsd - payhereFeeUsd - elvoraFeeUsd);
    const mostViewedProduct = [...myProducts]
      .filter((p) => (p.views || 0) > 0)
      .sort((a, b) => (b.views || 0) - (a.views || 0))[0];

    const navItems: {
      id: SellerTab;
      label: string;
      count?: number;
      icon: React.ReactNode;
    }[] = [
      {
        id: "analytics",
        label: "Seller Analytics",
        icon: <BarChart3 className="w-4 h-4" />,
      },
      {
        id: "orders",
        label: "Orders",
        count: myOrders.length,
        icon: <ShoppingCart className="w-4 h-4" />,
      },
      {
        id: "collections",
        label: "Collections",
        count: myCollections.length,
        icon: <FolderKanban className="w-4 h-4" />,
      },
      {
        id: "products",
        label: "Add & My Products",
        count: myProducts.length,
        icon: <Package className="w-4 h-4" />,
      },
      {
        id: "ads",
        label: "Home Ads",
        count: myAds.length,
        icon: <Megaphone className="w-4 h-4" />,
      },
      {
        id: "settings",
        label: "Store Settings",
        icon: <Settings className="w-4 h-4" />,
      },
    ];

    return (
      <div className="min-h-screen bg-[#f8f9fc] font-sans text-[#111827] flex flex-col lg:flex-row">
        {/* Left Dark Sidebar */}
        <aside className="w-full lg:w-64 bg-[#110628] text-white flex flex-col justify-between shrink-0">
          <div className="p-5">
            <div className="flex items-center gap-2.5">
              <span className="text-lg font-bold tracking-wider">ELVORA</span>
              <span className="px-2 py-0.5 rounded-full bg-[#6d28d9] text-[10px] font-bold uppercase tracking-wider text-white">
                SELLER STUDIO
              </span>
            </div>
            <p className="text-xs text-purple-200/70 mt-1">Partner Dashboard</p>

            <nav className="mt-7 space-y-1.5">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] text-white shadow-md shadow-[#5b21b6]/30"
                        : "text-purple-100/80 hover:bg-white/8 hover:text-white"
                    }`}
                  >
                    <span className="inline-flex items-center gap-3">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                    {typeof item.count === "number" && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-white/10 text-purple-200"
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-5 border-t border-white/10 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-purple-200" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-purple-200/70">Signed in as</p>
                <p className="text-xs font-semibold text-white truncate">
                  {sellerEmail}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-white/15 hover:bg-white/10 text-xs font-semibold text-white transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 p-6 sm:p-8 max-w-6xl w-full mx-auto space-y-6">
          {toast && (
            <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center justify-between">
              <span>{toast}</span>
              <button
                type="button"
                onClick={() => setToast("")}
                className="underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* 1. SELLER ANALYTICS */}
          {activeTab === "analytics" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-[#111827]">
                    Seller Analytics
                  </h1>
                  <p className="text-xs text-gray-500 mt-1">
                    Real-time view tracking, sales, and net earnings after fees.
                  </p>
                </div>
                <div className="inline-flex p-1 rounded-xl bg-white border border-gray-200">
                  {(
                    [
                      { id: "today", label: "Today" },
                      { id: "7d", label: "7 Days" },
                      { id: "30d", label: "30 Days" },
                      { id: "90d", label: "90 Days" },
                    ] as { id: AnalyticsRange; label: string }[]
                  ).map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRange(r.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        range === r.id
                          ? "bg-[#110628] text-white"
                          : "text-gray-600 hover:text-black"
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-2xl bg-white border border-gray-200 p-5">
                  <p className="text-xs font-medium text-gray-500">
                    Store Views ({range.toUpperCase()})
                  </p>
                  <p className="text-2xl font-bold text-[#111827] mt-1.5">
                    {viewsByRange[range].toLocaleString()}
                  </p>
                </div>

                <div className="rounded-2xl bg-white border border-gray-200 p-5">
                  <p className="text-xs font-medium text-gray-500">
                    Products Sold
                  </p>
                  <p className="text-2xl font-bold text-[#111827] mt-1.5">
                    {totalSold}
                  </p>
                </div>

                <div className="rounded-2xl bg-white border border-gray-200 p-5">
                  <p className="text-xs font-medium text-gray-500">
                    Most Viewed Product
                  </p>
                  <p className="text-sm font-bold text-[#3b1d7a] mt-2 truncate">
                    {mostViewedProduct ? mostViewedProduct.name : "—"}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {mostViewedProduct
                      ? `${mostViewedProduct.views} views`
                      : "0 views yet"}
                  </p>
                </div>

                <div className="rounded-2xl bg-white border border-gray-200 p-5">
                  <p className="text-xs font-medium text-gray-500">
                    Net Earnings (After Fees)
                  </p>
                  <p className="text-2xl font-bold text-emerald-700 mt-1.5">
                    {formatUsd(netEarningsUsd)}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-gray-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1.5 text-sm">
                  <h2 className="text-lg font-bold text-[#111827]">
                    Earnings Breakdown &amp; Cashout
                  </h2>
                  <p className="text-xs text-gray-600">
                    Gross Sales: <strong>{formatUsd(grossUsd)}</strong> •
                    PayHere Fee (3.3%):{" "}
                    <strong className="text-red-600">
                      -{formatUsd(payhereFeeUsd)}
                    </strong>{" "}
                    • ELVORA Brand Deduction (10%):{" "}
                    <strong className="text-red-600">
                      -{formatUsd(elvoraFeeUsd)}
                    </strong>
                  </p>
                  <p className="text-sm font-bold text-emerald-700 pt-1">
                    Available for Cashout: {formatUsd(netEarningsUsd)}
                  </p>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setCashoutNotice(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#110628] hover:bg-[#3b1d7a] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <Wallet className="w-4 h-4" />
                    <span>Cashout</span>
                  </button>
                </div>
              </div>

              {cashoutNotice && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium flex items-center justify-between">
                  <span>
                    Cashout gateway is currently pending integration. Payouts
                    will be enabled automatically once the payment gateway is
                    connected.
                  </span>
                  <button
                    type="button"
                    onClick={() => setCashoutNotice(false)}
                    className="underline font-semibold ml-4 shrink-0"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 2. ORDERS */}
          {activeTab === "orders" && (
            <div className="rounded-2xl bg-white border border-gray-200 p-6 space-y-4">
              <h1 className="text-2xl font-bold text-[#111827]">
                Orders ({myOrders.length})
              </h1>
              {myOrders.length === 0 ? (
                <p className="text-sm text-gray-500 py-8 text-center">
                  No orders yet. Customer orders for your products will appear
                  here.
                </p>
              ) : (
                <div className="space-y-2">
                  {myOrders.map((o) => (
                    <div
                      key={o.id}
                      className="p-3.5 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-between text-xs"
                    >
                      <div>
                        <p className="font-semibold text-[#111827]">
                          {o.productName} × {o.quantity}
                        </p>
                        <p className="text-gray-500">
                          {o.customerName} • {o.createdAt}
                        </p>
                      </div>
                      <span className="font-bold text-[#3b1d7a]">
                        {formatUsd(o.totalUsd)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 3. COLLECTIONS */}
          {activeTab === "collections" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-[#111827]">
                  Collection Settings
                </h1>
                <p className="text-xs text-gray-500 mt-1">
                  You must have at least one Admin-approved collection before
                  posting products. Adding or deleting collections requires
                  Admin approval.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <form
                  onSubmit={handleCreateCollection}
                  className="rounded-2xl bg-white border border-gray-200 p-6 space-y-4"
                >
                  <h2 className="text-base font-bold text-[#111827]">
                    Request New Collection
                  </h2>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Collection Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={colName}
                      onChange={(e) => setColName(e.target.value)}
                      placeholder="e.g. Autumn Brassware"
                      className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Small Description *
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={colDesc}
                      onChange={(e) => setColDesc(e.target.value)}
                      placeholder="Short description of this collection..."
                      className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Collection Banner Image URL (appears in Home slider)
                    </label>
                    <input
                      type="url"
                      value={colBanner}
                      onChange={(e) => setColBanner(e.target.value)}
                      placeholder="https://pub-...r2.dev/banners/my-collection.jpg"
                      className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#110628] hover:bg-[#3b1d7a] text-white text-xs font-bold uppercase tracking-wider"
                  >
                    <Plus className="w-4 h-4" /> Submit Collection for Admin
                    Approval
                  </button>
                </form>

                <div className="rounded-2xl bg-white border border-gray-200 p-6 space-y-3">
                  <h2 className="text-base font-bold text-[#111827]">
                    My Collections ({myCollections.length})
                  </h2>
                  {myCollections.length === 0 ? (
                    <p className="text-xs text-gray-500 py-6 text-center">
                      No collections yet. Create your first collection to start
                      posting products.
                    </p>
                  ) : (
                    myCollections.map((c) => (
                      <div
                        key={c.id}
                        className="p-3.5 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="text-sm font-semibold text-[#111827]">
                              {c.name}
                            </p>
                            <span className="px-2 py-0.5 rounded-full bg-[#ebe4f8] text-[#3b1d7a] text-[10px] font-bold uppercase">
                              {c.pendingDelete ? "Delete Pending" : c.status}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 mt-0.5 truncate">
                            {c.description}
                          </p>
                        </div>
                        {!c.pendingDelete && (
                          <button
                            type="button"
                            onClick={() => handleRequestDeleteCollection(c.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-red-600 hover:bg-red-50 shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Request Delete
                          </button>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 4. ADD PRODUCT & MY PRODUCTS */}
          {activeTab === "products" && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold text-[#111827]">
                Add Product &amp; My Catalogue
              </h1>

              {myApprovedCollections.length === 0 ? (
                <div className="rounded-2xl bg-amber-50 border border-amber-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-amber-900">
                        Approved Collection Required
                      </p>
                      <p className="text-xs text-amber-800 mt-1">
                        Without at least one Admin-approved collection, you
                        cannot post any product. Create a collection first and
                        wait for Admin approval.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("collections")}
                    className="px-4 py-2 rounded-xl bg-amber-900 text-white text-xs font-semibold shrink-0"
                  >
                    Go to Collections
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleRequestProductPost}
                  className="rounded-2xl bg-white border border-gray-200 p-6 space-y-4"
                >
                  <h2 className="text-base font-bold text-[#111827]">
                    Add New Product
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Select Collection *
                      </label>
                      <select
                        value={selectedColId || myApprovedCollections[0].id}
                        onChange={(e) => setSelectedColId(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm bg-white"
                      >
                        {myApprovedCollections.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Product Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={prodName}
                        onChange={(e) => setProdName(e.target.value)}
                        placeholder="e.g. Handcrafted Ceramic Vase"
                        className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Price in USD ($) *
                      </label>
                      <input
                        type="number"
                        required
                        min="1"
                        step="0.01"
                        value={prodPriceUsd}
                        onChange={(e) => setProdPriceUsd(e.target.value)}
                        placeholder="45.00"
                        className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        SKU (Optional)
                      </label>
                      <input
                        type="text"
                        value={prodSku}
                        onChange={(e) => setProdSku(e.target.value)}
                        placeholder="ELV-001"
                        className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Stock Quantity
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={prodStock}
                        onChange={(e) => setProdStock(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                      />
                    </div>
                  </div>

                  {/* Return Eligibility & Days (Max 28) */}
                  <div className="p-3.5 rounded-xl border border-gray-200 bg-gray-50 flex flex-wrap items-center justify-between gap-3">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={returnEligible}
                        onChange={(e) => setReturnEligible(e.target.checked)}
                        className="w-4 h-4 accent-[#3b1d7a]"
                      />
                      <span>Return Eligible</span>
                    </label>
                    {returnEligible && (
                      <div className="flex items-center gap-2">
                        <label className="text-xs text-gray-600">
                          Return Window (Days, max 28):
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={28}
                          value={returnDays}
                          onChange={(e) =>
                            setReturnDays(
                              Math.min(
                                28,
                                Math.max(1, Number(e.target.value) || 1)
                              )
                            )
                          }
                          className="w-20 px-2.5 py-1 rounded-lg border border-gray-300 bg-white text-xs font-semibold"
                        />
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Product Description
                    </label>
                    <textarea
                      rows={2}
                      value={prodDesc}
                      onChange={(e) => setProdDesc(e.target.value)}
                      placeholder="Describe materials, dimensions, and craft..."
                      className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#110628] hover:bg-[#3b1d7a] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    Request Product to Post
                  </button>
                </form>
              )}

              <div className="rounded-2xl bg-white border border-gray-200 p-6 space-y-3">
                <h2 className="text-base font-bold text-[#111827]">
                  My Submitted Products ({myProducts.length})
                </h2>
                {myProducts.length === 0 ? (
                  <p className="text-xs text-gray-500 py-4 text-center">
                    No products submitted yet.
                  </p>
                ) : (
                  myProducts.map((p) => (
                    <div
                      key={p.id}
                      className="p-3.5 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-[#111827]">{p.name}</p>
                        <p className="text-gray-500 mt-0.5">
                          {formatUsd(p.priceUsd)} •{" "}
                          {p.returnEligible
                            ? `${p.returnDays}-Day Returns`
                            : "Non-returnable"}
                        </p>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#ebe4f8] text-[#3b1d7a] font-semibold capitalize">
                        {p.status}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* 5. HOME ADS */}
          {activeTab === "ads" && (
            <div className="rounded-2xl bg-white border border-gray-200 p-6 space-y-4">
              <h1 className="text-2xl font-bold text-[#111827]">
                Submit Home Screen Ad
              </h1>
              <form onSubmit={handleAddAd} className="space-y-3">
                <input
                  type="text"
                  required
                  value={adTitle}
                  onChange={(e) => setAdTitle(e.target.value)}
                  placeholder="Ad Headline"
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                />
                <input
                  type="text"
                  value={adSubtitle}
                  onChange={(e) => setAdSubtitle(e.target.value)}
                  placeholder="Ad Subtitle"
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={adBadge}
                    onChange={(e) => setAdBadge(e.target.value)}
                    placeholder="Badge"
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                  />
                  <input
                    type="text"
                    value={adCta}
                    onChange={(e) => setAdCta(e.target.value)}
                    placeholder="Button Text"
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#110628] hover:bg-[#3b1d7a] text-white text-xs font-bold uppercase tracking-wider"
                >
                  Submit Ad for Admin Approval
                </button>
              </form>
            </div>
          )}

          {/* 6. STORE SETTINGS */}
          {activeTab === "settings" && (
            <div className="rounded-2xl bg-white border border-gray-200 p-6 space-y-4 max-w-2xl">
              <h1 className="text-2xl font-bold text-[#111827]">
                Store Settings
              </h1>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Brand / Store Name
                </label>
                <input
                  type="text"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Store Bio
                </label>
                <textarea
                  rows={3}
                  value={storeBio}
                  onChange={(e) => setStoreBio(e.target.value)}
                  placeholder="Tell customers about your brand and craftsmanship..."
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                />
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={vacationMode}
                  onChange={(e) => setVacationMode(e.target.checked)}
                  className="w-4 h-4 accent-[#3b1d7a]"
                />
                <span>Vacation Mode (temporarily pause new orders)</span>
              </label>
              <div>
                <button
                  type="button"
                  onClick={() => setToast("Store settings saved.")}
                  className="px-5 py-2.5 rounded-xl bg-[#110628] hover:bg-[#3b1d7a] text-white text-xs font-bold uppercase tracking-wider"
                >
                  Save Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // SELLER LOGIN SCREEN
  return (
    <div className="bg-[#f8f9fc] min-h-[75vh] py-16 px-4 sm:px-8 flex items-center font-sans">
      <div className="max-w-md w-full mx-auto rounded-2xl bg-white border border-gray-200 p-8 sm:p-10 shadow-sm">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#ebe4f8] text-[#3b1d7a] flex items-center justify-center mb-4">
            <Store className="w-6 h-6" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#3b1d7a] font-semibold">
            Approved Partners
          </p>
          <h1 className="text-3xl font-bold text-[#111827] mt-1">
            Seller Sign In
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1.5">
              Business Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="info@elvoralk.com"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-[#3b1d7a] focus:bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 pr-11 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-[#3b1d7a] focus:bg-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#3b1d7a]"
                aria-label="Toggle password"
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
            <p className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#110628] hover:bg-[#3b1d7a] text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            Sign In to Seller Dashboard
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-gray-500">
          New brand?{" "}
          <Link
            href="/seller/register"
            className="text-[#3b1d7a] font-semibold hover:underline"
          >
            Register as a seller →
          </Link>
        </p>
      </div>
    </div>
  );
}
