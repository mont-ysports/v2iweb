"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { formatPrice, getDiscountPercent } from "@/lib/utils/formatters";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);

  const primaryImage = product.images[imageIndex] || product.images[0];
  const hoverImage = product.images[1] || product.images[0];
  const baseVariant = product.variants[0];
  const price = baseVariant?.price;
  const compareAtPrice = baseVariant?.compareAtPrice;
  const discount = compareAtPrice ? getDiscountPercent(price, compareAtPrice) : 0;
  const isNew = product.tags.includes("new-arrival");
  const isSale = discount > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-zinc-900 mb-4">
        {/* Primary image */}
        <Image
          src={primaryImage.url}
          alt={primaryImage.altText}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`object-cover transition-all duration-700 ${
            hoverImage.url !== primaryImage.url
              ? "group-hover:opacity-0"
              : ""
          }`}
          priority={priority}
        />

        {/* Hover image */}
        {hoverImage.url !== primaryImage.url && (
          <Image
            src={hoverImage.url}
            alt={hoverImage.altText}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isNew && (
            <span className="bg-brand-gold text-brand-black font-montserrat text-[10px] font-bold tracking-widest uppercase px-2.5 py-1">
              New
            </span>
          )}
          {isSale && (
            <span className="bg-brand-white text-brand-black font-montserrat text-[10px] font-bold tracking-widest uppercase px-2.5 py-1">
              -{discount}%
            </span>
          )}
        </div>

        {/* Quick actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            className={`w-9 h-9 flex items-center justify-center transition-colors ${
              isWishlisted
                ? "bg-brand-gold text-brand-black"
                : "bg-brand-black/70 text-brand-white hover:bg-brand-gold hover:text-brand-black"
            }`}
            aria-label="Add to wishlist"
          >
            <Heart size={14} fill={isWishlisted ? "currentColor" : "none"} />
          </button>
          <Link
            href={`/shop/${product.handle}`}
            className="w-9 h-9 flex items-center justify-center bg-brand-black/70 text-brand-white hover:bg-brand-gold hover:text-brand-black transition-colors"
            aria-label="Quick view"
          >
            <Eye size={14} />
          </Link>
        </div>

        {/* Add to cart overlay */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <Link
            href={`/shop/${product.handle}`}
            className="flex items-center justify-center gap-2 w-full bg-brand-gold text-brand-black font-montserrat text-xs font-bold tracking-widest uppercase py-3 hover:bg-brand-gold-light transition-colors"
          >
            <ShoppingBag size={14} />
            Add to Cart
          </Link>
        </div>
      </div>

      {/* Product Info */}
      <div>
        {/* Scripture reference */}
        {product.scriptureReference && (
          <p className="font-inter text-xs text-brand-gold/70 mb-1">
            {product.scriptureReference}
          </p>
        )}

        <Link href={`/shop/${product.handle}`}>
          <h3 className="font-montserrat text-sm font-semibold text-brand-white hover:text-brand-gold transition-colors tracking-wide uppercase mb-1.5">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center gap-3">
          <span className="font-montserrat text-sm font-bold text-brand-white">
            {price ? formatPrice(price) : "—"}
          </span>
          {compareAtPrice && compareAtPrice > price && (
            <span className="font-inter text-xs text-brand-white/30 line-through">
              {formatPrice(compareAtPrice)}
            </span>
          )}
        </div>

        {/* Color swatches */}
        {product.options.find((o) => o.name === "Color") && (
          <div className="flex gap-1.5 mt-2">
            {product.options
              .find((o) => o.name === "Color")!
              .values.slice(0, 4)
              .map((color) => (
                <div
                  key={color}
                  title={color}
                  className="w-3.5 h-3.5 rounded-full border border-white/20"
                  style={{
                    backgroundColor:
                      color === "Black"
                        ? "#0A0A0A"
                        : color === "White"
                        ? "#F5F5F5"
                        : color === "Olive"
                        ? "#6B6B3A"
                        : color === "Navy"
                        ? "#1B2B4B"
                        : color === "Cream"
                        ? "#F5F0E8"
                        : color === "Charcoal"
                        ? "#3C3C3C"
                        : color === "Burgundy"
                        ? "#6B2C3C"
                        : color === "Khaki"
                        ? "#C3A882"
                        : color === "Tan"
                        ? "#D4B896"
                        : color === "Natural"
                        ? "#E8DCC8"
                        : color === "Stone"
                        ? "#8C8C7A"
                        : "#888",
                  }}
                />
              ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
