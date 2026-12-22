import { Collection, LoyaltyTier, NotificationItem, Product } from "./types";

export const BRAND = {
  name: "ELVORA",
  wordmark: "elvora.",
  title: "ELVORA | Discover the Art of Living",
  description:
    "Discover exceptional products, artisan brands, and curated collections at ELVORA.",
  announcement: "DISCOVER SOMETHING EXCEPTIONAL ✦ THE WORLD OF ELVORA",
  tagline: "Discover the Art of Living",
  phone: "+94775463233",
  phoneDisplay: "+94 77 546 3233",
  whatsappPrimary: "94775463233",
  whatsappAltLabel: "Alt Line (+94 78)",
  whatsappAltNumber: "94780000000",
  email: "info@elvoralk.com",
  freeDeliveryThresholdLkr: 10000,
  lastPolicyUpdate: "17 November 2026",
};

export const COLLECTIONS: Collection[] = [
  {
    slug: "craft-vault",
    name: "Craft Vault",
    curator: "Craft Vault",
    badge: "ELVORA EDITION",
    tagline: "A collection of distinction",
    description: "Curated collection by Craft Vault.",
  },
];

// Live elvoralk.com currently lists 0 active catalogue pieces.
// Adding products to this array automatically populates New Arrivals, Store, and Craft Vault.
export const INITIAL_PRODUCTS: Product[] = [];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-candle",
    title: "New Arrival: Candle",
    message:
      "A newly curated piece is now live in the ELVORA boutique.",
    timeAgo: "2 weeks ago",
    href: "/store",
    read: false,
  },
];

export const LOYALTY_TIERS: LoyaltyTier[] = [
  {
    level: 0,
    name: "Starter",
    thresholdLkr: null,
    thresholdLabel: "Standard Price",
    benefit: "Access to curated collections & dedicated WhatsApp help.",
    accent: "bg-[#f4f1ea] text-[#645f73] border-[#6247aa]/15",
  },
  {
    level: 1,
    name: "Bronze",
    thresholdLkr: 10000,
    thresholdLabel: "LKR 10,000",
    benefit: "Seller Tier Discounts & complimentary worldwide delivery.",
    accent: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    level: 2,
    name: "Silver",
    thresholdLkr: 35000,
    thresholdLabel: "LKR 35,000",
    benefit: "Seller Tier Discounts & priority drop notifications.",
    accent: "bg-slate-100 text-slate-700 border-slate-300",
  },
  {
    level: 3,
    name: "Gold",
    thresholdLkr: 75000,
    thresholdLabel: "LKR 75,000",
    benefit: "Seller Tier Discounts & dedicated personal concierge.",
    accent: "bg-yellow-50 text-yellow-800 border-yellow-300",
  },
  {
    level: 4,
    name: "Platinum",
    thresholdLkr: 150000,
    thresholdLabel: "LKR 150,000",
    benefit: "Seller Tier Discounts, private previews & top VIP privileges.",
    accent: "bg-[#efeaf9] text-[#4c3589] border-[#6247aa]/30",
  },
];

export function formatLkr(amount: number): string {
  return `LKR ${amount.toLocaleString("en-LK")}`;
}
