"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { INITIAL_NOTIFICATIONS } from "@/lib/store-data";
import { CartItem, NotificationItem, Product } from "@/lib/types";
import {
  CurrencyCode,
  currencyForCountry,
  formatCurrencyFromLkr,
  formatCurrencyFromUsd,
} from "@/lib/currency";

interface ElvoraContextValue {
  cart: CartItem[];
  wishlist: Product[];
  notifications: NotificationItem[];
  unreadCount: number;
  cartCount: number;
  cartSubtotal: number;
  bagOpen: boolean;
  bagTab: "bag" | "wishlist";
  checkoutOpen: boolean;
  vipModalOpen: boolean;
  notificationsOpen: boolean;
  aiOpen: boolean;
  currency: CurrencyCode;
  countryCode: string;
  setCurrency: (code: CurrencyCode) => void;
  formatUsd: (amountUsd: number) => string;
  formatLkrAuto: (amountLkr: number) => string;
  setBagOpen: (open: boolean, tab?: "bag" | "wishlist") => void;
  setBagTab: (tab: "bag" | "wishlist") => void;
  setCheckoutOpen: (open: boolean) => void;
  setVipModalOpen: (open: boolean) => void;
  setNotificationsOpen: (open: boolean) => void;
  setAiOpen: (open: boolean) => void;
  addToCart: (product: Product) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
}

const ElvoraContext = createContext<ElvoraContextValue | null>(null);

export function ElvoraProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );
  const [hydrated, setHydrated] = useState(false);

  const [bagOpen, setBagOpenState] = useState(false);
  const [bagTab, setBagTab] = useState<"bag" | "wishlist">("bag");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [vipModalOpen, setVipModalOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [currency, setCurrencyState] = useState<CurrencyCode>("USD");
  const [countryCode, setCountryCode] = useState<string>("US");

  useEffect(() => {
    try {
      const manual = localStorage.getItem("elvora_currency_manual") as CurrencyCode | null;
      if (manual) {
        setCurrencyState(manual);
        return;
      }
      const cachedCountry = sessionStorage.getItem("elvora_country_code");
      if (cachedCountry) {
        setCountryCode(cachedCountry);
        setCurrencyState(currencyForCountry(cachedCountry));
        return;
      }
    } catch {
      // ignore
    }

    fetch("https://ipapi.co/json/")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { country_code?: string } | null) => {
        if (data?.country_code) {
          const cc = data.country_code.toUpperCase();
          setCountryCode(cc);
          setCurrencyState(currencyForCountry(cc));
          try {
            sessionStorage.setItem("elvora_country_code", cc);
          } catch {
            // ignore
          }
        }
      })
      .catch(() => {
        // fallback stays USD
      });
  }, []);

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    try {
      localStorage.setItem("elvora_currency_manual", code);
    } catch {
      // ignore
    }
  };

  const formatUsd = (amountUsd: number) => formatCurrencyFromUsd(amountUsd, currency);
  const formatLkrAuto = (amountLkr: number) => formatCurrencyFromLkr(amountLkr, currency);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("elvora_cart");
      const savedWishlist = localStorage.getItem("elvora_wishlist");
      const savedReadIds = localStorage.getItem("elvora_read_notifs");
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      if (savedReadIds) {
        const readIds: string[] = JSON.parse(savedReadIds);
        setNotifications((prev) =>
          prev.map((n) => ({ ...n, read: readIds.includes(n.id) }))
        );
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("elvora_cart", JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("elvora_wishlist", JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist, hydrated]);

  const setBagOpen = (open: boolean, tab?: "bag" | "wishlist") => {
    if (tab) setBagTab(tab);
    setBagOpenState(open);
  };

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setBagTab("bag");
    setBagOpenState(true);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i))
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) return prev.filter((p) => p.id !== product.id);
      return [...prev, product];
    });
  };

  const persistRead = (items: NotificationItem[]) => {
    try {
      const readIds = items.filter((n) => n.read).map((n) => n.id);
      localStorage.setItem("elvora_read_notifs", JSON.stringify(readIds));
    } catch {
      // ignore
    }
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => {
      const next = prev.map((n) => (n.id === id ? { ...n, read: true } : n));
      persistRead(next);
      return next;
    });
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => {
      const next = prev.map((n) => ({ ...n, read: true }));
      persistRead(next);
      return next;
    });
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, i) => sum + i.product.priceLkr * i.quantity,
    0
  );
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <ElvoraContext.Provider
      value={{
        cart,
        wishlist,
        notifications,
        unreadCount,
        cartCount,
        cartSubtotal,
        bagOpen,
        bagTab,
        checkoutOpen,
        vipModalOpen,
        notificationsOpen,
        aiOpen,
        currency,
        countryCode,
        setCurrency,
        formatUsd,
        formatLkrAuto,
        setBagOpen,
        setBagTab,
        setCheckoutOpen,
        setVipModalOpen,
        setNotificationsOpen,
        setAiOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        markNotificationRead,
        markAllNotificationsRead,
      }}
    >
      {children}
    </ElvoraContext.Provider>
  );
}

export function useElvora() {
  const ctx = useContext(ElvoraContext);
  if (!ctx) throw new Error("useElvora must be used inside ElvoraProvider");
  return ctx;
}
