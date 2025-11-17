"use client";

import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="max-w-5xl mx-auto py-5 sm:py-32 px-6 text-center rounded-3xl
      bg-gradient-to-br from-brand-600 to-cyan-600 
      dark:from-brand-500 dark:to-cyan-500 
      transition-colors duration-500 text-white">
      
      <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-zinc-800/90 dark:text-white/80">
        Take Full Control of Your Shop
        <span className="block italic text-zinc-800/90 dark:text-white/80 mt-2 text-2xl sm:text-3xl">
          Faster. Smarter. Simpler.
        </span>
      </h2>

      <p className="text-lg sm:text-xl text-zinc-800/90 dark:text-white/70 max-w-3xl mx-auto mb-12 leading-relaxed text-left">
        Transform your daily operations into a <em>smooth, efficient workflow</em>. Track purchases, sales, and debts without the headache. Focus on growth while our platform handles the rest.
      </p>

      <button className="group px-10 py-4 text-lg font-bold rounded-2xl 
        bg-white text-brand-600 dark:text-brand-600 dark:bg-white/90 
        hover:bg-white/90 dark:hover:bg-white transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-[1.02]">
        <span className="flex items-center justify-center gap-2 text-zinc-800/90">
          Start Free Now
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </span>
      </button>

      <p className="mt-4 text-sm text-zinc-800/90 dark:text-white/60">
        No credit card required • Setup in 60 seconds • Cancel anytime
      </p>
    </section>
  );
}
