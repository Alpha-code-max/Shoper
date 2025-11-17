import { ShoppingCart } from "lucide-react";

export default function EmptyState({ onLoad }: any) {
  return (
    <div className="text-center py-20 bg-white rounded-2xl border">
      <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-950/30 rounded-full flex items-center justify-center mx-auto mb-4">
        <ShoppingCart className="w-10 h-10 text-emerald-600" />
      </div>
      <h3 className="text-2xl font-bold mb-2">No sales yet!</h3>
      <button onClick={onLoad} className="px-6 py-2.5 bg-emerald-600 text-white font-semibold rounded-lg">
        Load Demo Data
      </button>
    </div>
  );
}
