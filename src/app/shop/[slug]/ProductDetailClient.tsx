"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShoppingBag, Heart, Share2, ChevronLeft, ChevronRight,
  Star, Truck, RefreshCw, Shield, Check,
} from "lucide-react";
import { formatPrice, getDiscountPercent } from "@/lib/utils/formatters";
import ProductCard from "@/components/shop/ProductCard";
import type { Product } from "@/lib/types";

const COLOR_MAP: Record<string, string> = {
  Black: "#0A0A0A",
  White: "#F5F5F5",
  Olive: "#6B6B3A",
  Navy: "#1B2B4B",
  Cream: "#F5F0E8",
  Charcoal: "#3C3C3C",
  Burgundy: "#6B2C3C",
  Khaki: "#C3A882",
  Tan: "#D4B896",
  Natural: "#E8DCC8",
  Stone: "#8C8C7A",
};

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export default function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    const defaults: Record<string, string> = {};
    product.options.forEach((opt) => { defaults[opt.name] = opt.values[0]; });
    return defaults;
  });
  const [quantity, setQuantity] = useState(1);
  const [imageIndex, setImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const selectedVariant =
    product.variants.find((v) =>
      v.selectedOptions.every((o) => selectedOptions[o.name] === o.value)
    ) ?? product.variants[0];

  const price = selectedVariant?.price ?? product.priceRange.minVariantPrice;
  const compareAtPrice = selectedVariant?.compareAtPrice;
  const discount = compareAtPrice ? getDiscountPercent(price, compareAtPrice) : 0;
  const inStock = (selectedVariant?.inventoryQuantity ?? 0) > 0;

  const handleAddToCart = () => {
    if (!selectedVariant) return;
    // Persist to localStorage
    try {
      const existing = JSON.parse(localStorage.getItem("v2i_cart") || "[]");
      const idx = existing.findIndex((i: { variant: { id: string } }) => i.variant.id === selectedVariant.id);
      if (idx >= 0) {
        existing[idx].quantity += quantity;
      } else {
        existing.push({ product, variant: selectedVariant, quantity });
      }
      localStorage.setItem("v2i_cart", JSON.stringify(existing));
      window.dispatchEvent(new Event("storage"));
    } catch {}
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    try {
      const existing = JSON.parse(localStorage.getItem("v2i_wishlist") || "[]");
      if (isWishlisted) {
        const updated = existing.filter((i: { productId: string }) => i.productId !== product.id);
        localStorage.setItem("v2i_wishlist", JSON.stringify(updated));
      } else {
        existing.push({ productId: product.id, addedAt: new Date().toISOString() });
        localStorage.setItem("v2i_wishlist", JSON.stringify(existing));
      }
      window.dispatchEvent(new Event("storage"));
    } catch {}
  };

  const mockReviews = [
    { name: "Marcus T.", rating: 5, comment: "Incredible quality. Worth every penny.", date: "Oct 2024" },
    { name: "Jasmine W.", rating: 5, comment: "The fit is perfect and the craftsmanship is elite.", date: "Sep 2024" },
    { name: "David O.", rating: 5, comment: "This is my third V2I piece. They never disappoint.", date: "Sep 2024" },
  ];

  // Structured data for SEO
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    brand: { "@type": "Brand", name: "Verse2Impress" },
    image: product.images.map((i) => i.url),
    offers: {
      "@type": "Offer",
      price: (price / 100).toFixed(2),
      priceCurrency: "USD",
      availability: inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `https://verse2impress.com/shop/${product.handle}`,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: "3",
    },
  };

  return (
    <div className="min-h-screen bg-brand-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      {/* Breadcrumb */}
      <div className="border-b border-white/5 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 font-inter text-xs text-brand-white/30">
            <Link href="/" className="hover:text-brand-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-brand-white transition-colors">Shop</Link>
            <span>/</span>
            <span className="text-brand-white/60">{product.title}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* ── Gallery ─────────────────────────── */}
          <div>
            {/* Main image */}
            <div className="relative aspect-[3/4] overflow-hidden bg-zinc-900 mb-4">
              <Image
                src={product.images[imageIndex]?.url ?? product.images[0].url}
                alt={product.images[imageIndex]?.altText ?? product.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setImageIndex((i) => Math.max(0, i - 1))}
                    disabled={imageIndex === 0}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-brand-black/70 flex items-center justify-center text-brand-white hover:bg-brand-gold hover:text-brand-black transition-colors disabled:opacity-30"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => setImageIndex((i) => Math.min(product.images.length - 1, i + 1))}
                    disabled={imageIndex === product.images.length - 1}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-brand-black/70 flex items-center justify-center text-brand-white hover:bg-brand-gold hover:text-brand-black transition-colors disabled:opacity-30"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
              {discount > 0 && (
                <div className="absolute top-4 left-4 bg-brand-white text-brand-black font-montserrat text-xs font-bold px-2.5 py-1">
                  -{discount}%
                </div>
              )}
            </div>
            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={img.id}
                    onClick={() => setImageIndex(i)}
                    className={`relative w-20 aspect-square overflow-hidden border-2 transition-colors ${i === imageIndex ? "border-brand-gold" : "border-transparent"}`}
                  >
                    <Image src={img.url} alt={img.altText} fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Info ─────────────────────────────── */}
          <div>
            {product.scriptureReference && (
              <p className="font-inter text-xs text-brand-gold/70 mb-2">{product.scriptureReference}</p>
            )}
            <h1 className="font-montserrat text-3xl sm:text-4xl font-black text-brand-white uppercase tracking-tight mb-4">
              {product.title}
            </h1>

            {/* Stars */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={12} fill="#C9A86A" className="text-brand-gold" />
                ))}
              </div>
              <span className="font-inter text-xs text-brand-white/40">{mockReviews.length} reviews</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mb-8">
              <span className="font-montserrat text-3xl font-black text-brand-white">{formatPrice(price)}</span>
              {compareAtPrice && compareAtPrice > price && (
                <span className="font-inter text-lg text-brand-white/30 line-through">{formatPrice(compareAtPrice)}</span>
              )}
            </div>

            {/* Variant Selectors */}
            {product.options.map((option) => (
              <div key={option.name} className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <label className="font-montserrat text-xs font-semibold tracking-widest text-brand-white/70 uppercase">
                    {option.name}: <span className="text-brand-white">{selectedOptions[option.name]}</span>
                  </label>
                  {option.name === "Size" && (
                    <button className="font-inter text-xs text-brand-gold/70 hover:text-brand-gold transition-colors">Size Guide</button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {option.values.map((value) => {
                    const variantForOption = product.variants.find((v) =>
                      v.selectedOptions.some((o) => o.name === option.name && o.value === value)
                    );
                    const outOfStock = variantForOption ? variantForOption.inventoryQuantity === 0 : false;
                    const isSelected = selectedOptions[option.name] === value;

                    if (option.name === "Color") {
                      return (
                        <button
                          key={value}
                          onClick={() => setSelectedOptions((prev) => ({ ...prev, [option.name]: value }))}
                          disabled={outOfStock}
                          title={value}
                          className={`w-8 h-8 rounded-full border-2 transition-all ${
                            isSelected ? "border-brand-gold scale-110" : "border-transparent hover:border-white/40"
                          } ${outOfStock ? "opacity-30 cursor-not-allowed" : ""}`}
                          style={{ backgroundColor: COLOR_MAP[value] || "#888" }}
                        />
                      );
                    }

                    return (
                      <button
                        key={value}
                        onClick={() => setSelectedOptions((prev) => ({ ...prev, [option.name]: value }))}
                        disabled={outOfStock}
                        className={`min-w-[3rem] px-4 py-2.5 font-montserrat text-xs font-semibold border transition-colors ${
                          isSelected
                            ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                            : outOfStock
                            ? "border-white/5 text-brand-white/20 cursor-not-allowed line-through"
                            : "border-white/10 text-brand-white/70 hover:border-brand-gold/40 hover:text-brand-white"
                        }`}
                      >
                        {value}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Quantity */}
            <div className="mb-6">
              <label className="font-montserrat text-xs font-semibold tracking-widest text-brand-white/70 uppercase mb-3 block">
                Quantity
              </label>
              <div className="flex items-center border border-white/10 w-fit">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="w-12 h-12 flex items-center justify-center text-brand-white/60 hover:text-brand-white hover:bg-white/5 transition-colors font-montserrat text-lg">−</button>
                <span className="w-12 h-12 flex items-center justify-center font-montserrat text-sm font-bold text-brand-white border-x border-white/10">{quantity}</span>
                <button onClick={() => setQuantity((q) => q + 1)} className="w-12 h-12 flex items-center justify-center text-brand-white/60 hover:text-brand-white hover:bg-white/5 transition-colors font-montserrat text-lg">+</button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex gap-3 mb-8">
              <motion.button
                onClick={handleAddToCart}
                disabled={!inStock}
                whileTap={{ scale: 0.97 }}
                className={`flex-1 inline-flex items-center justify-center gap-2 font-montserrat text-xs font-bold tracking-widest uppercase py-4 transition-colors ${
                  addedToCart
                    ? "bg-green-600 text-white"
                    : inStock
                    ? "bg-brand-gold text-brand-black hover:bg-brand-gold-light"
                    : "bg-white/10 text-brand-white/30 cursor-not-allowed"
                }`}
              >
                {addedToCart ? <><Check size={14} /> Added to Cart</> : <><ShoppingBag size={14} /> {inStock ? "Add to Cart" : "Out of Stock"}</>}
              </motion.button>
              <button
                onClick={handleWishlist}
                className={`w-14 h-14 flex items-center justify-center border transition-colors ${
                  isWishlisted
                    ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                    : "border-white/10 text-brand-white/50 hover:border-brand-gold/40 hover:text-brand-gold"
                }`}
              >
                <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
              </button>
              <button
                onClick={() => navigator.share?.({ title: product.title, url: window.location.href })}
                className="w-14 h-14 flex items-center justify-center border border-white/10 text-brand-white/50 hover:border-brand-gold/40 hover:text-brand-gold transition-colors"
              >
                <Share2 size={16} />
              </button>
            </div>

            {/* Scripture */}
            {product.scripture && (
              <div className="border border-brand-gold/20 bg-brand-gold/5 p-5 mb-8">
                <p className="font-inter text-sm text-brand-white/70 italic mb-2">
                  &ldquo;{product.scripture}&rdquo;
                </p>
                <p className="font-montserrat text-xs font-bold text-brand-gold tracking-widest uppercase">
                  — {product.scriptureReference}
                </p>
              </div>
            )}

            {/* Description */}
            <div className="mb-8 border-t border-white/5 pt-8">
              <h3 className="font-montserrat text-xs font-bold tracking-widest text-brand-white/50 uppercase mb-4">Description</h3>
              <p className="font-inter text-sm text-brand-white/60 leading-relaxed">{product.description}</p>
            </div>

            {/* Shipping icons */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-8">
              {[
                { icon: Truck, label: "Free Shipping", sub: "Orders over $150" },
                { icon: RefreshCw, label: "Free Returns", sub: "Within 30 days" },
                { icon: Shield, label: "Quality Assured", sub: "Premium materials" },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="text-center">
                  <Icon size={18} className="text-brand-gold/60 mx-auto mb-2" />
                  <p className="font-montserrat text-xs font-semibold text-brand-white/70 uppercase tracking-wide">{label}</p>
                  <p className="font-inter text-[11px] text-brand-white/30 mt-0.5">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-20 pt-16 border-t border-white/5">
          <h2 className="font-montserrat text-2xl font-black text-brand-white uppercase tracking-tight mb-10">
            Customer Reviews
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockReviews.map((review, i) => (
              <div key={i} className="border border-white/5 p-6 hover:border-brand-gold/20 transition-colors">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} size={12} fill="#C9A86A" className="text-brand-gold" />
                  ))}
                </div>
                <p className="font-inter text-sm text-brand-white/70 italic mb-4">&ldquo;{review.comment}&rdquo;</p>
                <div className="flex items-center justify-between">
                  <p className="font-montserrat text-xs font-bold text-brand-white uppercase">{review.name}</p>
                  <p className="font-inter text-xs text-brand-white/30">{review.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-20 pt-16 border-t border-white/5">
            <h2 className="font-montserrat text-2xl font-black text-brand-white uppercase tracking-tight mb-10">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
