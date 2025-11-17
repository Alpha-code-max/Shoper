// services/authService.ts
import API from "../lib/api";

export interface RegisterData {
  name: string;
  username: string;
  email: string;
  password: string;
}

export interface RegisterInputData extends RegisterData {
  confirmPassword: string;
}

export interface LoginData {
  username: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

/* ---------------------------------------------
   ✅ Helper — Optional: fallback for token 
   (used only if interceptor hasn’t attached it)
---------------------------------------------- */
function getToken(): string | null {
  if (typeof window === "undefined") return null;

  const stored = localStorage.getItem("auth-storage");
  if (!stored) return null;

  try {
    const parsed = JSON.parse(stored);
    return parsed?.state?.token || null;
  } catch {
    return null;
  }
}

/* ---------------------------------------------
   ✅ REGISTER
---------------------------------------------- */
// ✅ FIXED - Remove localStorage manipulation
export const loginUser = async (data: LoginData): Promise<AuthResponse> => {
  console.log("📤 Sending login data:", data); // See what's being sent
  const res = await API.post("/auth/login", data);
  console.log("📥 Response:", res.data); // See what comes back
  return res.data;
};

export const registerUser = async (data: RegisterData): Promise<AuthResponse> => {
  const res = await API.post("/auth/register", data);
  return res.data; // Just return the data
};

/* ---------------------------------------------
   ✅ LOGOUT
---------------------------------------------- */
export const getCurrentUser = async (): Promise<AuthResponse["user"]> => {
  const res = await API.get("/auth/me");
  return res.data;
};

export const logoutUser = async (): Promise<{ message: string }> => {
  const res = await API.post("/auth/logout", {});
  return res.data;
};
