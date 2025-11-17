export default function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mb-4" />
      <p className="text-zinc-600 dark:text-zinc-400 font-medium">Loading sales...</p>
    </div>
  );
}
