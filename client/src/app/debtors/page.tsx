"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Users,
  AlertCircle,
  Mail,
  Phone,
  Calendar,
  DollarSign,
  Trash2,
  PencilLine,
  Save,
  X,
} from "lucide-react";
import Navbar from "../components/NavBar";
import { useDebtorStore } from "../store/debtorStore";
import { Debtor, DebtorCreate, DebtorUpdate } from "../types";

// =================== DEBTOR CARD ===================
const DebtorCard = ({
  debtor,
  onDelete,
  onUpdate,
}: {
  debtor: Debtor;
  onDelete: (id: string) => void;
  onUpdate: (id: string, data: DebtorUpdate) => void;
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedAmount, setEditedAmount] = useState(debtor.amount_owed);

  const handleSave = () => {
    if (isNaN(editedAmount) || editedAmount < 0) {
      alert("Please enter a valid amount");
      return;
    }
    onUpdate(debtor.id, { amount_owed: editedAmount });
    setIsEditing(false);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="group relative bg-white dark:bg-zinc-800 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-700 hover:border-rose-500 dark:hover:border-rose-500 hover:shadow-[0_8px_30px_rgba(225,29,72,0.15)] transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-2.5 bg-rose-50 dark:bg-rose-950/30 rounded-xl group-hover:bg-rose-100 dark:group-hover:bg-rose-900/40 transition-colors">
          <Users className="w-5 h-5 text-rose-600 dark:text-rose-400" />
        </div>
        <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" /> Owed
        </span>
      </div>

      <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-3 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
        {debtor.name}
      </h3>

      <div className="space-y-2 mb-4">
        {debtor.email && (
          <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            <Mail className="w-4 h-4 text-zinc-400" />
            <span className="truncate">{debtor.email}</span>
          </div>
        )}
        {debtor.phone && (
          <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            <Phone className="w-4 h-4 text-zinc-400" />
            <span>{debtor.phone}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-500">
          <Calendar className="w-3.5 h-3.5" />
          <span>Added {new Date(debtor.created_at).toLocaleDateString()}</span>
        </div>
      </div>

      <div className="pt-4 border-t border-zinc-100 dark:border-zinc-700">
        <div className="flex items-baseline gap-1 mb-2">
          <span className="text-xs text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">
            Amount Owed
          </span>
        </div>

        {isEditing ? (
          <div className="flex items-center justify-between gap-2">
            <input
              type="number"
              value={editedAmount}
              onChange={(e) => setEditedAmount(parseFloat(e.target.value))}
              className="w-full px-3 py-1.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-600 rounded-lg text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
            <button
              onClick={handleSave}
              className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg"
            >
              <Save className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="p-2 bg-zinc-200 dark:bg-zinc-700 hover:bg-zinc-600 dark:hover:bg-zinc-600 text-zinc-700 dark:text-white rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-rose-600 dark:text-rose-400">
              ₦
              {debtor.amount_owed.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg"
              >
                <PencilLine className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(debtor.id)}
                className="p-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

// =================== PAGE COMPONENT ===================
export default function DebtorsPage() {
  const {
    debtors,
    loading,
    error,
    fetchDebtors,
    createDebtor,
    updateDebtor,
    deleteDebtor,
  } = useDebtorStore();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [amount_owed, setAmountOwed] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchDebtors();
  }, [fetchDebtors]);

  const validateForm = () => {
    if (!name.trim()) return "Name is required";
    const amount = parseFloat(amount_owed);
    if (!amount_owed || isNaN(amount) || amount <= 0)
      return "Valid amount owed is required";
    if (email && !/^\S+@\S+\.\S+$/.test(email))
      return "Please enter a valid email";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errorMsg = validateForm();
    if (errorMsg) return alert(errorMsg);

    setSubmitting(true);
    try {
      const newDebtor: DebtorCreate = {
        name: name.trim(),
        email: email.trim() || null,
        phone: phone.trim() || null,
        amount_owed: parseFloat(amount_owed),
      };
      await createDebtor(newDebtor);
      setName("");
      setEmail("");
      setPhone("");
      setAmountOwed("");
    } finally {
      setSubmitting(false);
    }
  };

  const totalOwed = debtors.reduce((sum, d) => sum + d.amount_owed, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-orange-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-rose-950/20">
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 bg-rose-100 dark:bg-rose-950/40 rounded-xl">
              <AlertCircle className="w-6 h-6 text-rose-600 dark:text-rose-400" />
            </div>
            <span className="text-sm font-semibold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
              Debt Management
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-white mb-4">
            Stay on Top of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-orange-600 dark:from-rose-400 dark:to-orange-400">
              Outstanding Debts
            </span>
          </h1>

          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Track who owes you, monitor outstanding balances, and keep your
            finances organized effortlessly.
          </p>

          <div className="flex flex-wrap gap-6 mt-6">
            <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
              <Users className="w-5 h-5 text-rose-600 dark:text-rose-400" />
              <span className="font-semibold">{debtors.length}</span>
              <span>Debtors</span>
            </div>

            <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
              <DollarSign className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              <span className="font-semibold">
                ₦
                {totalOwed.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                })}
              </span>
              <span>Total Owed</span>
            </div>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="sticky top-6 backdrop-blur-sm bg-white/80 dark:bg-zinc-800/80 rounded-2xl border border-zinc-200 dark:border-zinc-700 shadow-xl overflow-hidden"
            >
              <div className="bg-gradient-to-br from-rose-600 to-orange-600 p-6">
                <h2 className="text-2xl font-bold text-white mb-1">
                  Add New Debtor
                </h2>
                <p className="text-rose-50 text-sm">
                  Record outstanding debts easily
                </p>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-zinc-900 dark:text-white">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-rose-500"
                    disabled={submitting}
                  />
                </div>

                {/* Amount */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-zinc-900 dark:text-white">
                    Amount Owed (₦) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={amount_owed}
                    onChange={(e) => setAmountOwed(e.target.value)}
                    placeholder="5000.00"
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-rose-500"
                    disabled={submitting}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-zinc-900 dark:text-white">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-rose-500"
                    disabled={submitting}
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-zinc-900 dark:text-white">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 801 234 5678"
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-rose-500"
                    disabled={submitting}
                  />
                </div>

                {/* Submit */}
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={submitting}
                  className="w-full px-6 py-3.5 bg-gradient-to-r from-rose-600 to-orange-600 hover:from-rose-700 hover:to-orange-700 text-white font-bold rounded-xl transition-all duration-300 shadow-lg shadow-rose-500/30 disabled:opacity-50"
                >
                  {submitting ? "Adding..." : "Add Debtor"}
                </motion.button>
              </form>
            </motion.div>
          </div>

          {/* Debtors List */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-12 h-12 border-4 border-rose-600 border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-zinc-600 dark:text-zinc-400">Loading...</p>
              </div>
            ) : error ? (
              <div className="text-center py-20 bg-white dark:bg-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-700">
                <p className="text-zinc-600 dark:text-zinc-400">{error}</p>
                <button
                  onClick={fetchDebtors}
                  className="mt-4 px-6 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg"
                >
                  Retry
                </button>
              </div>
            ) : debtors.length === 0 ? (
              <div className="text-center py-20 bg-white dark:bg-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-700">
                <Users className="w-10 h-10 text-rose-600 dark:text-rose-400 mx-auto mb-4" />
                <p className="text-zinc-600 dark:text-zinc-400">
                  No debtors yet. Add one using the form.
                </p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {debtors.map((debtor) => (
                  <DebtorCard
                    key={debtor.id}
                    debtor={debtor}
                    onDelete={deleteDebtor}
                    onUpdate={updateDebtor}
                  />
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
