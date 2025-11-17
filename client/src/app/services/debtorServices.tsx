// services/debtorService.ts
import API from "../lib/api";
import { Debtor, DebtorCreate, DebtorUpdate } from "../types";

export const getDebtors = async (): Promise<Debtor[]> => {
  const { data } = await API.get("/debtors");
  return data;
};

export const getDebtorById = async (id: string): Promise<Debtor> => {
  const { data } = await API.get(`/debtors/${id}`); 
  return data;
};

export const updateDebtor = async (id: string, payload: DebtorUpdate): Promise<Debtor> => {
  const { data } = await API.put(`/debtors/${id}`, payload);            
  return data;
};

export const deleteDebtor = async (id: string): Promise<{ message: string }> => {
  const { data } = await API.delete(`/debtors/${id}`);
  return data;
};

export const createDebtor = async (payload: DebtorCreate): Promise<Debtor> => {
  const { data } = await API.post("/debtors", payload);
  return data;
};
