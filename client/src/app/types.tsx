// ================== USER ==================
export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  created_at: string;
}

export interface UserCreate {
  name: string;
  username: string;
  email: string;
  password: string;
}

export interface UserUpdate {
  name?: string;
  username?: string;
  email?: string;
  password?: string;
}

// ================== PRODUCT ==================
export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  quantity: number;
  category?: string | null;
  created_at: string;
}

export interface ProductCreate {
  name: string;
  description?: string | null;
  price: number;
  quantity: number;
  category?: string | null;
}

export interface ProductUpdate {
  name?: string;
  description?: string | null;
  price?: number;
  quantity?: number;
  category?: string | null;
}

// ================== DEBTOR ==================
export interface Debtor {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  amount_owed: number;
  created_at: string;
}

export interface DebtorCreate {
  name: string;
  email?: string | null;
  phone?: string | null;
  amount_owed: number;
}

export interface DebtorUpdate {
  name?: string;
  email?: string | null;
  phone?: string | null;
  amount_owed?: number;
}

// ================== SALE ==================
export interface Sale {
  id: string;
  product_id: string;
  product_name: string;
  quantity: number;
  total_price: number;
  amount_paid: number;
  unpaid_amount: number;
  status: "fully_paid" | "partially_paid" | "not_paid";
  buyer_name: string;
  buyer_email: string | null;
  buyer_phone: string | null;
  created_at: string;
}

export interface SaleCreate {
  product_id: string;
  quantity: number;
  total_price: number;
  amount_paid: number;
  buyer_name: string;
  buyer_email?: string | null;
  buyer_phone?: string | null;
}

export interface SaleUpdate {
  product_id?: string;
  quantity?: number;
  total_price?: number;
  amount_paid?: number;
  buyer_name?: string;
  buyer_email?: string | null;
  buyer_phone?: string | null;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  description: string | null;
  created_at: string;
}

export interface ExpenseCreate {
  title: string;
  amount: number;
  category: string;
  description?: string | null;
}
export interface ExpenseUpdate {
  title?: string;
  amount?: number;
  category?: string;
  description?: string | null;
}
