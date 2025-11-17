"use client";

import { useState } from "react";
import { ProductCreate } from "../../types";

export function ProductForm({
  onSubmit,
  submitting,
}: {
  onSubmit: (p: ProductCreate) => void;
  submitting: boolean;
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const validateForm = () => {
    if (!name.trim()) return "Product name is required";

    const numPrice = parseFloat(price);
    if (!price || isNaN(numPrice) || numPrice <= 0)
      return "Price must be positive";

    const numQty = parseInt(quantity, 10);
    if (!quantity || isNaN(numQty) || numQty < 0)
      return "Quantity must be non-negative";

    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errorMsg = validateForm();
    if (errorMsg) return alert(errorMsg);

    onSubmit({
      name,
      description: description.trim() || null,
      price: parseFloat(price),
      quantity: parseInt(quantity, 10),
      category: category.trim() || null,
    });

    setName("");
    setDescription("");
    setCategory("");
    setPrice("");
    setQuantity("");
  };

  return (
    <form className="p-6 space-y-5" onSubmit={handleSubmit}>
      <div>
        <label className="block text-sm font-semibold mb-1">Product Name *</label>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">Enter the name of your product</p>
        <input
          placeholder="e.g., Wireless Headphones"
          className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl"
          disabled={submitting}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1">Description</label>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">Add a short description for your product</p>
        <textarea
          placeholder="What makes this product special?"
          rows={3}
          className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl resize-none"
          disabled={submitting}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1">Category</label>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">Specify the product category</p>
        <input
          placeholder="e.g., Electronics"
          className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl"
          disabled={submitting}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
      </div>

      <div className="flex gap-4 items-center">
        <div className="flex-1">
          <label className="block text-sm font-semibold mb-1">Price *</label>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">Enter the total price of the product</p>
          <input
            type="number"
            step="0.01"
            placeholder="0.00"
            className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl"
            disabled={submitting}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <div className="flex-1">
          <label className="block text-sm font-semibold mb-1">Quantity *</label>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">Enter the available stock</p>
          <input
            type="number"
            placeholder="0"
            className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl"
            disabled={submitting}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </div>
      </div>

      <button
        disabled={submitting}
        className="w-full px-6 py-3.5 bg-zinc-800 text-white font-bold rounded-xl"
      >
        {submitting ? "Adding..." : "Add to Catalog"}
      </button>
    </form>
  );
}
