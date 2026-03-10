import { defineStore } from "pinia";

interface Notification {
  id: string;
  type: "success" | "error" | "info" | "warning";
  message: string;
  timeout?: number;
}

export const useUiStore = defineStore("ui", {
  state: () => ({
    notifications: [] as Notification[],
    mobileMenuOpen: false,
    searchOpen: false,
  }),

  actions: {
    notify(type: Notification["type"], message: string, timeout = 4000) {
      const id = Date.now().toString();
      this.notifications.push({ id, type, message, timeout });
      if (timeout > 0) {
        setTimeout(() => this.removeNotification(id), timeout);
      }
    },

    removeNotification(id: string) {
      this.notifications = this.notifications.filter((n) => n.id !== id);
    },

    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen;
    },
  },
});
