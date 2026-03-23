"use client";

import { createContext, useContext } from "react";

interface SellerContextValue {
  sellerId: string;
  sellerName: string | null;
}

const SellerContext = createContext<SellerContextValue | null>(null);

export function SellerProvider({
  sellerId,
  sellerName,
  children,
}: {
  sellerId: string;
  sellerName?: string | null;
  children: React.ReactNode;
}) {
  return (
    <SellerContext.Provider value={{ sellerId, sellerName: sellerName ?? null }}>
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

export function useSellerName(): string | null {
  const ctx = useContext(SellerContext);
  return ctx?.sellerName ?? null;
}
