"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { guideItems } from "./guideItems";

export default function DesktopGuide() {
  const [activeId, setActiveId] = useState(guideItems[0].id);
  const activeItem = guideItems.find(i => i.id === activeId)!;

  return (
    <div className="hidden md:flex h-screen bg-gray-50 dark:bg-zinc-900 text-zinc-900 dark:text-white">

      {/* Sidebar */}
      <aside className="fixed top-22 left-0 w-64 h-[calc(100vh-5rem)] overflow-y-auto 
        bg-white dark:bg-zinc-800 border-r border-zinc-200 dark:border-zinc-700 p-4 z-40">
        <h1 className="text-xl font-bold mb-6">Guide</h1>

        <nav className="flex flex-col gap-2">
          {guideItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveId(item.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg 
              ${activeId === item.id ? "bg-rose-600 text-white" : "hover:bg-rose-50 dark:hover:bg-rose-900"}`}
            >
              {item.icon}
              {item.title}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="ml-64 mt-20 p-8 flex-1 overflow-y-auto h-[calc(100vh-5rem)]">
        <motion.div
          key={activeItem.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
        >
          {activeItem.content}
        </motion.div>
      </main>
    </div>
  );
}
