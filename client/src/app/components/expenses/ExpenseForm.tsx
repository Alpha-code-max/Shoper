"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ExpenseCreate } from "../../types";

export default function ExpenseForm({
  onSubmit,
  submitting,
}: {
  onSubmit: (data: ExpenseCreate) => void;
  submitting: boolean;
}) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return alert("Description required");
    if (!amount || parseFloat(amount) <= 0) return alert("Enter valid amount");

    onSubmit({
      description: description.trim(),
      amount: parseFloat(amount),
    });

    setDescription("");
    setAmount("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-6 backdrop-blur-sm bg-white/80 
        dark:bg-zinc-800/80 rounded-2xl border border-zinc-200 
        dark:border-zinc-700 shadow-xl overflow-hidden"
    >
      <div className="bg-gradient-to-br from-blue-600 to-blue-400 p-6">
        <h2 className="text-2xl font-bold text-white mb-1">Add New Expense</h2>
        <p className="text-blue-50 text-sm">Record your spending easily</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-5">
        <div>
          <label className="block text-sm font-semibold mb-2 text-zinc-900 dark:text-white">
            Description *
          </label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Office Supplies"
            className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 
              border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white 
              focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-zinc-900 dark:text-white">
            Amount (₦) *
          </label>
          <input
            type="number"
            value={amount}
            step="0.01"
            onChange={(e) => setAmount(e.target.value)}
            placeholder="1000.00"
            className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border 
              border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white 
              focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          disabled={submitting}
          className="w-full px-6 py-3.5 bg-gradient-to-r 
            from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 
            text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 
            disabled:opacity-50"
        >
          {submitting ? "Adding..." : "Add Expense"}
        </motion.button>
      </form>
    </motion.div>
  );
}
