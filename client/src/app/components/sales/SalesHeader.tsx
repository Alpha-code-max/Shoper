import { AlertCircle } from "lucide-react";

export default function SalesHeader() {
  return (
    <div className="mb-8 sm:mb-12">
      <div className="flex items-center gap-2 mb-3">
        <div className="p-2 bg-emerald-100 dark:bg-emerald-950/40 rounded-xl">
          <AlertCircle className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
        </div>
        <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
          Sales Management
        </span>
      </div>

      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4">
        Track Your{" "}
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
          Transactions & Revenue
        </span>
      </h1>

      <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl">
        Record sales, monitor balances, and keep a clean ledger.
      </p>
    </div>
  );
}
