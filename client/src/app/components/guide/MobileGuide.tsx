"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { guideItems } from "./guideItems";

export default function MobileGuide() {
  const [activeId, setActiveId] = useState(guideItems[0].id);
  const [open, setOpen] = useState(false);

  const activeItem = guideItems.find(i => i.id === activeId)!;

  return (
    <div className="md:hidden h-screen bg-gray-50 dark:bg-zinc-900 text-zinc-900 dark:text-white">

      {/* Top Bar */}
      <header className="flex justify-between items-center px-4 py-3 border-b dark:border-zinc-700">
        <h1 className="text-lg font-bold">Guide</h1>
        <button onClick={() => setOpen(true)}>
          <Menu className="w-6 h-6" />
        </button>
      </header>

      {/* Slide-in Sidebar */}
      {open && (
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          exit={{ x: -300 }}
          className="fixed left-0 top-13 w-64 h-full bg-white dark:bg-zinc-800 shadow-xl z-50 p-4"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Guide</h2>
            <button onClick={() => setOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-2 overflow-y-auto">
            {guideItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveId(item.id);
                  setOpen(false);
                }}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg
                ${activeId === item.id ? "bg-rose-600 text-white" : "hover:bg-rose-50 dark:hover:bg-rose-900"}`}
              >
                {item.icon}
                {item.title}
              </button>
            ))}
          </nav>
        </motion.aside>
      )}

      {/* Main Content */}
      <main className="p-4 overflow-y-auto h-[calc(100vh-4rem)]">
        {activeItem.content}
      </main>
    </div>
  );
}
