import api from "../lib/api";
import { Product, ProductCreate, ProductUpdate } from "../types";

export const productService = {
  // ✅ Use trailing slash consistently — FastAPI likes `/products/`
  getAll: () => api.get<Product[]>("/products/").then((res) => res.data),

  getById: (id: string) =>
    api.get<Product>(`/products/${id}/`).then((res) => res.data),

  create: (data: ProductCreate) =>
    api.post<Product>("/products/", data).then((res) => res.data),

  update: (id: string, data: ProductUpdate) =>
    api.patch<Product>(`/products/${id}/`, data).then((res) => res.data),

  delete: (id: string) =>
    api.delete(`/products/${id}/`).then((res) => res.data),
};
