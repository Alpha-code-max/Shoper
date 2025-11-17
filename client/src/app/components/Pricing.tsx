"use client";

import { Check } from "lucide-react";

const pricingPlans = [
  {
    title: "Free",
    price: "₦0",
    features: [
      "Record purchases",
      "Record sales",
      "Basic debt tracking",
      "Local device storage",
    ],
    highlight: false,
  },
  {
    title: "Pro",
    price: "₦3,000 / month",
    features: [
      "Everything in Free",
      "Cloud backup",
      "Unlimited customers",
      "Advanced analytics",
      "Export records",
    ],
    highlight: true,
  },
  {
    title: "Premium",
    price: "₦7,500 / month",
    features: [
      "Everything in Pro",
      "Multi-device sync",
      "Staff accounts",
      "Priority support",
      "Advanced automations",
    ],
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section className="max-w-7xl mx-auto py-16 sm:py-24 px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-zinc-900 dark:text-white mb-4">
          Simple Pricing for Every Shop
        </h2>
        <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          Pick the plan that suits your business and scale effortlessly.
        </p>
      </div>

      <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
        {pricingPlans.map((plan, i) => (
          <div
            key={i}
            className={`p-8 rounded-3xl border shadow-md transition-all duration-300 transform bg-white dark:bg-gray-900
              ${
                plan.highlight
                  ? "border-emerald-600 dark:border-emerald-400 shadow-xl hover:scale-105 hover:shadow-[0_0_30px_0_rgba(52,211,153,0.5)] bg-gradient-to-tl from-emerald-50 to-white dark:from-emerald-900 dark:to-black"
                  : "border-gray-200 dark:border-gray-700 hover:scale-105 hover:shadow-lg"
              }`}
          >
            <h3
              className={`text-2xl font-bold mb-4 transition-colors duration-300 ${
                plan.highlight
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-zinc-900 dark:text-white"
              }`}
            >
              {plan.title}
            </h3>
            <p className="text-4xl sm:text-5xl font-extrabold mt-4 mb-6 text-emerald-600 dark:text-emerald-400">
              {plan.price}
            </p>
            <ul className="space-y-3 mb-6">
              {plan.features.map((f, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300"
                >
                  <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  <span className="text-base sm:text-lg">{f}</span>
                </li>
              ))}
            </ul>
            <button
              className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300
                ${
                  plan.highlight
                    ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg"
                    : "bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
                }`}
            >
              Choose {plan.title}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
