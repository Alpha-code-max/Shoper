"use client";

import { Zap } from "lucide-react";

export function HeroSection() {
  return (
    <div className="mb-8 sm:mb-12">
      <div className="flex items-center gap-2 mb-3">
        <div className="p-2 bg-brand-100 dark:bg-brand-950/40 rounded-xl">
          <Zap className="w-6 h-6 text-brand-600 dark:text-brand-400" />
        </div>
        <span className="text-sm font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
          Inventory Management
        </span>
      </div>

      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-zinc-900 dark:text-white mb-4 tracking-tight">
        Power Up Your
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-violet-600 dark:from-brand-400 dark:to-violet-400">
          Product Catalog
        </span>
      </h1>

      <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
        Transform how you manage inventory. Add products instantly, track
        stock in real-time, and watch your business thrive.
      </p>
    </div>
  );
}
