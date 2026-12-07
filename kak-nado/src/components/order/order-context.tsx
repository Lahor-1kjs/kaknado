"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { FormatId } from "@/content/site";

type OrderContextValue = {
  open: boolean;
  selectedFormat?: FormatId;
  openOrder: (formatId?: FormatId) => void;
  closeOrder: () => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<FormatId | undefined>();

  const openOrder = useCallback((formatId?: FormatId) => {
    setSelectedFormat(formatId);
    setOpen(true);
  }, []);

  const closeOrder = useCallback(() => {
    setOpen(false);
  }, []);

  const value = useMemo(
    () => ({ open, selectedFormat, openOrder, closeOrder }),
    [open, selectedFormat, openOrder, closeOrder],
  );

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}

export function useOrderModal() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrderModal must be used within OrderProvider");
  return ctx;
}
