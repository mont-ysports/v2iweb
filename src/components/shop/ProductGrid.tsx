"use client";

import { motion } from "framer-motion";
import ProductCard from "@/components/shop/ProductCard";
import type { Product } from "@/lib/types";

interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4;
  priority?: boolean;
}

export default function ProductGrid({ products, columns = 3, priority = false }: ProductGridProps) {
  const colClass = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  }[columns];

  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="font-montserrat text-sm text-brand-white/30 uppercase tracking-widest">
          No products found
        </p>
      </div>
    );
  }

  return (
    <div className={`grid ${colClass} gap-6 lg:gap-8`}>
      {products.map((product, i) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: Math.min(i * 0.06, 0.4) }}
        >
          <ProductCard product={product} priority={priority && i < 4} />
        </motion.div>
      ))}
    </div>
  );
}
