import {
  Users,
  AlertCircle,
  Mail,
  Phone,
  Calendar,
  DollarSign,
} from "lucide-react";
import { motion } from "framer-motion";


const DebtorCard = ({ debtor }) => (
  <motion.div
    whileHover={{ y: -4 }}
    transition={{ type: "spring", stiffness: 200 }}
    className="group relative bg-white dark:bg-zinc-800 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-700 hover:border-rose-500 dark:hover:border-rose-500 hover:shadow-[0_8px_30px_rgba(225,29,72,0.15)] transition-all duration-300"
  >
    <div className="flex items-start justify-between mb-4">
      <div className="p-2.5 bg-rose-50 dark:bg-rose-950/30 rounded-xl group-hover:bg-rose-100 dark:group-hover:bg-rose-900/40 transition-colors">
        <Users className="w-5 h-5 text-rose-600 dark:text-rose-400" />
      </div>
      <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400 flex items-center gap-1">
        <AlertCircle className="w-3 h-3" /> Owed
      </span>
    </div>

    <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-3 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
      {debtor.name}
    </h3>

    <div className="space-y-2 mb-4">
      {debtor.email && (
        <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
          <Mail className="w-4 h-4 text-zinc-400" />
          <span className="truncate">{debtor.email}</span>
        </div>
      )}
      {debtor.phone && (
        <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
          <Phone className="w-4 h-4 text-zinc-400" />
          <span>{debtor.phone}</span>
        </div>
      )}
      <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-500">
        <Calendar className="w-3.5 h-3.5" />
        <span>Added {new Date(debtor.created_at).toLocaleDateString()}</span>
      </div>
    </div>

    <div className="pt-4 border-t border-zinc-100 dark:border-zinc-700">
      <div className="flex items-baseline gap-1 mb-2">
        <span className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">
          Amount Owed
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-rose-600 dark:text-rose-400">
          ₦
          {debtor.amount_owed.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </span>
        <button className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium rounded-lg transition-colors">
          Manage
        </button>
      </div>
    </div>
  </motion.div>
);
