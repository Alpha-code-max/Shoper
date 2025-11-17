export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="text-center py-20 bg-white dark:bg-zinc-800 rounded-2xl border">
      <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
        ⚠️
      </div>
      <h3 className="text-xl font-bold mb-2">Oops! Something went wrong</h3>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">{message}</p>
      <button
        onClick={onRetry}
        className="px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-lg"
      >
        Try Again
      </button>
    </div>
  );
}
