export interface Product {
  id: string;
  slug: string;
  name: string;
  collectionSlug: string;
  collectionName: string;
  sellerName: string;
  priceLkr: number;
  description: string;
  imageUrl?: string;
  featured?: boolean;
  createdAt: string;
}

export interface Collection {
  slug: string;
  name: string;
  curator: string;
  badge: string;
  tagline: string;
  description: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timeAgo: string;
  href: string;
  read: boolean;
}

export interface LoyaltyTier {
  level: number;
  name: string;
  thresholdLkr: number | null;
  thresholdLabel: string;
  benefit: string;
  accent: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
