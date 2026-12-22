import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ElvoraProvider } from "@/context/ElvoraContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BagDrawer } from "@/components/BagDrawer";
import { CheckoutModal } from "@/components/CheckoutModal";
import { VipModal } from "@/components/VipModal";
import { NotificationsModal } from "@/components/NotificationsModal";
import { AiConcierge } from "@/components/AiConcierge";
import { Snowflakes } from "@/components/Snowflakes";
import { BRAND } from "@/lib/store-data";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: BRAND.title,
    template: "%s | ELVORA",
  },
  description: BRAND.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#faf8f5] text-[#191624] selection:bg-[#6247aa] selection:text-white">
        <ElvoraProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <BagDrawer />
          <CheckoutModal />
          <VipModal />
          <NotificationsModal />
          <AiConcierge />
          <Snowflakes />
        </ElvoraProvider>
      </body>
    </html>
  );
}
