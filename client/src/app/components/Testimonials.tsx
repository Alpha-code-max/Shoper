"use client";

const testimonials = [
  {
    name: "Ada Nwosu",
    position: "Store Owner",
    feedback:
      "This platform transformed my daily workflow. Everything is at my fingertips now.",
  },
  {
    name: "Chinedu Eze",
    position: "Retail Manager",
    feedback:
      "Inventory, sales, and debts are all synchronized instantly. I can finally focus on growth.",
  },
  {
    name: "Fatima Bello",
    position: "Entrepreneur",
    feedback:
      "I love the analytics feature. Spotting trends and best sellers is effortless.",
  },
];

export default function Testimonials() {
  return (
    <section className="max-w-6xl mx-auto py-5 sm:py-32 px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl sm:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
          What Our Users Say
        </h2>
        <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          Real stories from entrepreneurs who leveled up their business operations.
        </p>
      </div>

      <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="p-6 rounded-3xl bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm border border-zinc-200 dark:border-zinc-700 shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
          >
            <p className="text-zinc-600 dark:text-zinc-300 mb-4">"{t.feedback}"</p>
            <div className="font-bold text-zinc-900 dark:text-white">{t.name}</div>
            <div className="text-sm text-zinc-500 dark:text-zinc-400">{t.position}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
