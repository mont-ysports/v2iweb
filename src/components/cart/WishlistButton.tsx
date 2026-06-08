"use client";

import { Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface WishlistButtonProps {
  isWishlisted: boolean;
  onToggle: () => void;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function WishlistButton({
  isWishlisted,
  onToggle,
  size = "md",
  className = "",
}: WishlistButtonProps) {
  const iconSize = size === "sm" ? 14 : size === "lg" ? 20 : 16;

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      className={`relative flex items-center justify-center transition-colors group ${className}`}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={isWishlisted ? "filled" : "empty"}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.6, opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <Heart
            size={iconSize}
            className={`transition-colors ${
              isWishlisted
                ? "text-brand-gold fill-brand-gold"
                : "text-brand-white/50 group-hover:text-brand-gold fill-none"
            }`}
          />
        </motion.div>
      </AnimatePresence>
    </button>
  );
}
