"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ArrowLeft } from "lucide-react";
import { products } from "@/lib/data/products";
import ProductCard from "@/components/shop/ProductCard";
import type { WishlistItem } from "@/lib/types";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("v2i_wishlist");
      if (stored) setWishlist(JSON.parse(stored));
    } catch {}
    setLoaded(true);
  }, []);

  const wishlistProducts = products.filter((p) =>
    wishlist.some((w) => w.productId === p.id)
  );

  if (!loaded) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center">
        <div className="w-8 h-8 border border-brand-gold/30 border-t-brand-gold rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-black">
      <div className="border-b border-white/5 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-px bg-brand-gold" />
            <span className="font-montserrat text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase">
              Wishlist
            </span>
          </div>
          <h1 className="font-montserrat text-4xl sm:text-5xl font-black text-brand-white uppercase tracking-tight">
            Saved Items
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {wishlistProducts.length === 0 ? (
          <div className="text-center py-24">
            <Heart size={56} className="text-brand-white/10 mx-auto mb-6" />
            <h2 className="font-montserrat text-xl font-black text-brand-white uppercase tracking-tight mb-3">
              Your wishlist is empty
            </h2>
            <p className="font-inter text-sm text-brand-white/40 mb-8">
              Save pieces you love by clicking the heart icon on any product.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-brand-gold text-brand-black font-montserrat text-xs font-bold tracking-widest uppercase px-8 py-4 hover:bg-brand-gold-light transition-colors"
            >
              <ArrowLeft size={14} />
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {wishlistProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
