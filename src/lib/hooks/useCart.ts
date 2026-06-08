"use client";

import { useState, useEffect, useCallback } from "react";
import type { Cart, CartItem, Product, ProductVariant } from "@/lib/types";
import { generateId } from "@/lib/utils/formatters";

const CART_STORAGE_KEY = "v2i_cart";
const TAX_RATE = 0.08;
const FREE_SHIPPING_THRESHOLD = 15000; // $150

function calculateCart(items: CartItem[]): Cart {
  const subtotal = items.reduce(
    (sum, item) => sum + item.variant.price * item.quantity,
    0
  );
  const tax = Math.round(subtotal * TAX_RATE);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 995; // $9.95 shipping
  const total = subtotal + tax + shipping;

  return {
    id: "cart_" + Date.now(),
    items,
    subtotal,
    tax,
    shipping,
    total,
    currency: "USD",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function useCart() {
  const [cart, setCart] = useState<Cart>({
    id: "",
    items: [],
    subtotal: 0,
    tax: 0,
    shipping: 0,
    total: 0,
    currency: "USD",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
  const [isOpen, setIsOpen] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        const items = JSON.parse(stored) as CartItem[];
        setCart(calculateCart(items));
      }
    } catch {
      // localStorage not available
    }
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart.items));
    } catch {
      // localStorage not available
    }
  }, [cart.items]);

  const addItem = useCallback(
    (product: Product, variant: ProductVariant, quantity = 1) => {
      setCart((prev) => {
        const existingIndex = prev.items.findIndex(
          (item) => item.variant.id === variant.id
        );

        let newItems: CartItem[];

        if (existingIndex >= 0) {
          newItems = prev.items.map((item, i) =>
            i === existingIndex
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          newItems = [...prev.items, { product, variant, quantity }];
        }

        return calculateCart(newItems);
      });
      setIsOpen(true);
    },
    []
  );

  const removeItem = useCallback((variantId: string) => {
    setCart((prev) => {
      const newItems = prev.items.filter(
        (item) => item.variant.id !== variantId
      );
      return calculateCart(newItems);
    });
  }, []);

  const updateQuantity = useCallback(
    (variantId: string, quantity: number) => {
      if (quantity < 1) {
        removeItem(variantId);
        return;
      }
      setCart((prev) => {
        const newItems = prev.items.map((item) =>
          item.variant.id === variantId ? { ...item, quantity } : item
        );
        return calculateCart(newItems);
      });
    },
    [removeItem]
  );

  const clearCart = useCallback(() => {
    setCart(calculateCart([]));
  }, []);

  const getItemCount = useCallback(() => {
    return cart.items.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart.items]);

  const isInCart = useCallback(
    (variantId: string) => {
      return cart.items.some((item) => item.variant.id === variantId);
    },
    [cart.items]
  );

  return {
    cart,
    isOpen,
    setIsOpen,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getItemCount,
    isInCart,
    freeShippingRemaining: Math.max(0, FREE_SHIPPING_THRESHOLD - cart.subtotal),
  };
}
