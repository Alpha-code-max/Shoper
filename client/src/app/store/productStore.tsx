import { create } from 'zustand';
import { Product, ProductCreate, ProductUpdate } from '../types';
import { productService } from '../services/productServices';

// 🧩 Utility: safely extract readable error messages from FastAPI or Axios
function extractErrorMessage(err: any, fallback: string): string {
  const detail = err?.response?.data?.detail;

  if (Array.isArray(detail)) {
    // FastAPI validation errors
    return detail.map((d: any) => d.msg).join(', ');
  } else if (typeof detail === 'string') {
    return detail;
  } else if (detail?.msg) {
    return detail.msg;
  } else if (err.message) {
    return err.message;
  }
  return fallback;
}

interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
  // CRUD
  fetchProducts: () => Promise<void>;
  createProduct: (data: ProductCreate) => Promise<void>;
  updateProduct: (id: string, data: ProductUpdate) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  loading: false,
  error: null,

  // 📦 Fetch All
  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const products = await productService.getAll();
      set({ products, loading: false });
    } catch (err: any) {
      const msg = extractErrorMessage(err, 'Failed to fetch products');
      set({ error: msg, loading: false });
    }
  },

  // ➕ Create
  createProduct: async (data: ProductCreate) => {
    set({ loading: true, error: null });
    try {
      const newProduct = await productService.create(data);
      set((state) => ({
        products: [newProduct, ...state.products],
        loading: false,
      }));
    } catch (err: any) {
      const msg = extractErrorMessage(err, 'Failed to create product');
      set({ error: msg, loading: false });
    }
  },

  // ✏️ Update
  updateProduct: async (id: string, data: ProductUpdate) => {
    set({ loading: true, error: null });
    try {
      const updated = await productService.update(id, data);
      set((state) => ({
        products: state.products.map((p) => (p.id === id ? updated : p)),
        loading: false,
      }));
    } catch (err: any) {
      const msg = extractErrorMessage(err, 'Failed to update product');
      set({ error: msg, loading: false });
    }
  },

  // ❌ Delete
  deleteProduct: async (id: string) => {
    set({ loading: true, error: null });
    try {
      await productService.delete(id);
      set((state) => ({
        products: state.products.filter((p) => p.id !== id),
        loading: false,
      }));
    } catch (err: any) {
      const msg = extractErrorMessage(err, 'Failed to delete product');
      set({ error: msg, loading: false });
    }
  },
}));
