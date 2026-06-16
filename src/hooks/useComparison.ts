import { useState, useEffect } from "react";
import { Product } from "../types";

const STORAGE_KEY = "comparison_ids";
const MAX_ITEMS = 3;

export function useComparison(allProducts: Product[]) {
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedIds));
  }, [selectedIds]);

  const selectedProducts = allProducts.filter((p) =>
    selectedIds.includes(p.id)
  );

  const toggleProduct = (product: Product) => {
    setSelectedIds((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      }
      if (prev.length >= MAX_ITEMS) return prev;
      return [...prev, product.id];
    });
  };

  const removeProduct = (id: string) => {
    setSelectedIds((prev) => prev.filter((sid) => sid !== id));
  };

  const isSelected = (id: string) => selectedIds.includes(id);
  const isFull = selectedIds.length >= MAX_ITEMS;

  return {
    selectedProducts,
    selectedIds,
    toggleProduct,
    removeProduct,
    isSelected,
    isFull,
  };
}
