"use client";

import { createContext, useContext } from "react";

interface SellerContextValue {
  sellerId: string;
}

const SellerContext = createContext<SellerContextValue | null>(null);

export function SellerProvider({
  sellerId,
  children,
}: {
  sellerId: string;
  children: React.ReactNode;
}) {
  return (
    <SellerContext.Provider value={{ sellerId }}>
      {children}
    </SellerContext.Provider>
  );
}

export function useSellerId(): string {
  const ctx = useContext(SellerContext);
  if (!ctx) {
    throw new Error("useSellerId must be used within a SellerProvider");
  }
  return ctx.sellerId;
}
