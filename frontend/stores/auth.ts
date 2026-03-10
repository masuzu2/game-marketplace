import { defineStore } from "pinia";

interface User {
  _id: string;
  username: string;
  email?: string;
  avatar: string;
  bio: string;
  rating: number;
  totalReviews: number;
  totalSales: number;
  isVerified: boolean;
  role: string;
  favorites: string[];
  createdAt: string;
}

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null as User | null,
    token: null as string | null,
    loading: false,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    isAdmin: (state) => state.user?.role === "admin",
  },

  actions: {
    async register(username: string, email: string, password: string) {
      this.loading = true;
      try {
        const config = useRuntimeConfig();
        const data = await $fetch<{ token: string; user: User }>(
          `${config.public.apiBase}/auth/register`,
          {
            method: "POST",
            body: { username, email, password },
          }
        );
        this.token = data.token;
        this.user = data.user;
        if (import.meta.client) {
          localStorage.setItem("token", data.token);
        }
        return data;
      } finally {
        this.loading = false;
      }
    },

    async login(email: string, password: string) {
      this.loading = true;
      try {
        const config = useRuntimeConfig();
        const data = await $fetch<{ token: string; user: User }>(
          `${config.public.apiBase}/auth/login`,
          {
            method: "POST",
            body: { email, password },
          }
        );
        this.token = data.token;
        this.user = data.user;
        if (import.meta.client) {
          localStorage.setItem("token", data.token);
        }
        return data;
      } finally {
        this.loading = false;
      }
    },

    async fetchUser() {
      if (!this.token) return;
      try {
        const config = useRuntimeConfig();
        const user = await $fetch<User>(`${config.public.apiBase}/users/me`, {
          headers: { Authorization: `Bearer ${this.token}` },
        });
        this.user = user;
      } catch {
        this.logout();
      }
    },

    logout() {
      this.user = null;
      this.token = null;
      if (import.meta.client) {
        localStorage.removeItem("token");
      }
      navigateTo("/");
    },

    initAuth() {
      if (import.meta.client) {
        const token = localStorage.getItem("token");
        if (token) {
          this.token = token;
          this.fetchUser();
        }
      }
    },
  },
});
