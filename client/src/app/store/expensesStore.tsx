"use client";

import { create } from "zustand";
import { Expense, ExpenseCreate } from "../types";
import {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from "../services/expensesService";

interface ExpensesStore {
  expenses: Expense[];
  loading: boolean;
  error: string | null;

  fetchExpenses: () => Promise<void>;
  addExpense: (data: ExpenseCreate) => Promise<void>;
  editExpense: (id: string, data: ExpenseCreate) => Promise<void>;
  removeExpense: (id: string) => Promise<void>;
}

export const useExpensesStore = create<ExpensesStore>((set, get) => ({
  expenses: [],
  loading: false,
  error: null,

  fetchExpenses: async () => {
    set({ loading: true });
    try {
      const data = await getExpenses();
      set({ expenses: data, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  addExpense: async (data) => {
    set({ loading: true });
    try {
      const newExpense = await createExpense(data);
      set({
        expenses: [newExpense, ...get().expenses],
        loading: false,
      });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  editExpense: async (id, data) => {
    set({ loading: true });
    try {
      const updated = await updateExpense(id, data);

      set({
        expenses: get().expenses.map((e) => (e.id === id ? updated : e)),
        loading: false,
      });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  removeExpense: async (id) => {
    set({ loading: true });
    try {
      await deleteExpense(id);
      set({
        expenses: get().expenses.filter((e) => e.id !== id),
        loading: false,
      });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
}));
