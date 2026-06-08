"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X, Search } from "lucide-react";
import { products } from "@/lib/data/products";
import { useFilter } from "@/lib/hooks/useFilter";
import ProductCard from "@/components/shop/ProductCard";
import type { ProductCategory, SortOption } from "@/lib/types";

const CATEGORIES: { value: ProductCategory; label: string }[] = [
  { value: "hoodies", label: "Hoodies" },
  { value: "tees", label: "Tees" },
  { value: "joggers", label: "Joggers" },
  { value: "hats", label: "Hats" },
  { value: "accessories", label: "Accessories" },
  { value: "outerwear", label: "Outerwear" },
];

const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "One Size"];
const COLORS = ["Black", "White", "Olive", "Navy", "Cream", "Charcoal", "Burgundy", "Khaki", "Natural", "Stone"];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "bestselling", label: "Best Selling" },
];

export default function ShopPage() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const {
    filters,
    sort,
    setSort,
    filteredProducts,
    toggleCategory,
    toggleSize,
    toggleColor,
    resetFilters,
    activeFilterCount,
  } = useFilter(products);

  const displayedProducts = useMemo(() => {
    if (!searchQuery.trim()) return filteredProducts;
    const q = searchQuery.toLowerCase();
    return filteredProducts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q))
    );
  }, [filteredProducts, searchQuery]);

  return (
    <div className="min-h-screen bg-brand-black">
      {/* Page Header */}
      <div className="border-b border-white/5 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-3"
          >
            <div className="w-6 h-px bg-brand-gold" />
            <span className="font-montserrat text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase">
              Collection
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-montserrat text-4xl sm:text-5xl font-black text-brand-white uppercase tracking-tight"
          >
            All Products
          </motion.h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            {/* Filter Toggle */}
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="inline-flex items-center gap-2 font-montserrat text-xs font-semibold tracking-widest text-brand-white/70 hover:text-brand-white uppercase border border-white/10 hover:border-brand-gold/30 px-4 py-2.5 transition-colors"
            >
              <SlidersHorizontal size={14} />
              Filters
              {activeFilterCount > 0 && (
                <span className="bg-brand-gold text-brand-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Active filter chips */}
            {activeFilterCount > 0 && (
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 font-montserrat text-xs text-brand-white/40 hover:text-brand-white uppercase transition-colors"
              >
                <X size={12} />
                Clear all
              </button>
            )}

            <p className="font-inter text-sm text-brand-white/30">
              {displayedProducts.length} products
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-white/30" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="bg-white/5 border border-white/10 text-brand-white placeholder:text-brand-white/25 font-inter text-sm pl-9 pr-4 py-2.5 outline-none focus:border-brand-gold/40 transition-colors w-48"
              />
            </div>

            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="bg-white/5 border border-white/10 text-brand-white/70 font-inter text-sm px-4 py-2.5 outline-none focus:border-brand-gold/40 transition-colors appearance-none cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-zinc-900">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          {filtersOpen && (
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden lg:block w-56 flex-shrink-0"
            >
              {/* Categories */}
              <div className="mb-8">
                <h3 className="font-montserrat text-xs font-bold tracking-widest text-brand-white/50 uppercase mb-4">
                  Category
                </h3>
                <div className="space-y-2">
                  {CATEGORIES.map((cat) => (
                    <label key={cat.value} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={filters.categories.includes(cat.value)}
                        onChange={() => toggleCategory(cat.value)}
                        className="w-3.5 h-3.5 accent-brand-gold"
                      />
                      <span className={`font-inter text-sm transition-colors ${
                        filters.categories.includes(cat.value)
                          ? "text-brand-gold"
                          : "text-brand-white/60 group-hover:text-brand-white"
                      }`}>
                        {cat.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mb-8">
                <h3 className="font-montserrat text-xs font-bold tracking-widest text-brand-white/50 uppercase mb-4">
                  Size
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      className={`font-montserrat text-xs py-2 border transition-colors ${
                        filters.sizes.includes(size)
                          ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                          : "border-white/10 text-brand-white/50 hover:border-brand-gold/30 hover:text-brand-white"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="mb-8">
                <h3 className="font-montserrat text-xs font-bold tracking-widest text-brand-white/50 uppercase mb-4">
                  Color
                </h3>
                <div className="space-y-2">
                  {COLORS.map((color) => (
                    <label key={color} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={filters.colors.includes(color)}
                        onChange={() => toggleColor(color)}
                        className="w-3.5 h-3.5 accent-brand-gold"
                      />
                      <span className={`font-inter text-sm transition-colors ${
                        filters.colors.includes(color)
                          ? "text-brand-gold"
                          : "text-brand-white/60 group-hover:text-brand-white"
                      }`}>
                        {color}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </motion.aside>
          )}

          {/* Product Grid */}
          <div className="flex-1">
            {displayedProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-montserrat text-sm text-brand-white/40 uppercase tracking-widest mb-4">
                  No products found
                </p>
                <button
                  onClick={resetFilters}
                  className="font-montserrat text-xs font-bold text-brand-gold uppercase tracking-widest hover:text-brand-gold-light transition-colors"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className={`grid grid-cols-1 sm:grid-cols-2 ${filtersOpen ? "lg:grid-cols-3" : "lg:grid-cols-3 xl:grid-cols-4"} gap-6 lg:gap-8`}>
                {displayedProducts.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <ProductCard product={product} priority={i < 4} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
