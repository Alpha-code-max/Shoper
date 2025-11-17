import { Package, Pencil, Trash2 } from "lucide-react";
import { Product } from "../../types";
import { useProductStore } from "../../store/productStore";

export const ProductCard = ({ product }: { product: Product }) => {
  const { updateProduct, deleteProduct } = useProductStore();

  const unitPrice =
    product.quantity > 0 ? product.price / product.quantity : null;

  return (
    <div className="group relative bg-white dark:bg-zinc-800 rounded-xl p-5 border border-zinc-200 dark:border-zinc-700 transition-all duration-300 hover:shadow-lg hover:shadow-brand-500/10 hover:border-brand-500 dark:hover:border-brand-500">
      
      {/* Top Row */}
      <div className="flex items-start justify-between mb-3">
        <div className="p-2.5 bg-brand-50 dark:bg-brand-950/20 rounded-lg group-hover:bg-brand-100 dark:group-hover:bg-brand-900/30 transition-colors">
          <Package className="w-5 h-5 text-brand-600 dark:text-brand-400" />
        </div>

        <span
          className={`px-2 py-1 rounded-md text-xs font-medium ${
            product.quantity > 50
              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400"
              : product.quantity > 20
              ? "bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400"
              : "bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-400"
          }`}
        >
          {product.quantity} in stock
        </span>
      </div>

      {/* Product Name */}
      <h3 className="text-base font-semibold text-zinc-900 dark:text-white mb-1 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
        {product.name}
      </h3>

      {/* Description */}
      {product.description && (
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2 line-clamp-2 leading-snug">
          {product.description}
        </p>
      )}

      {/* Category */}
      {product.category && (
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-2">
          Category: <span className="font-medium">{product.category}</span>
        </p>
      )}

      {/* Price + Unit Price */}
      <div className="mt-3 mb-2 flex flex-col gap-1">
        <div className="text-lg font-bold text-zinc-900 dark:text-white leading-tight">
          ₦{product.price.toFixed(2)}
        </div>

        {unitPrice && (
          <div className="text-xs text-zinc-500 dark:text-zinc-400">
            Unit Price:{" "}
            <span className="font-semibold text-zinc-700 dark:text-zinc-300">
              ₦{unitPrice.toFixed(2)}
            </span>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-2 mt-3 pt-3 border-t border-zinc-200 dark:border-zinc-700">
        <button
          onClick={() => updateProduct(product.id, product)}
          className="px-3 py-1.5 rounded-md bg-brand-600 hover:bg-brand-700 dark:text-white text-zinc-800 text-xs font-medium flex items-center gap-1 transition"
        >
          <Pencil className="w-4 h-4" /> Edit
        </button>

        <button
          onClick={() => deleteProduct(product.id)}
          className="px-3 py-1.5 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium flex items-center gap-1 transition"
        >
          <Trash2 className="w-4 h-4" /> Delete
        </button>
      </div>
    </div>
  );
};
