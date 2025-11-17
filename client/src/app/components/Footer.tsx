"use client";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 text-center space-y-4">
        <p className="text-zinc-600 dark:text-zinc-400">
          © 2024 Shoper. Built with 💜 for entrepreneurs everywhere.
        </p>
        <div className="flex justify-center gap-6 text-zinc-600 dark:text-zinc-400">
          <a href="#" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
            Support
          </a>
        </div>
      </div>
    </footer>
  );
}
