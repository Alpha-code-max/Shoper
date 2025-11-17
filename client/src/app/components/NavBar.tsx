"use client";

import { useState, useEffect } from "react";
import {
  Moon,
  Sun,
  Menu,
  X,
  Package,
  ShoppingCart,
  Users,
  LogOut,
  LogIn,
  UserPlus,
  Sparkles,
  Wallet,
  ChevronDown,
  Info,
} from "lucide-react";
import { useAuthStore } from "../store/authStore";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [debtDropdown, setDebtDropdown] = useState(false);

  useEffect(() => setMounted(true), []);

  const navLinks = [
    { name: "Products", href: "/products", icon: <Package className="w-4 h-4" /> },
    { name: "Sales", href: "/sales", icon: <ShoppingCart className="w-4 h-4" /> },
    { name: "Expenses", href: "/expenses", icon: <Wallet className="w-4 h-4" /> },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 flex justify-between items-center">
        {/* LOGO */}
        <a
          href="/"
          className="flex items-center gap-3 group transition-all duration-300"
        >
          <div className="p-2 rounded-xl bg-gradient-to-br from-brand-600 to-violet-600 group-hover:from-brand-700 group-hover:to-violet-700 shadow-md transition-all duration-300">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-black text-zinc-900 dark:text-white tracking-tight">
            Shoper
          </span>
        </a>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-3 relative">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-300 ${
                pathname === link.href
                  ? "bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 shadow-sm"
                  : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              {link.icon}
              {link.name}
            </a>
          ))}

          {/* DEBTORS DROPDOWN */}
          <div className="relative">
            <button
              onClick={() => setDebtDropdown(!debtDropdown)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-300 ${
                pathname.startsWith("/debtors")
                  ? "bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400"
                  : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              <Users className="w-4 h-4" />
              Debtors
              <ChevronDown className="w-4 h-4 transition-transform duration-300" />
            </button>

            <AnimatePresence>
              {debtDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute mt-2 w-44 p-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-xl z-50"
                >
                  <a
                    href="/debtors/iou"
                    className="block px-3 py-2 rounded-lg text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition"
                  >
                    IOU
                  </a>
                  <a
                    href="/debtors/uome"
                    className="block px-3 py-2 rounded-lg text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition"
                  >
                    UOme
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* GUIDE LINK */}
          <div className="relative group">
            <a
              href="/guide"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-300 ${
                pathname === "/guide"
                  ? "bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 shadow-sm"
                  : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              <Info className="w-4 h-4" />
              Guide
            </a>
            <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-52 p-3 rounded-xl shadow-lg border
              bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-sm text-zinc-700 dark:text-zinc-300 
              opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity">
              Open this link to learn how to use this app.
            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-2">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all shadow-sm"
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5 text-zinc-700" />
              ) : (
                <Sun className="w-5 h-5 text-amber-400" />
              )}
            </button>
          )}

          {/* AUTH DESKTOP */}
          <div className="hidden sm:flex items-center gap-3">
            {user ? (
              <>
                <div className="px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                  <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    {user.name}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-semibold text-sm shadow-md transition"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <a
                  href="/auth/login"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-zinc-200 dark:border-zinc-700 font-semibold text-sm text-zinc-800 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                >
                  <LogIn className="w-4 h-4" /> Log in
                </a>
                <a
                  href="/auth/register"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 hover:from-brand-700 hover:to-violet-700 text-white font-bold text-sm shadow-md transition"
                >
                  <UserPlus className="w-4 h-4" /> Sign up
                </a>
              </>
            )}
          </div>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => {
              setMobileOpen(!mobileOpen);
              setDebtDropdown(false);
            }}
            className="md:hidden p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all"
          >
            {mobileOpen ? (
              <X className="w-5 h-5 text-zinc-700 dark:text-zinc-300" />
            ) : (
              <Menu className="w-5 h-5 text-zinc-700 dark:text-zinc-300" />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 px-6 py-6 space-y-4"
          >
            {user && (
              <div className="px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 w-fit text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                {user?.name ?? "User"}
              </div>
            )}
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`flex items-center gap-3 p-3 rounded-xl text-sm font-semibold transition-all ${
                  pathname === link.href
                    ? "bg-brand-50 dark:bg-brand-950/20 text-brand-600 dark:text-brand-400"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {link.icon} {link.name}
              </a>
            ))}

            {/* MOBILE DEBTORS DROPDOWN */}
            <div>
              <button
                onClick={() => setDebtDropdown(!debtDropdown)}
                className="flex items-center justify-between w-full p-3 rounded-xl text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
              >
                <span className="flex items-center gap-3">
                  <Users className="w-4 h-4" /> Debtors
                </span>
                <ChevronDown className={`w-4 h-4 transition-transform ${debtDropdown ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {debtDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="ml-6 mt-2 space-y-2"
                  >
                    <a
                      href="/debtors/iou"
                      className="block p-2 rounded-lg text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                      onClick={() => setMobileOpen(false)}
                    >
                      IOU
                    </a>
                    <a
                      href="/debtors/uome"
                      className="block p-2 rounded-lg text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                      onClick={() => setMobileOpen(false)}
                    >
                      UOme
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* GUIDE LINK MOBILE */}
            <a
              href="/guide"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 p-3 rounded-xl text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
            >
              <Info className="w-4 h-4" />
              Guide
            </a>

            {/* MOBILE AUTH */}
            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
              {user ? (
                <button
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="flex items-center gap-3 w-full p-3 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-semibold shadow transition"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              ) : (
                <>
                  <a
                    href="/auth/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 w-full p-3 rounded-xl border border-zinc-300 dark:border-zinc-700 font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                  >
                    <LogIn className="w-4 h-4" /> Log in
                  </a>
                  <a
                    href="/auth/register"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 w-full p-3 rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 hover:from-brand-700 hover:to-violet-700 dark:text-white text-white font-semibold shadow transition"
                  >
                    <UserPlus className="w-4 h-4" /> Sign up
                  </a>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
