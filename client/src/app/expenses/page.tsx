"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/NavBar";
import { useExpensesStore } from "../store/expensesStore";
import ExpenseCard from "../components/expenses/ExpenseCard";
import ExpenseForm from "../components/expenses/ExpenseForm";
import ExpensesStats from "../components/expenses/ExpensesStats";
import { Expense, ExpenseCreate, ExpenseUpdate } from "../types";
import { DollarSign } from "lucide-react";

export default function ExpensesPage() {
  const { expenses, loading, error, fetchExpenses, addExpense, editExpense, removeExpense } =
    useExpensesStore();

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleAddExpense = async (data: ExpenseCreate) => {
    setSubmitting(true);
    await addExpense(data);
    setSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 
      dark:from-zinc-950 dark:via-zinc-900 dark:to-blue-950/20">
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-white mb-4">
            Track Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">
              Expenses
            </span>
          </h1>

          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Keep a detailed record of all expenses, monitor total spendings, and stay organized.
          </p>

          <ExpensesStats expenses={expenses} />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Form */}
          <div className="lg:col-span-1">
            <ExpenseForm onSubmit={handleAddExpense} submitting={submitting} />
          </div>

          {/* List */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-zinc-600 dark:text-zinc-400">Loading...</p>
              </div>
            ) : error ? (
              <div className="text-center py-20 bg-white dark:bg-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-700">
                <p className="text-zinc-600 dark:text-zinc-400">{error}</p>
                <button
                  onClick={fetchExpenses}
                  className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                >
                  Retry
                </button>
              </div>
            ) : expenses.length === 0 ? (
              <div className="text-center py-20 bg-white dark:bg-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-700">
                <DollarSign className="w-10 h-10 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
                <p className="text-zinc-600 dark:text-zinc-400">
                  No expenses yet. Add one using the form.
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {expenses.map((expense: Expense) => (
                  <ExpenseCard
                    key={expense.id}
                    expense={expense}
                    onDelete={removeExpense}
                    onUpdate={editExpense}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
