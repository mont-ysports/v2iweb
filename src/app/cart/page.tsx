"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ArrowLeft, Tag } from "lucide-react";
import { formatPrice } from "@/lib/utils/formatters";
import type { Cart, CartItem } from "@/lib/types";

// ── CartPageClient (reads from localStorage) ──────────────────
export default function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("v2i_cart");
      if (stored) {
        const items: CartItem[] = JSON.parse(stored);
        const subtotal = items.reduce((s, i) => s + i.variant.price * i.quantity, 0);
        const tax = Math.round(subtotal * 0.08);
        const shipping = subtotal >= 15000 ? 0 : 995;
        setCart({
          id: "cart_local",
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

  const updateQuantity = (variantId: string, quantity: number) => {
    if (!cart) return;
    let newItems: CartItem[];
    if (quantity < 1) {
      newItems = cart.items.filter((i) => i.variant.id !== variantId);
    } else {
      newItems = cart.items.map((i) => i.variant.id === variantId ? { ...i, quantity } : i);
    }
    const subtotal = newItems.reduce((s, i) => s + i.variant.price * i.quantity, 0);
    const tax = Math.round(subtotal * 0.08);
    const shipping = subtotal >= 15000 ? 0 : 995;
    const updated = { ...cart, items: newItems, subtotal, tax, shipping, total: subtotal + tax + shipping };
    setCart(updated);
    localStorage.setItem("v2i_cart", JSON.stringify(newItems));
  };

  const removeItem = (variantId: string) => updateQuantity(variantId, 0);

  const applyCoupon = () => {
    const validCoupons = ["FAITH10", "VERSE20", "V2ILAUNCH"];
    if (validCoupons.includes(coupon.toUpperCase())) {
      setCouponApplied(true);
      setCouponError("");
    } else {
      setCouponError("Invalid coupon code.");
      setCouponApplied(false);
    }
  };

  if (!cart) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center">
        <div className="w-8 h-8 border border-brand-gold/30 border-t-brand-gold rounded-full animate-spin" />
      </div>
    );
  }

  const discount = couponApplied ? Math.round(cart.subtotal * 0.1) : 0;
  const finalTotal = cart.total - discount;

  return (
    <div className="min-h-screen bg-brand-black">
      {/* Header */}
      <div className="border-b border-white/5 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-px bg-brand-gold" />
            <span className="font-montserrat text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase">Cart</span>
          </div>
          <h1 className="font-montserrat text-4xl sm:text-5xl font-black text-brand-white uppercase tracking-tight">
            Your Cart
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {cart.items.length === 0 ? (
          <div className="text-center py-24">
            <ShoppingBag size={56} className="text-brand-white/10 mx-auto mb-6" />
            <h2 className="font-montserrat text-xl font-black text-brand-white uppercase tracking-tight mb-3">
              Your cart is empty
            </h2>
            <p className="font-inter text-sm text-brand-white/40 mb-8">
              Add some pieces to your cart to get started.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-brand-gold text-brand-black font-montserrat text-xs font-bold tracking-widest uppercase px-8 py-4 hover:bg-brand-gold-light transition-colors"
            >
              <ArrowLeft size={14} />
              Shop Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Items */}
            <div className="lg:col-span-2">
              <div className="hidden sm:grid grid-cols-12 gap-4 pb-4 border-b border-white/5 mb-4">
                <div className="col-span-6">
                  <p className="font-montserrat text-xs font-semibold tracking-widest text-brand-white/30 uppercase">Product</p>
                </div>
                <div className="col-span-2 text-center">
                  <p className="font-montserrat text-xs font-semibold tracking-widest text-brand-white/30 uppercase">Qty</p>
                </div>
                <div className="col-span-2 text-right">
                  <p className="font-montserrat text-xs font-semibold tracking-widest text-brand-white/30 uppercase">Price</p>
                </div>
                <div className="col-span-2 text-right">
                  <p className="font-montserrat text-xs font-semibold tracking-widest text-brand-white/30 uppercase">Total</p>
                </div>
              </div>

              <AnimatePresence>
                {cart.items.map((item) => (
                  <motion.div
                    key={item.variant.id}
                    layout
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-4 py-6 border-b border-white/5 items-center"
                  >
                    {/* Product */}
                    <div className="sm:col-span-6 flex gap-4">
                      <div className="relative w-20 h-24 bg-zinc-900 flex-shrink-0 overflow-hidden">
                        {item.product.images[0] && (
                          <Image
                            src={item.product.images[0].url}
                            alt={item.product.title}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        )}
                      </div>
                      <div>
                        <Link
                          href={`/shop/${item.product.handle}`}
                          className="font-montserrat text-sm font-bold text-brand-white uppercase tracking-wide hover:text-brand-gold transition-colors block mb-1"
                        >
                          {item.product.title}
                        </Link>
                        <p className="font-inter text-xs text-brand-white/40 mb-1">
                          {item.variant.selectedOptions.map((o) => o.value).join(" / ")}
                        </p>
                        <p className="font-inter text-xs text-brand-white/25">
                          SKU: {item.variant.sku}
                        </p>
                        <button
                          onClick={() => removeItem(item.variant.id)}
                          className="flex items-center gap-1 font-inter text-xs text-brand-white/30 hover:text-red-400 transition-colors mt-2"
                        >
                          <Trash2 size={11} />
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Qty */}
                    <div className="sm:col-span-2 flex justify-start sm:justify-center">
                      <div className="flex items-center border border-white/10">
                        <button
                          onClick={() => updateQuantity(item.variant.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-brand-white/50 hover:text-brand-white hover:bg-white/5 transition-colors"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="w-8 h-8 flex items-center justify-center font-montserrat text-xs font-bold text-brand-white border-x border-white/10">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.variant.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-brand-white/50 hover:text-brand-white hover:bg-white/5 transition-colors"
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                    </div>

                    {/* Unit price */}
                    <div className="sm:col-span-2 sm:text-right">
                      <p className="font-montserrat text-sm text-brand-white/60">
                        {formatPrice(item.variant.price)}
                      </p>
                    </div>

                    {/* Line total */}
                    <div className="sm:col-span-2 sm:text-right">
                      <p className="font-montserrat text-sm font-bold text-brand-white">
                        {formatPrice(item.variant.price * item.quantity)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Continue shopping */}
              <div className="mt-6">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 font-montserrat text-xs text-brand-white/40 hover:text-brand-white uppercase tracking-widest transition-colors"
                >
                  <ArrowLeft size={12} />
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* Summary */}
            <div>
              <div className="bg-zinc-900/50 border border-white/5 p-6 sticky top-8">
                <h2 className="font-montserrat text-xs font-bold tracking-widest text-brand-white/50 uppercase mb-6">
                  Order Summary
                </h2>

                {/* Coupon */}
                <div className="mb-6">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-white/30" />
                      <input
                        type="text"
                        value={coupon}
                        onChange={(e) => { setCoupon(e.target.value.toUpperCase()); setCouponError(""); }}
                        placeholder="Coupon code"
                        className="w-full bg-white/5 border border-white/10 text-brand-white placeholder:text-brand-white/25 font-inter text-sm pl-9 pr-4 py-2.5 outline-none focus:border-brand-gold/40 transition-colors"
                      />
                    </div>
                    <button
                      onClick={applyCoupon}
                      className="font-montserrat text-xs font-bold tracking-widest uppercase px-4 border border-white/10 text-brand-white/60 hover:border-brand-gold/30 hover:text-brand-gold transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {couponApplied && (
                    <p className="font-inter text-xs text-brand-gold mt-1.5">✓ Coupon applied — 10% off!</p>
                  )}
                  {couponError && (
                    <p className="font-inter text-xs text-red-400 mt-1.5">{couponError}</p>
                  )}
                </div>

                {/* Totals */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between font-inter text-sm text-brand-white/50">
                    <span>Subtotal</span>
                    <span>{formatPrice(cart.subtotal)}</span>
                  </div>
                  {couponApplied && (
                    <div className="flex justify-between font-inter text-sm text-brand-gold">
                      <span>Discount (10%)</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-inter text-sm text-brand-white/50">
                    <span>Shipping</span>
                    <span>
                      {cart.shipping === 0 ? (
                        <span className="text-brand-gold">Free</span>
                      ) : (
                        formatPrice(cart.shipping)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between font-inter text-sm text-brand-white/50">
                    <span>Tax (8%)</span>
                    <span>{formatPrice(cart.tax)}</span>
                  </div>
                  <div className="flex justify-between font-montserrat text-base font-bold text-brand-white pt-3 border-t border-white/10">
                    <span>Total</span>
                    <span>{formatPrice(finalTotal)}</span>
                  </div>
                </div>

                {/* Free shipping note */}
                {cart.shipping > 0 && (
                  <p className="font-inter text-xs text-brand-white/30 mb-4">
                    Add{" "}
                    <span className="text-brand-gold font-semibold">
                      {formatPrice(15000 - cart.subtotal)}
                    </span>{" "}
                    more for free shipping.
                  </p>
                )}

                <Link
                  href="/checkout"
                  className="flex items-center justify-center gap-2 w-full bg-brand-gold text-brand-black font-montserrat text-xs font-bold tracking-widest uppercase py-4 hover:bg-brand-gold-light transition-colors"
                >
                  Proceed to Checkout
                  <ArrowRight size={14} />
                </Link>

                <div className="mt-4 flex items-center justify-center gap-2">
                  <svg width="28" height="18" viewBox="0 0 28 18" fill="none" className="opacity-30">
                    <rect width="28" height="18" rx="3" fill="#1A1A2E"/>
                    <circle cx="10" cy="9" r="5" fill="#EB001B" fillOpacity="0.8"/>
                    <circle cx="18" cy="9" r="5" fill="#F79E1B" fillOpacity="0.8"/>
                    <path d="M14 5.3a5 5 0 0 1 0 7.4 5 5 0 0 1 0-7.4z" fill="#FF5F00" fillOpacity="0.8"/>
                  </svg>
                  <svg width="34" height="18" viewBox="0 0 34 18" fill="none" className="opacity-30">
                    <rect width="34" height="18" rx="3" fill="#16366F"/>
                    <text x="5" y="13" fontFamily="sans-serif" fontSize="8" fontWeight="bold" fill="white">VISA</text>
                  </svg>
                  <span className="font-inter text-[10px] text-brand-white/20">Secure Checkout</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
