// store/saleStore.ts
import { create } from 'zustand';
import { Sale, SaleCreate, SaleUpdate } from '../types';
import * as saleService from '../services/salesService'; 

interface SaleState {
  sales: Sale[];
  loading: boolean;
  error: string | null;
  fetchSales: () => Promise<void>;
  createSale: (data: SaleCreate) => Promise<void>;
  updateSale: (id: string, data: SaleUpdate) => Promise<void>;
  deleteSale: (id: string) => Promise<void>;
}

// Utility to clean FastAPI/Zod errors into plain text
const cleanError = (err: any, fallback: string) => {
  const raw = err?.response?.data?.detail;

  if (Array.isArray(raw)) {
    return raw.map((d) => d.msg || JSON.stringify(d)).join(", ");
  }

  if (typeof raw === "string") return raw;

  if (raw && typeof raw === "object") return JSON.stringify(raw);

  return fallback;
};

export const useSaleStore = create<SaleState>((set, get) => ({
  sales: [],
  loading: false,
  error: null,

  // ✅ Fetch all sales
  fetchSales: async () => {
    set({ loading: true, error: null });
    try {
      const sales = await saleService.getSales();
      set({ sales, loading: false });
    } catch (err: any) {
      const msg = cleanError(err, "Failed to fetch sales");
      set({ error: msg, loading: false });
    }
  },

  // ✅ Create a new sale
  createSale: async (data: SaleCreate) => {
    set({ loading: true, error: null });
    try {
      const newSale = await saleService.createSale(data);
      set((state) => ({
        sales: [newSale, ...state.sales],
        loading: false,
      }));
    } catch (err: any) {
      const msg = cleanError(err, "Failed to record sale");
      set({ error: msg, loading: false });
    }
  },

  // ✅ Update sale
  updateSale: async (id: string, data: SaleUpdate) => {
    set({ loading: true, error: null });
    try {
      const updatedSale = await saleService.updateSale(id, data);
      set((state) => ({
        sales: state.sales.map((s) => (s.id === id ? updatedSale : s)),
        loading: false,
      }));
    } catch (err: any) {
      const msg = cleanError(err, "Failed to update sale");
      set({ error: msg, loading: false });
    }
  },

  // ✅ Delete sale
  deleteSale: async (id: string) => {
    set({ loading: true, error: null });
    try {
      await saleService.deleteSale(id);
      set((state) => ({
        sales: state.sales.filter((s) => s.id !== id),
        loading: false,
      }));
    } catch (err: any) {
      const msg = cleanError(err, "Failed to delete sale");
      set({ error: msg, loading: false });
    }
  },
}));
