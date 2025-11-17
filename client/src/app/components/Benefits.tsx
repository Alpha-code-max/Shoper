"use client";

import { Check } from "lucide-react";

const benefits = [
  "Track inventory in real-time",
  "Record sales instantly",
  "Monitor outstanding debts",
  "Generate intelligent reports",
  "Works offline-first",
  "Export data anytime",
];

export default function Benefits() {
  return (
    <section className="max-w-5xl mx-auto py-5 sm:py-32 px-6">
      <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-brand-600 to-violet-600 text-zinc-800/90 dark:text-white/80 shadow-2xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Stop Juggling Spreadsheets
          </h2>
          <p className="text-lg sm:text-xl text-zinc-800/90 dark:text-white/80">
            One powerful dashboard to rule them all
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {benefits.map((benefit, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-4 rounded-xl bg-white/10 backdrop-blur-sm"
            >
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                <Check className="w-4 h-4 text-zinc-800/90 dark:text-white" />
              </div>
              <span className="font-semibold">{benefit}</span>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="px-8 py-4 text-lg font-bold rounded-2xl bg-white text-brand-600 dark:bg-black text-zinc-800/90 dark:text-white/80 shadow-xl hover:scale-[1.02] transition-all duration-300 transform">
            Start Your Free Trial
          </button>
          <p className="mt-4 text-sm text-zinc-800/90 dark:text-white/80">
            No credit card required • Setup in 60 seconds • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
