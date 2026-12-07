"use client";

import { OrderProvider } from "@/components/order/order-context";
import { OrderModal } from "@/components/order/order-modal";
import { CookieBanner } from "@/components/cookies/cookie-banner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <OrderProvider>
      {children}
      <OrderModal />
      <CookieBanner />
    </OrderProvider>
  );
}
