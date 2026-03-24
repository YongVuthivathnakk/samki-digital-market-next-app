"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";

interface SellerStatus {
  isSeller: boolean;
  isApproved: boolean;
  isLoading: boolean;
  sellerId: string | null;
  sellerName: string | null;
  error: string | null;
}

export function useSellerStatus(): SellerStatus {
  const { isSignedIn } = useAuth();
  const [status, setStatus] = useState<SellerStatus>({
    isSeller: false,
    isApproved: false,
    isLoading: true,
    sellerId: null,
    sellerName: null,
    error: null,
  });

  useEffect(() => {
    if (!isSignedIn) {
      setStatus({ isSeller: false, isApproved: false, isLoading: false, sellerId: null, sellerName: null, error: null });
      return;
    }

    fetch("/api/seller/profile")
      .then((res) => {
        if (!res.ok) throw new Error(`Server error: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setStatus({
          isSeller: data.isSeller,
          isApproved: data.isApproved,
          isLoading: false,
          sellerId: data.seller?._id ?? null,
          sellerName: data.seller?.storeName ?? data.seller?.name ?? null,
          error: null,
        });
      })
      .catch((err) => {
        console.error("[useSellerStatus] Failed:", err);
        setStatus({ isSeller: false, isApproved: false, isLoading: false, sellerId: null, sellerName: null, error: err.message });
      });
  }, [isSignedIn]);

  return status;
}
