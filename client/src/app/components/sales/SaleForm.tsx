"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";

export default function SaleForm({ submitting, onSubmit }: any) {
  const [product_name, setProductName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [total_price, setTotalPrice] = useState("");
  const [status, setStatus] = useState("fully_paid");
  const [buyer_name, setBuyerName] = useState("");
  const [amount_paid, setAmountPaid] = useState("");

  const validateForm = () => {
    if (!product_name.trim()) return "Product name is required";
    const q = parseInt(quantity);
    if (!quantity || isNaN(q) || q <= 0) return "Valid quantity is required";
    const tp = parseFloat(total_price);
    if (!total_price || isNaN(tp) || tp <= 0) return "Valid total price is required";
    if (status === "partially_paid") {
      const ap = parseFloat(amount_paid || "0");
      if (isNaN(ap) || ap < 0 || ap > tp)
        return "Enter a valid amount paid (0 - total price)";
    }
    return null;
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const err = validateForm();
    if (err) return alert(err);

    await onSubmit({
      product_name,
      quantity: parseInt(quantity),
      total_price: parseFloat(total_price),
      buyer_name: buyer_name.trim() || undefined,
      amount_paid:
        status === "fully_paid"
          ? parseFloat(total_price)
          : parseFloat(amount_paid || "0"),
      status,
    });

    setProductName("");
    setQuantity("");
    setTotalPrice("");
    setBuyerName("");
    setAmountPaid("");
    setStatus("fully_paid");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="backdrop-blur-sm bg-white/80 dark:bg-zinc-800/80 rounded-2xl border border-zinc-200 dark:border-zinc-700 shadow-xl overflow-hidden"
    >
      <div className="bg-gradient-to-br from-emerald-600 to-teal-500 p-6">
        <h2 className="text-2xl font-bold text-white mb-1">Record Sale</h2>
        <p className="text-emerald-50 text-sm">Add new transaction</p>
      </div>

      <div className="p-6 space-y-5">
        {/* product name */}
        <div>
          <label className="block text-sm font-semibold text-zinc-900 dark:text-white mb-2">
            Product Name *
          </label>
          <input
            type="text"
            value={product_name}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="e.g., Wireless Mouse"
            className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border rounded-xl"
            disabled={submitting}
          />
        </div>

        {/* quantity */}
        <div>
          <label className="block text-sm font-semibold">Quantity *</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="1"
            className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border rounded-xl"
            disabled={submitting}
          />
        </div>

        {/* total price */}
        <div>
          <label className="flex items-center gap-1 text-sm font-semibold mb-2">
            Total Price (₦) *
            <AlertCircle className="w-3.5 h-3.5 text-zinc-400" />
          </label>
          <input
            type="number"
            step="0.01"
            value={total_price}
            onChange={(e) => setTotalPrice(e.target.value)}
            placeholder="5000.00"
            className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border rounded-xl"
            disabled={submitting}
          />
        </div>

        {/* payment status */}
        <div>
          <label className="block text-sm font-semibold mb-2">Payment Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border rounded-xl"
          >
            <option value="fully_paid">Paid in Full</option>
            <option value="partially_paid">Partially Paid</option>
            <option value="not_paid">Unpaid</option>
          </select>
        </div>

        {(status === "partially_paid" || status === "not_paid") && (
          <div>
            <label className="block text-sm font-semibold mb-2">Buyer Name</label>
            <input
              type="text"
              value={buyer_name}
              onChange={(e) => setBuyerName(e.target.value)}
              placeholder="Buyer name"
              className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border rounded-xl"
              disabled={submitting}
            />
          </div>
        )}

        {status === "partially_paid" && (
          <div>
            <label className="block text-sm font-semibold mb-2">Amount Paid (₦)</label>
            <input
              type="number"
              value={amount_paid}
              onChange={(e) => setAmountPaid(e.target.value)}
              placeholder="5000"
              className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900 border rounded-xl"
            />
          </div>
        )}

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleSubmit}
          disabled={submitting}
          className="w-full px-6 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-bold rounded-xl"
        >
          {submitting ? "Recording..." : "Record Transaction"}
        </motion.button>
      </div>
    </motion.div>
  );
}
