"use client";

import { Product } from "../../types";
import { ProductCard } from "./ProductCard";

export function ProductGrid({
  products,
  onDelete,
  onUpdate,
}: {
  products: Product[];
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Product>) => void;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          onDelete={() => onDelete(p.id)}
          onUpdate={(updates: Partial<Product>) => onUpdate(p.id, updates)}
        />
      ))}
    </div>
  );
}
