"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import CheckoutForm from "@/components/cart/CheckoutForm";
import type { Cart, CartItem } from "@/lib/types";

export default function CheckoutPage() {
  const [cart, setCart] = useState<Cart | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("v2i_cart");
      if (stored) {
        const items: CartItem[] = JSON.parse(stored);
        const subtotal = items.reduce((s, i) => s + i.variant.price * i.quantity, 0);
        const tax = Math.round(subtotal * 0.08);
        const shipping = subtotal >= 15000 ? 0 : 995;
        setCart({
          id: "cart_checkout",
          items,
          subtotal,
          tax,
          shipping,
          total: subtotal + tax + shipping,
          currency: "USD",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      } else {
        setCart({ id: "", items: [], subtotal: 0, tax: 0, shipping: 0, total: 0, currency: "USD", createdAt: "", updatedAt: "" });
      }
    } catch {
      setCart({ id: "", items: [], subtotal: 0, tax: 0, shipping: 0, total: 0, currency: "USD", createdAt: "", updatedAt: "" });
    }
  }, []);

  if (!cart) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center">
        <div className="w-8 h-8 border border-brand-gold/30 border-t-brand-gold rounded-full animate-spin" />
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-brand-black flex flex-col items-center justify-center gap-6 px-4">
        <p className="font-montserrat text-sm text-brand-white/40 uppercase tracking-widest">
          Your cart is empty
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-brand-gold text-brand-black font-montserrat text-xs font-bold tracking-widest uppercase px-8 py-4 hover:bg-brand-gold-light transition-colors"
        >
          <ArrowLeft size={14} />
          Shop Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-black">
      {/* Header */}
      <div className="border-b border-white/5 py-5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-7 h-7">
              <path d="M2 4L16 28L30 4" stroke="#C9A86A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M8 4H24" stroke="#C9A86A" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span className="font-montserrat font-bold text-sm tracking-widest text-brand-white uppercase">
              Verse2Impress
            </span>
          </Link>
          <div className="flex items-center gap-1.5 font-inter text-xs text-brand-white/30">
            <Lock size={12} />
            Secure Checkout
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Back to cart */}
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 font-montserrat text-xs text-brand-white/40 hover:text-brand-white uppercase tracking-widest transition-colors mb-8 block"
        >
          <ArrowLeft size={12} />
          Back to Cart
        </Link>

        <h1 className="font-montserrat text-3xl sm:text-4xl font-black text-brand-white uppercase tracking-tight mb-10">
          Checkout
        </h1>

        <CheckoutForm cart={cart} />
      </div>
    </div>
  );
}
