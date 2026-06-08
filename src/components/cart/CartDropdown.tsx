"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { formatPrice } from "@/lib/utils/formatters";
import type { Cart } from "@/lib/types";

interface CartDropdownProps {
  cart: Cart;
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (variantId: string, quantity: number) => void;
  onRemoveItem: (variantId: string) => void;
  freeShippingRemaining: number;
}

export default function CartDropdown({
  cart,
  isOpen,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  freeShippingRemaining,
}: CartDropdownProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  // Close on escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const progressPercent = Math.min(
    100,
    ((15000 - freeShippingRemaining) / 15000) * 100
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            ref={overlayRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-brand-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-zinc-950 border-l border-white/5 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} className="text-brand-gold" />
                <h2 className="font-montserrat text-sm font-bold text-brand-white uppercase tracking-widest">
                  Your Cart
                </h2>
                {cart.items.length > 0 && (
                  <span className="bg-brand-gold text-brand-black font-montserrat text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cart.items.reduce((s, i) => s + i.quantity, 0)}
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                className="text-brand-white/40 hover:text-brand-white transition-colors p-1"
                aria-label="Close cart"
              >
                <X size={18} />
              </button>
            </div>

            {/* Free shipping progress */}
            {cart.items.length > 0 && (
              <div className="px-6 py-4 border-b border-white/5">
                {freeShippingRemaining > 0 ? (
                  <p className="font-inter text-xs text-brand-white/50 mb-2">
                    Add{" "}
                    <span className="text-brand-gold font-semibold">
                      {formatPrice(freeShippingRemaining)}
                    </span>{" "}
                    more for free shipping
                  </p>
                ) : (
                  <p className="font-inter text-xs text-brand-gold font-semibold mb-2">
                    ✓ You qualify for free shipping!
                  </p>
                )}
                <div className="h-0.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-brand-gold rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto">
              {cart.items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 px-6">
                  <ShoppingBag size={48} className="text-brand-white/10" />
                  <p className="font-montserrat text-sm text-brand-white/30 uppercase tracking-widest text-center">
                    Your cart is empty
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-2 font-montserrat text-xs font-bold text-brand-gold uppercase tracking-widest hover:text-brand-gold-light transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-white/5">
                  {cart.items.map((item) => (
                    <motion.div
                      key={item.variant.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex gap-4 p-6"
                    >
                      {/* Image */}
                      <div className="relative w-20 h-24 bg-zinc-900 flex-shrink-0 overflow-hidden">
                        {item.product.images[0] && (
                          <Image
                            src={item.product.images[0].url}
                            alt={item.product.images[0].altText}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/shop/${item.product.handle}`}
                          onClick={onClose}
                          className="font-montserrat text-xs font-bold text-brand-white uppercase tracking-wide hover:text-brand-gold transition-colors line-clamp-2 mb-1 block"
                        >
                          {item.product.title}
                        </Link>
                        <p className="font-inter text-xs text-brand-white/40 mb-3">
                          {item.variant.selectedOptions.map((o) => o.value).join(" / ")}
                        </p>

                        <div className="flex items-center justify-between">
                          {/* Quantity */}
                          <div className="flex items-center border border-white/10">
                            <button
                              onClick={() => onUpdateQuantity(item.variant.id, item.quantity - 1)}
                              className="w-7 h-7 flex items-center justify-center text-brand-white/50 hover:text-brand-white hover:bg-white/5 transition-colors"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="w-7 h-7 flex items-center justify-center font-montserrat text-xs font-bold text-brand-white border-x border-white/10">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.variant.id, item.quantity + 1)}
                              className="w-7 h-7 flex items-center justify-center text-brand-white/50 hover:text-brand-white hover:bg-white/5 transition-colors"
                            >
                              <Plus size={10} />
                            </button>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="font-montserrat text-sm font-bold text-brand-white">
                              {formatPrice(item.variant.price * item.quantity)}
                            </span>
                            <button
                              onClick={() => onRemoveItem(item.variant.id)}
                              className="text-brand-white/20 hover:text-red-400 transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.items.length > 0 && (
              <div className="border-t border-white/5 p-6 space-y-4">
                {/* Order summary */}
                <div className="space-y-2">
                  <div className="flex justify-between font-inter text-sm text-brand-white/50">
                    <span>Subtotal</span>
                    <span>{formatPrice(cart.subtotal)}</span>
                  </div>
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
                    <span>Tax</span>
                    <span>{formatPrice(cart.tax)}</span>
                  </div>
                  <div className="flex justify-between font-montserrat text-base font-bold text-brand-white pt-2 border-t border-white/10">
                    <span>Total</span>
                    <span>{formatPrice(cart.total)}</span>
                  </div>
                </div>

                {/* CTAs */}
                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="flex items-center justify-center gap-2 w-full bg-brand-gold text-brand-black font-montserrat text-xs font-bold tracking-widest uppercase py-4 hover:bg-brand-gold-light transition-colors"
                >
                  Checkout
                  <ArrowRight size={14} />
                </Link>
                <Link
                  href="/cart"
                  onClick={onClose}
                  className="flex items-center justify-center w-full border border-white/10 text-brand-white/60 font-montserrat text-xs font-semibold tracking-widest uppercase py-3 hover:border-brand-gold/30 hover:text-brand-white transition-colors"
                >
                  View Cart
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
