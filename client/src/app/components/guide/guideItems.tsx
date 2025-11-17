// guideItems.ts
import {
  Package,
  ShoppingCart,
  Wallet,
  Users,
  AlertCircle,
  DollarSign,
  FileText,
} from "lucide-react";

export type GuideItem = {
  id: string;
  title: string;
  icon: JSX.Element;
  content: JSX.Element;
};

export const guideItems: GuideItem[] = [
  {
    id: "products",
    title: "Products",
    icon: <Package className="w-5 h-5" />,
    content: (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Products</h2>
        <p>Manage your products…</p>
      </div>
    ),
  },
  {
    id: "sales",
    title: "Sales",
    icon: <ShoppingCart className="w-5 h-5" />,
    content: (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Sales</h2>
        <p>Track sales transactions…</p>
      </div>
    ),
  },
  {
    id: "expenses",
    title: "Expenses",
    icon: <Wallet className="w-5 h-5" />,
    content: (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Expenses</h2>
        <p>Record expenses…</p>
      </div>
    ),
  },
  {
    id: "debtors",
    title: "Debtors",
    icon: <Users className="w-5 h-5" />,
    content: (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Debtors</h2>
        <p>Manage debtors…</p>
      </div>
    ),
  },
  {
    id: "iou",
    title: "IOU",
    icon: <AlertCircle className="w-5 h-5" />,
    content: (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">IOU</h2>
        <p>Track IOUs…</p>
      </div>
    ),
  },
  {
    id: "uome",
    title: "UOme",
    icon: <DollarSign className="w-5 h-5" />,
    content: (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">UOme</h2>
        <p>Track debts owed to you…</p>
      </div>
    ),
  },
  {
    id: "receipts",
    title: "Receipt Generation",
    icon: <FileText className="w-5 h-5" />,
    content: (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Receipts</h2>
        <p>Generate receipts…</p>
      </div>
    ),
  },
];
