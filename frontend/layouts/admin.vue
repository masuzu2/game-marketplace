<template>
  <div class="min-h-screen flex flex-col">
    <Navbar />
    <div class="flex-1 flex">
      <aside class="hidden lg:flex w-64 bg-gray-900 text-white flex-col">
        <div class="p-4 border-b border-gray-700">
          <h2 class="text-lg font-bold text-primary-400">Admin Panel</h2>
        </div>
        <nav class="flex-1 p-4 space-y-1">
          <NuxtLink
            v-for="item in adminItems"
            :key="item.path"
            :to="item.path"
            class="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
            active-class="!bg-primary-600 !text-white font-semibold"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>
      </aside>
      <div class="flex-1 p-6 lg:p-8 bg-gray-50 dark:bg-gaming-darker">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const authStore = useAuthStore();

if (!authStore.isAdmin) {
  navigateTo("/");
}

const adminItems = [
  { path: "/admin", label: "Dashboard" },
  { path: "/admin/users", label: "Users" },
  { path: "/admin/listings", label: "Listings" },
  { path: "/admin/reports", label: "Reports" },
  { path: "/admin/transactions", label: "Transactions" },
];
</script>
