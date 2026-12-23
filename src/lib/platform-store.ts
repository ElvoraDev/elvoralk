export type ApprovalStatus = "pending" | "approved" | "rejected";

export interface MemberRecord {
  id: string;
  name: string;
  email: string;
  tier: "Starter" | "Bronze" | "Silver" | "Gold" | "Platinum";
  joinedAt: string;
  status: "active" | "suspended";
}

export interface SellerRegistration {
  id: string;
  brandName: string;
  ownerName: string;
  email: string;
  collectionName: string;
  submittedAt: string;
  status: ApprovalStatus;
}

export interface SellerCollection {
  id: string;
  slug: string;
  name: string;
  description: string;
  bannerUrl: string;
  sellerEmail: string;
  sellerBrand: string;
  status: ApprovalStatus;
  pendingDelete?: boolean;
  submittedAt: string;
}

export interface PendingProduct {
  id: string;
  name: string;
  sku?: string;
  stock?: number;
  category?: string;
  sellerEmail: string;
  sellerBrand: string;
  collectionId: string;
  collectionSlug: string;
  priceUsd: number;
  description: string;
  returnEligible: boolean;
  returnDays: number; // 0 if not eligible, max 28
  views: number;
  sold: number;
  imageUrl?: string;
  status: ApprovalStatus;
  submittedAt: string;
}

export interface AdBanner {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  badge: string;
  sellerEmail: string;
  accentFrom: string;
  accentTo: string;
  status: ApprovalStatus;
  submittedAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  department: string;
}

export interface ViewEvent {
  id: string;
  sellerEmail: string;
  productId?: string;
  timestamp: number;
}

export interface SellerOrder {
  id: string;
  sellerEmail: string;
  customerName: string;
  productName: string;
  quantity: number;
  totalUsd: number;
  status: "pending" | "processing" | "shipped" | "delivered";
  createdAt: string;
}

export interface PlatformData {
  members: MemberRecord[];
  sellers: SellerRegistration[];
  collections: SellerCollection[];
  products: PendingProduct[];
  ads: AdBanner[];
  team: TeamMember[];
  viewEvents: ViewEvent[];
  orders: SellerOrder[];
}

export const PLATFORM_STORAGE_KEY = "elvora_platform_data_v3";

export const DEFAULT_PLATFORM_DATA: PlatformData = {
  members: [
    {
      id: "mem-1",
      name: "Nuwanga",
      email: "info@elvoralk.com",
      tier: "Platinum",
      joinedAt: "2026-12-01",
      status: "active",
    },
  ],
  sellers: [
    {
      id: "sel-test",
      brandName: "ELVORA Studio",
      ownerName: "Nuwanga",
      email: "info@elvoralk.com",
      collectionName: "Craft Vault",
      submittedAt: "2026-12-01",
      status: "approved",
    },
  ],
  collections: [],
  products: [],
  ads: [],
  team: [
    {
      id: "team-1",
      name: "Nuwanga",
      role: "Founder & Chief Executive",
      email: "info@elvoralk.com",
      department: "Executive",
    },
  ],
  viewEvents: [],
  orders: [],
};

export function loadPlatformData(): PlatformData {
  if (typeof window === "undefined") return DEFAULT_PLATFORM_DATA;
  try {
    const raw = localStorage.getItem(PLATFORM_STORAGE_KEY);
    if (!raw) return DEFAULT_PLATFORM_DATA;
    const parsed = JSON.parse(raw) as Partial<PlatformData>;
    return {
      members: parsed.members ?? DEFAULT_PLATFORM_DATA.members,
      sellers: parsed.sellers ?? DEFAULT_PLATFORM_DATA.sellers,
      collections: parsed.collections ?? [],
      products: parsed.products ?? [],
      ads: parsed.ads ?? [],
      team: parsed.team ?? DEFAULT_PLATFORM_DATA.team,
      viewEvents: parsed.viewEvents ?? [],
      orders: parsed.orders ?? [],
    };
  } catch {
    return DEFAULT_PLATFORM_DATA;
  }
}

export function savePlatformData(data: PlatformData): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(PLATFORM_STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new Event("elvora-platform-updated"));
  } catch {
    // ignore storage errors
  }
}

export function recordSellerView(sellerEmail: string, productId?: string): void {
  if (typeof window === "undefined") return;
  const data = loadPlatformData();
  const next: PlatformData = {
    ...data,
    viewEvents: [
      ...data.viewEvents,
      {
        id: `vw-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sellerEmail,
        productId,
        timestamp: Date.now(),
      },
    ],
    products: productId
      ? data.products.map((p) =>
          p.id === productId ? { ...p, views: (p.views || 0) + 1 } : p
        )
      : data.products,
  };
  savePlatformData(next);
}

export function countSellerViews(
  events: ViewEvent[],
  sellerEmail: string,
  days: number
): number {
  const now = Date.now();
  const cutoff =
    days === 1
      ? new Date().setHours(0, 0, 0, 0)
      : now - days * 24 * 60 * 60 * 1000;
  return events.filter(
    (e) => e.sellerEmail === sellerEmail && e.timestamp >= cutoff
  ).length;
}
