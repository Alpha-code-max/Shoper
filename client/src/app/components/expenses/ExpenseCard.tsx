"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { DollarSign, Calendar, Trash2, PencilLine, Save, X, AlertCircle } from "lucide-react";
import { Expense, ExpenseUpdate } from "../../types";

export default function ExpenseCard({
  expense,
  onDelete,
  onUpdate,
}: {
  expense: Expense;
  onDelete: (id: string) => void;
  onUpdate: (id: string, data: ExpenseUpdate) => void;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedAmount, setEditedAmount] = useState(expense.amount);
  const [editedDescription, setEditedDescription] = useState<string>(expense.description || "");

  const handleSave = () => {
    if (!editedDescription.trim()) return alert("Description is required");
    if (isNaN(editedAmount) || editedAmount <= 0) return alert("Enter a valid amount");
    onUpdate(expense.id, { amount: editedAmount, description: editedDescription });
    setIsEditing(false);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="group relative bg-white dark:bg-zinc-800 rounded-2xl p-5 
        border border-zinc-200 dark:border-zinc-700 
        hover:border-blue-500 dark:hover:border-blue-500 
        hover:shadow-[0_8px_30px_rgba(59,130,246,0.15)] 
        transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-2.5 bg-blue-50 dark:bg-blue-950/30 rounded-xl 
          group-hover:bg-blue-100 dark:group-hover:bg-blue-900/40 transition-colors">
          <DollarSign className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>

        <span className="px-2.5 py-1 rounded-lg text-xs font-bold 
          bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" /> Expense
        </span>
      </div>

      {isEditing ? (
        <div className="space-y-3">
          <input
            type="text"
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
            className="w-full px-3 py-1.5 bg-zinc-50 dark:bg-zinc-900 
              border border-zinc-300 dark:border-zinc-600 rounded-lg 
              text-zinc-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            value={editedAmount}
            onChange={(e) => setEditedAmount(parseFloat(e.target.value))}
            className="w-full px-3 py-1.5 bg-zinc-50 dark:bg-zinc-900 
              border border-zinc-300 dark:border-zinc-600 rounded-lg 
              text-zinc-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          />

          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg"
            >
              <Save className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsEditing(false)}
              className="p-2 bg-zinc-200 dark:bg-zinc-700 hover:bg-zinc-600 
                dark:hover:bg-zinc-600 text-zinc-700 dark:text-white rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <>
          <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2 
            group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {expense.description}
          </h3>

          <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-700">
            <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              ₦
              {expense.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>

            <div className="flex gap-2">
              <button className="p-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg"
                onClick={() => setIsEditing(true)}>
                <PencilLine className="w-4 h-4" />
              </button>

              <button
                onClick={() => onDelete(expense.id)}
                className="p-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            <Calendar className="w-3.5 h-3.5" />
            <span>Added {new Date(expense.created_at).toLocaleDateString()}</span>
          </div>
        </>
      )}
    </motion.div>
  );
}
