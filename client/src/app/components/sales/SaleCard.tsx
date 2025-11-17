// ======= Sale Card (Refined: spacious, elegant, premium feel) =======

import { motion } from "framer-motion"
import { ShoppingCart, AlertCircle, Package, Calendar, User, Trash2 } from "lucide-react";
import { useState } from "react";

const SaleCard = ({
  sale,
  onDelete,
}: {
  sale: any;
  onDelete: (id: number) => void;
}) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const getBadgeColor = (status: string) => {
    switch (status) {
      case "fully_paid":
        return "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400";
      case "partially_paid":
        return "bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400";
      case "not_paid":
        return "bg-rose-100 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400";
      default:
        return "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400";
    }
  };

  const unpaidAmount = sale.total_price - sale.amount_paid;

  const handleDelete = async () => {
    const confirmDelete = window.confirm(`Delete sale for ${sale.product_name}?`);
    if (!confirmDelete) return;
    setIsDeleting(true);
    setTimeout(() => onDelete(sale.id), 300);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 200 }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`group relative bg-white dark:bg-zinc-800 rounded-3xl p-7 border border-zinc-200 dark:border-zinc-700 hover:border-emerald-500 dark:hover:border-emerald-500 hover:shadow-[0_8px_40px_rgba(16,185,129,0.1)] transition-all duration-500 ${
        isDeleting ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
      }`}
    >
      {/* ===== Header ===== */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/40 transition-colors">
            <ShoppingCart className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
              {sale.product_name}
            </h3>
            {sale.buyer_name && (
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-zinc-400" /> {sale.buyer_name}
              </p>
            )}
          </div>
        </div>

        <span
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize flex items-center gap-1 ${getBadgeColor(
            sale.status
          )}`}
        >
          <AlertCircle className="w-3.5 h-3.5" />
          {sale.status.replace("_", " ")}
        </span>
      </div>

      {/* ===== Details Section ===== */}
      <div className="space-y-4 mb-6">
        <div className="flex items-center justify-between text-sm">
          <span className="text-zinc-600 dark:text-zinc-400 flex items-center gap-2">
            <Package className="w-4 h-4 text-zinc-400" /> Quantity
          </span>
          <span className="font-medium text-zinc-900 dark:text-white">
            {sale.quantity}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-zinc-600 dark:text-zinc-400 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-zinc-400" /> Date
          </span>
          <span className="text-zinc-700 dark:text-zinc-300">
            {new Date(sale.sold_at).toLocaleDateString()}
          </span>
        </div>

        {sale.status !== "fully_paid" && (
          <div className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed bg-zinc-50 dark:bg-zinc-900/30 p-3 rounded-xl">
            <p>
              <span className="font-medium text-zinc-700 dark:text-white">Paid:</span> ₦
              {sale.amount_paid.toLocaleString()}
            </p>
            <p>
              <span className="font-medium text-zinc-700 dark:text-white">
                Unpaid:
              </span>{" "}
              ₦{unpaidAmount.toLocaleString()}
            </p>
          </div>
        )}
      </div>

      {/* ===== Footer Section ===== */}
      <div className="pt-5 border-t border-zinc-100 dark:border-zinc-700 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">
            Total Price
          </span>
          <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
            ₦
            {sale.total_price.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg shadow-sm transition-all">
            Manage
          </button>
          <button
            onClick={handleDelete}
            className="p-2.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 transition-all ml-2"
          >
            <Trash2 className="w-5 h-5 text-red-500" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default SaleCard;