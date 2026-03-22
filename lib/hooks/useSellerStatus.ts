"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";

interface SellerStatus {
  isSeller: boolean;
  isApproved: boolean;
  isLoading: boolean;
  sellerId: string | null;
}

export function useSellerStatus(): SellerStatus {
  const { isSignedIn } = useAuth();
  const [status, setStatus] = useState<SellerStatus>({
    isSeller: false,
    isApproved: false,
    isLoading: true,
    sellerId: null,
  });

  useEffect(() => {
    if (!isSignedIn) {
      setStatus({ isSeller: false, isApproved: false, isLoading: false, sellerId: null });
      return;
    }

    fetch("/api/seller/profile")
      .then((res) => res.json())
      .then((data) => {
        setStatus({
          isSeller: data.isSeller,
          isApproved: data.isApproved,
          isLoading: false,
          sellerId: data.seller?._id ?? null,
        });
      })
      .catch(() => {
        setStatus({ isSeller: false, isApproved: false, isLoading: false, sellerId: null });
      });
  }, [isSignedIn]);

  return status;
}
