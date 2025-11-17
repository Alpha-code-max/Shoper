// services/expenses.ts
import API from "../lib/api";
import { Expense, ExpenseCreate } from "../types";

const BASE = "/expenses";

export async function getExpenses(): Promise<Expense[]> {
  const res = await API.get(BASE);
  return res.data;
}

export async function getExpense(id: string): Promise<Expense> {
  const res = await API.get(`${BASE}/${id}`);
  return res.data;
}

export async function createExpense(data: ExpenseCreate): Promise<Expense> {
  const res = await API.post(BASE, data);
  return res.data;
}

export async function updateExpense(id: string, data: ExpenseCreate): Promise<Expense> {
  const res = await API.put(`${BASE}/${id}`, data);
  return res.data;
}

export async function deleteExpense(id: string): Promise<void> {
  await API.delete(`${BASE}/${id}`);
}
