<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-8">Admin Dashboard</h1>

    <!-- Stats -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
      <div v-for="stat in stats" :key="stat.label" class="card p-5">
        <p class="text-sm text-gray-500 dark:text-gray-400 mb-1">{{ stat.label }}</p>
        <p class="text-2xl font-bold" :class="stat.color">{{ stat.value }}</p>
      </div>
    </div>

    <!-- Quick links -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <NuxtLink v-for="link in quickLinks" :key="link.path" :to="link.path" class="card p-5 hover:border-primary-300 dark:hover:border-primary-700 transition-colors">
        <h3 class="font-semibold text-gray-900 dark:text-white mb-1">{{ link.label }}</h3>
        <p class="text-sm text-gray-500">{{ link.desc }}</p>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "admin", middleware: "admin" });
useHead({ title: "Admin - GameVault" });

const stats = ref([
  { label: "Total Users", value: "0", color: "text-primary-600" },
  { label: "Total Listings", value: "0", color: "text-green-600" },
  { label: "Transactions", value: "0", color: "text-purple-600" },
  { label: "Pending Reports", value: "0", color: "text-red-600" },
  { label: "Revenue", value: "$0", color: "text-yellow-600" },
]);

const quickLinks = [
  { path: "/admin/users", label: "Manage Users", desc: "View and manage user accounts" },
  { path: "/admin/listings", label: "Manage Listings", desc: "Approve, reject, or remove listings" },
  { path: "/admin/reports", label: "View Reports", desc: "Handle user and listing reports" },
  { path: "/admin/transactions", label: "Transactions", desc: "View all transactions" },
];

onMounted(async () => {
  try {
    const { apiFetch } = useApi();
    const data = await apiFetch("/admin/stats");
    stats.value[0].value = data.users.toLocaleString();
    stats.value[1].value = data.listings.toLocaleString();
    stats.value[2].value = data.transactions.toLocaleString();
    stats.value[3].value = data.pendingReports.toLocaleString();
    stats.value[4].value = `$${data.revenue.toLocaleString()}`;
  } catch {}
});
</script>
