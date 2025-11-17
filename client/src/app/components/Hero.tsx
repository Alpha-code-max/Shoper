"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import backgroundImage from "@/public/images/backgroundImage.jpg";

export default function Hero() {
  const bgImage = "/images/backgroundImage.jpg";

  return (
    <section
      className="relative overflow-hidden mt-20"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderRadius: "2rem",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 dark:bg-black/50"></div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24 text-center">
        {/* Trusted badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-zinc-800/60 backdrop-blur-sm rounded-full border border-zinc-200 dark:border-zinc-700 shadow-sm mb-6 mx-auto">
          <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            Trusted by 10,000+ shop owners
          </span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
          Take <span className="italic">Full Control</span> of Your Shop
          <span className="block mt-2 text-2xl sm:text-3xl font-medium">
            Faster. <span className="italic">Smarter.</span> Simpler.
          </span>
        </h1>

        {/* Description */}
        <p className="max-w-3xl mx-auto text-lg sm:text-xl text-white/90 mb-8">
          Transform your daily operations into a <span className="italic">smooth, efficient workflow</span>. Track 
          <span className="italic"> purchases</span>, <span className="italic">sales</span>, and <span className="italic">debts </span> 
          effortlessly. Let our platform handle the details so you can focus on growth.
        </p>

        {/* Call-to-action buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="group px-8 py-4 text-lg font-bold text-white rounded-2xl bg-emerald-600 hover:bg-emerald-700 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]">
            <span className="flex items-center justify-center gap-2">
              Start Free Forever
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          <button className="px-8 py-4 text-lg font-bold text-white rounded-2xl border-2 border-white/70 bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-300">
            Watch 60s Demo
          </button>
        </div>
      </div>
    </section>
  );
}
