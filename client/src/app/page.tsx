"use client";

import Hero from "./components/Hero";
import Features from "./components/Features";
import ExplainerCards from "./components/ExplainerCards";
import Benefits from "./components/Benefits";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function Home() {
  const placeholder = "https://via.placeholder.com/400x250?text=Placeholder";

  return (
    <div className="relative min-h-screen overflow-hidden 
      bg-gradient-to-br from-white to-emerald-200/20 dark:from-emerald-200/10 dark:to-black 
      transition-colors">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

        {/* HERO */}
        <div className="py-6">
          <Hero />
        </div>

        {/* FEATURES */}
        <div className="py-6">
          <Features />
        </div>

        {/* EXPLAINER CARDS */}
        <div className="py-6">
          <ExplainerCards />
        </div>

        {/* BENEFITS */}
        <div className="py-6">
          <Benefits />
        </div>

        {/* TESTIMONIALS */}
        <div className="py-3">
          <Testimonials />
        </div>

        {/* PRICING */}
        <div className="py-3">
          <Pricing />
        </div>

        {/* FAQ */}
        <div className="py-6">
          <FAQ />
        </div>

        {/* FINAL CTA WITH PLACEHOLDER */}
        <div className="flex flex-col lg:flex-row items-center gap-6 py-12">
          <FinalCTA />
          <img 
            src={placeholder} 
            alt="CTA placeholder" 
            className="w-full lg:w-1/2 rounded-xl shadow-md object-cover"
          />
        </div>
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
