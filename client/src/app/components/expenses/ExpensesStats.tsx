import { DollarSign } from "lucide-react";
import { Expense } from "../../types";

export default function ExpensesStats({ expenses }: { expenses: Expense[] }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="flex flex-wrap gap-6 mt-6">
      <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
        <DollarSign className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        <span className="font-semibold">
          ₦{total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </span>
        <span>Total Expenses</span>
      </div>

      <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
        <span className="font-semibold">{expenses.length}</span>
        <span>Expenses Recorded</span>
      </div>
    </div>
  );
}
