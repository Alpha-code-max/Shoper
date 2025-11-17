"use client";

import { useEffect, useState } from "react";
import { useProductStore } from "../store/productStore";

import { HeroSection } from "../components/products/HeroSection";
import { StatsBar } from "../components/products/StatsBar";
import { ProductForm } from "../components/products/ProductForm";
import { ProductSearch } from "../components/products/ProductSearch";
import { LoadingState } from "../components/products/LoadingState";
import { ErrorState } from "../components/products/ErrorState";
import { EmptyState } from "../components/products/EmptyState";
import { ProductGrid } from "../components/products/ProductGrid";

export default function ProductsPage() {
  const {
    products,
    loading,
    error,
    fetchProducts,
    createProduct,
    deleteProduct,
    updateProduct,
  } = useProductStore();

  const [search, setSearch] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.description?.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">

        <HeroSection />
        <StatsBar products={products} />

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 mt-8">
          {/* FORM */}
          <div className="lg:col-span-1">
            <div className="sticky top-6 bg-white dark:bg-zinc-800 rounded-2xl shadow-xl border dark:border-zinc-700 overflow-hidden">
              <div className="bg-zinc-800 p-6">
                <h2 className="text-2xl font-bold text-white">Add New Product</h2>
                <p className="text-sm text-brand-50 text-white">Expand your inventory instantly</p>
              </div>

              <ProductForm
                submitting={submitting}
                onSubmit={async (data) => {
                  setSubmitting(true);
                  await createProduct(data);
                  setSubmitting(false);
                }}
              />
            </div>
          </div>

          {/* PRODUCTS LIST */}
          <div className="lg:col-span-2">
            {products.length > 0 && (
              <ProductSearch value={search} onChange={setSearch} />
            )}

            {loading ? (
              <LoadingState />
            ) : error ? (
              <ErrorState message={error} onRetry={fetchProducts} />
            ) : filtered.length === 0 ? (
              <EmptyState />
            ) : (
              <ProductGrid
                products={filtered}
                onDelete={deleteProduct}
                onUpdate={updateProduct}
              />
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
