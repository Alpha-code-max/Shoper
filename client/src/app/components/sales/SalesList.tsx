import { motion } from "framer-motion";
import SaleCard from "../sales/SaleCard";

export default function SalesList({ sales, deleteSale }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="grid sm:grid-cols-1 xl:grid-cols-2 gap-6"
    >
      {sales.map((s: any) => (
        <SaleCard key={s.id} sale={s} onDelete={deleteSale} />
      ))}
    </motion.div>
  );
}
