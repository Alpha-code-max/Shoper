import { Search } from "lucide-react";

export default function SearchBar({ search, setSearch, fetchSales }: any) {
  return (
    <div className="mb-6">
      <div className="relative">
        <Search className="absolute left-3 top-3 text-zinc-400 w-5 h-5" />
        <input
          type="search"
          placeholder="Search sales..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 pr-4 py-3 w-full md:w-1/2 border rounded-lg bg-zinc-50 dark:bg-zinc-900"
        />
        <button
          onClick={fetchSales}
          className="absolute right-0 top-0 px-4 py-2 bg-emerald-600 text-white rounded-lg"
        >
          Refresh
        </button>
      </div>
    </div>
  );
}
