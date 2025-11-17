// services/salesService.ts
import API from "../lib/api";
import { Sale, SaleCreate, SaleUpdate } from "../types";

export const getSales = async (): Promise<Sale[]> => {
  const { data } = await API.get("/sales");
  return data;
};

export const getSaleById = async (id: string): Promise<Sale> => {
  const { data } = await API.get(`/sales/${id}`);
  return data;
};

export const createSale = async (payload: SaleCreate): Promise<Sale> => {
  const { data } = await API.post("/sales", payload);
  return data;
};

export const updateSale = async (id: string, payload: SaleUpdate): Promise<Sale> => {
  const { data } = await API.put(`/sales/${id}`, payload);
  return data;
};

export const deleteSale = async (id: string): Promise<{ message: string }> => {
  const { data } = await API.delete(`/sales/${id}`);
  return data;
};
