// store/debtorStore.ts
import { create } from "zustand";
import { Debtor, DebtorCreate, DebtorUpdate } from "../types";
import * as debtorService from "../services/debtorServices"; // ✅ Import all functions from the service

interface DebtorState {
  debtors: Debtor[];
  loading: boolean;
  error: string | null;

  fetchDebtors: () => Promise<void>;
  createDebtor: (data: DebtorCreate) => Promise<void>;
  updateDebtor: (id: string, data: DebtorUpdate) => Promise<void>;
  deleteDebtor: (id: string) => Promise<void>;
}

export const useDebtorStore = create<DebtorState>((set, get) => ({
  debtors: [],
  loading: false,
  error: null,

  // ✅ Fetch all debtors
  fetchDebtors: async () => {
    set({ loading: true, error: null });
    try {
      const debtors = await debtorService.getDebtors();
      set({ debtors, loading: false });
    } catch (err: any) {
      const msg = err.response?.data?.detail || "Failed to fetch debtors";
      set({ error: msg, loading: false });
    }
  },

  // ✅ Create a new debtor
  createDebtor: async (data: DebtorCreate) => {
    set({ loading: true, error: null });
    try {
      const newDebtor = await debtorService.createDebtor(data);
      set((state) => ({
        debtors: [newDebtor, ...state.debtors],
        loading: false,
      }));
    } catch (err: any) {
      const msg = err.response?.data?.detail || "Failed to add debtor";
      set({ error: msg, loading: false });
    }
  },

  // ✅ Update debtor
  updateDebtor: async (id: string, data: DebtorUpdate) => {
    set({ loading: true, error: null });
    try {
      const updated = await debtorService.updateDebtor(id, data);
      set((state) => ({
        debtors: state.debtors.map((d) => (d.id === id ? updated : d)),
        loading: false,
      }));
    } catch (err: any) {
      const msg = err.response?.data?.detail || "Failed to update debtor";
      set({ error: msg, loading: false });
    }
  },

  // ✅ Delete debtor
  deleteDebtor: async (id: string) => {
    set({ loading: true, error: null });
    try {
      await debtorService.deleteDebtor(id);
      set((state) => ({
        debtors: state.debtors.filter((d) => d.id !== id),
        loading: false,
      }));
    } catch (err: any) {
      const msg = err.response?.data?.detail || "Failed to delete debtor";
      set({ error: msg, loading: false });
    }
  },
}));
