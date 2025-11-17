import { ShoppingCart, DollarSign } from "lucide-react";

export default function SalesStats({ salesCount, totalRevenue }: any) {
  return (
    <div className="flex flex-wrap gap-6 mt-6">
      <div className="flex items-center gap-2">
        <ShoppingCart className="w-5 h-5 text-emerald-600" />
        <span className="font-semibold">{salesCount}</span>
        <span>Sales</span>
      </div>

      <div className="flex items-center gap-2">
        <DollarSign className="w-5 h-5 text-teal-600" />
        <span className="font-semibold">
          ₦{totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </span>
        <span>Total Revenue</span>
      </div>
    </div>
  );
}
