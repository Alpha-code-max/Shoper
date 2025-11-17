"use client";

import { ShoppingCart, DollarSign, FileMinus } from "lucide-react";

const explainerCards = [
  {
    icon: <ShoppingCart className="w-8 h-8" />,
    title: "Purchase Tracking",
    desc: "Log every purchase instantly. Know what entered your shop, when, and at what cost.",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: <DollarSign className="w-8 h-8" />,
    title: "Sales Management",
    desc: "Record sales in real-time. Inventory updates automatically, profits tracked effortlessly.",
    gradient: "from-blue-600 to-indigo-600",
  },
  {
    icon: <FileMinus className="w-8 h-8" />,
    title: "Debt Recording",
    desc: "Track outstanding balances, due dates, and repayment history accurately.",
    gradient: "from-red-500 to-rose-600",
  },
];

export default function ExplainerCards() {
  return (
    <section className="max-w-7xl mx-auto py-10 sm:py-32 px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
          Understand Your Business at a Glance
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-violet-600 dark:from-brand-400 dark:to-violet-400">
            Purchases. Sales. Debts.
          </span>
        </h2>
        <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          Your shop runs on numbers — we make them clear, easy, and always up to date.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {explainerCards.map((card, i) => (
          <div
            key={i}
            className="group p-8 rounded-3xl bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm border border-zinc-200 dark:border-zinc-700 shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
          >
            <div
              className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${card.gradient} text-white mb-5 group-hover:scale-110 transition-transform`}
            >
              {card.icon}
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">
              {card.title}
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400">{card.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
