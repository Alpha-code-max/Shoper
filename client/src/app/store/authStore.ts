import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import * as authService from "../services/authServices";
import { AuthResponse, LoginData, RegisterData } from "../services/authServices";

interface AuthState {
  user: AuthResponse["user"] | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  register: (data: RegisterData) => Promise<void>;
  login: (data: LoginData) => Promise<void>;
  fetchCurrentUser: () => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      loading: false,
      error: null,

      // ✅ REGISTER
      register: async (data: RegisterData) => {
        set({ loading: true, error: null });
        try {
          const res = await authService.registerUser(data);
          console.log("✅ Register response:", res); // Debug log
          set({
            user: res.user,
            token: res.access_token,
            loading: false,
            error: null,
          });
          console.log("✅ Token saved:", res.access_token); // Debug log
        } catch (err: any) {
          let msg = "Registration failed";
          const detail = err.response?.data?.detail;
          if (Array.isArray(detail)) msg = detail.map((e: any) => e.msg).join(", ");
          else if (typeof detail === "string") msg = detail;
          set({ error: msg, loading: false });
          throw err;
        }
      },

      // ✅ LOGIN
      login: async (data: LoginData) => {
        console.log("🟡 1. Login started");
        set({ loading: true, error: null });

        try {
          console.log("🟡 2. Calling API...");
          const res = await authService.loginUser(data);
          console.log("🟢 3. Login response:", res);

          set({
            user: res.user,
            token: res.access_token,
            loading: false,
            error: null,
          });
          
          console.log("🟢 4. Token saved to state:", res.access_token);
          
          // ✅ Verify it's in localStorage after a brief delay
          setTimeout(() => {
            const stored = localStorage.getItem("auth-storage");
            console.log("🟢 5. localStorage check:", stored);
          }, 100);
          
        } catch (err: any) {
          console.log("🔴 3. Login error:", err);
          set({ error: "Login failed", loading: false });
          throw err;
        }
      },

      // ✅ FETCH CURRENT USER
      fetchCurrentUser: async () => {
        const { token } = get();
        if (!token) return;

        set({ loading: true, error: null });
        try {
          const user = await authService.getCurrentUser();
          set({ user, loading: false });
        } catch (err: any) {
          let msg = "Failed to fetch user";
          const detail = err.response?.data?.detail;
          if (Array.isArray(detail)) msg = detail.map((e: any) => e.msg).join(", ");
          else if (typeof detail === "string") msg = detail;
          set({ error: msg, loading: false });
        }
      },

      // ✅ LOGOUT
      logout: () => {
        set({ user: null, token: null, loading: false, error: null });
        window.location.href = "/auth/login";
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);