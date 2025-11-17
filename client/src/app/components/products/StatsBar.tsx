"use client";

import { Package, TrendingUp } from "lucide-react";
import { Product } from "../../types";

export function StatsBar({ products }: { products: Product[] }) {
  return (
    <div className="flex flex-wrap gap-6 mt-6">
      <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
        <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
        <span className="font-semibold">{products.length}</span>
        <span className="text-zinc-600 dark:text-zinc-400">Products</span>
      </div>

      <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
        <Package className="w-5 h-5 text-brand-600 dark:text-brand-400" />
        <span className="font-semibold">
          {products.reduce((sum, p) => sum + p.quantity, 0)}
        </span>
        <span className="text-zinc-600 dark:text-zinc-400">Total Stock</span>
      </div>
    </div>
  );
}
