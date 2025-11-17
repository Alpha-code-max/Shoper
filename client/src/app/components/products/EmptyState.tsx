import { Search } from "lucide-react";

export function EmptyState() {
  return (
    <div className="text-center py-20 bg-white dark:bg-zinc-800 rounded-2xl border">
      <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Search className="w-8 h-8 text-zinc-400" />
      </div>
      <h3 className="text-xl font-bold mb-2">No matches found</h3>
      <p className="text-zinc-600 dark:text-zinc-400">Try adjusting your search terms</p>
    </div>
  );
}
