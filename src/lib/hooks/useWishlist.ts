"use client";

import { useState, useEffect, useCallback } from "react";
import type { WishlistItem } from "@/lib/types";

const WISHLIST_STORAGE_KEY = "v2i_wishlist";

export function useWishlist() {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (stored) {
        setWishlist(JSON.parse(stored));
      }
    } catch {
      // localStorage not available
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // localStorage not available
    }
  }, [wishlist]);

  const addToWishlist = useCallback((productId: string, variantId?: string) => {
    setWishlist((prev) => {
      if (prev.some((item) => item.productId === productId)) return prev;
      return [
        ...prev,
        { productId, variantId, addedAt: new Date().toISOString() },
      ];
    });
  }, []);

  const removeFromWishlist = useCallback((productId: string) => {
    setWishlist((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const toggleWishlist = useCallback(
    (productId: string, variantId?: string) => {
      const isIn = wishlist.some((item) => item.productId === productId);
      if (isIn) {
        removeFromWishlist(productId);
      } else {
        addToWishlist(productId, variantId);
      }
    },
    [wishlist, addToWishlist, removeFromWishlist]
  );

  const isInWishlist = useCallback(
    (productId: string) => {
      return wishlist.some((item) => item.productId === productId);
    },
    [wishlist]
  );

  return {
    wishlist,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
    count: wishlist.length,
  };
}
