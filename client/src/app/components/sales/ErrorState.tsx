export default function ErrorState({ error, retry }: any) {
  return (
    <div className="text-center py-20 bg-white rounded-2xl border">
      <div className="w-16 h-16 bg-emerald-100 rounded-full mx-auto mb-4 flex items-center justify-center">
        ⚠️
      </div>
      <h3 className="text-xl font-bold mb-2">Oops! Something went wrong</h3>
      <p className="mb-6">{error}</p>
      <button onClick={retry} className="px-6 py-2.5 bg-emerald-600 text-white rounded-lg">
        Try Again
      </button>
    </div>
  );
}
