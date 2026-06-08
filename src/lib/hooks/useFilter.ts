"use client";

import { useState, useMemo, useCallback } from "react";
import type { Product, ProductFilters, SortOption, ProductCategory } from "@/lib/types";

const defaultFilters: ProductFilters = {
  categories: [],
  sizes: [],
  colors: [],
  priceRange: [0, 50000],
  inStock: false,
};

export function useFilter(products: Product[]) {
  const [filters, setFilters] = useState<ProductFilters>(defaultFilters);
  const [sort, setSort] = useState<SortOption>("featured");

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (filters.categories.length > 0) {
      result = result.filter((p) =>
        filters.categories.includes(p.category)
      );
    }

    // Size filter
    if (filters.sizes.length > 0) {
      result = result.filter((p) =>
        p.variants.some((v) =>
          v.selectedOptions.some(
            (o) => o.name === "Size" && filters.sizes.includes(o.value)
          )
        )
      );
    }

    // Color filter
    if (filters.colors.length > 0) {
      result = result.filter((p) =>
        p.variants.some((v) =>
          v.selectedOptions.some(
            (o) => o.name === "Color" && filters.colors.includes(o.value)
          )
        )
      );
    }

    // Price range filter
    result = result.filter(
      (p) =>
        p.priceRange.minVariantPrice >= filters.priceRange[0] &&
        p.priceRange.minVariantPrice <= filters.priceRange[1]
    );

    // In stock filter
    if (filters.inStock) {
      result = result.filter((p) => p.totalInventory > 0);
    }

    // Sort
    switch (sort) {
      case "price-asc":
        result.sort(
          (a, b) =>
            a.priceRange.minVariantPrice - b.priceRange.minVariantPrice
        );
        break;
      case "price-desc":
        result.sort(
          (a, b) =>
            b.priceRange.minVariantPrice - a.priceRange.minVariantPrice
        );
        break;
      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.publishedAt).getTime() -
            new Date(a.publishedAt).getTime()
        );
        break;
      case "bestselling":
        result.sort((a, b) => b.totalInventory - a.totalInventory);
        break;
      case "featured":
      default:
        result.sort((a, b) =>
          b.tags.includes("featured") ? 1 : -1
        );
    }

    return result;
  }, [products, filters, sort]);

  const toggleCategory = useCallback((category: ProductCategory) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
  }, []);

  const toggleSize = useCallback((size: string) => {
    setFilters((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  }, []);

  const toggleColor = useCallback((color: string) => {
    setFilters((prev) => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter((c) => c !== color)
        : [...prev.colors, color],
    }));
  }, []);

  const setPriceRange = useCallback((range: [number, number]) => {
    setFilters((prev) => ({ ...prev, priceRange: range }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(defaultFilters);
  }, []);

  const activeFilterCount = useMemo(() => {
    return (
      filters.categories.length +
      filters.sizes.length +
      filters.colors.length +
      (filters.inStock ? 1 : 0)
    );
  }, [filters]);

  return {
    filters,
    sort,
    setSort,
    filteredProducts,
    toggleCategory,
    toggleSize,
    toggleColor,
    setPriceRange,
    resetFilters,
    activeFilterCount,
  };
}
