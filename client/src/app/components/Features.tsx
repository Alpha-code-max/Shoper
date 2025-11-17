"use client";

import { Zap, Shield, Smartphone, TrendingUp } from "lucide-react";

const features = [
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: "Mobile-First Design",
    desc: "Manage your shop anywhere. Perfect experience across all devices.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Data Control",
    desc: "Own your data. Self-host anytime. Zero vendor lock-in.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Real-Time Sync",
    desc: "Instant updates across all devices. Never miss a sale.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Intelligent Insights",
    desc: "Spot trends, track best-sellers, and monitor payments effortlessly.",
    color: "from-violet-500 to-purple-500",
  },
];

export default function Features() {
  return (
    <section className="max-w-7xl mx-auto py-5 sm:py-32 px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
          Everything You Need
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-violet-600 dark:from-brand-400 dark:to-violet-400">
            Nothing You Don’t
          </span>
        </h2>
        <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          Built for real businesses. Every feature earns its place and drives efficiency.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, i) => (
          <div
            key={i}
            className="group p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm border border-zinc-200 dark:border-zinc-700 shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
          >
            <div
              className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${feature.color} text-white mb-4 group-hover:scale-110 transition-transform`}
            >
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">
              {feature.title}
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
