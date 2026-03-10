<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-8">Dashboard</h1>

    <!-- Stats -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div v-for="stat in stats" :key="stat.label" class="card p-5">
        <p class="text-sm text-gray-500 dark:text-gray-400 mb-1">{{ stat.label }}</p>
        <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ stat.value }}</p>
      </div>
    </div>

    <!-- Quick actions -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      <NuxtLink to="/sell" class="card p-6 hover:border-primary-300 dark:hover:border-primary-700 transition-colors group">
        <div class="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
          <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
        </div>
        <h3 class="font-semibold text-gray-900 dark:text-white mb-1">Create Listing</h3>
        <p class="text-sm text-gray-500 dark:text-gray-400">Sell a new game account</p>
      </NuxtLink>

      <NuxtLink to="/marketplace" class="card p-6 hover:border-primary-300 dark:hover:border-primary-700 transition-colors group">
        <div class="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
          <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
        <h3 class="font-semibold text-gray-900 dark:text-white mb-1">Browse Marketplace</h3>
        <p class="text-sm text-gray-500 dark:text-gray-400">Find accounts to buy</p>
      </NuxtLink>

      <NuxtLink to="/dashboard/messages" class="card p-6 hover:border-primary-300 dark:hover:border-primary-700 transition-colors group">
        <div class="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
          <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
        </div>
        <h3 class="font-semibold text-gray-900 dark:text-white mb-1">Messages</h3>
        <p class="text-sm text-gray-500 dark:text-gray-400">Chat with buyers & sellers</p>
      </NuxtLink>
    </div>

    <!-- Recent listings -->
    <div class="card p-6">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Recent Listings</h2>
      <div v-if="myListings.length" class="space-y-3">
        <div v-for="listing in myListings.slice(0, 5)" :key="listing._id" class="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
          <div class="w-16 h-12 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700 flex-shrink-0">
            <img v-if="listing.images?.length" :src="imageUrl(listing.images[0])" class="w-full h-full object-cover" />
            <GamePlaceholder v-else :game="listing.game" size="sm" />
          </div>
          <div class="flex-1 min-w-0">
            <p class="font-medium text-gray-900 dark:text-white truncate">{{ listing.title }}</p>
            <p class="text-sm text-gray-500">{{ listing.game }}</p>
          </div>
          <span :class="statusClass(listing.status)" class="badge text-xs">{{ listing.status }}</span>
          <span class="font-semibold text-primary-600">${{ listing.price.toFixed(2) }}</span>
        </div>
      </div>
      <p v-else class="text-gray-500 dark:text-gray-400 text-sm">No listings yet. Start by creating one!</p>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "dashboard", middleware: "auth" });

useHead({ title: "Dashboard - GameVault" });

const authStore = useAuthStore();
const config = useRuntimeConfig();
const myListings = ref<any[]>([]);

const stats = computed(() => [
  { label: "Total Sales", value: authStore.user?.totalSales || 0 },
  { label: "Rating", value: authStore.user?.rating?.toFixed(1) || "0.0" },
  { label: "Reviews", value: authStore.user?.totalReviews || 0 },
  { label: "Favorites", value: authStore.user?.favorites?.length || 0 },
]);

onMounted(async () => {
  try {
    const { apiFetch } = useApi();
    myListings.value = await apiFetch(`/users/${authStore.user?._id}/listings`);
  } catch {}
});

const imageUrl = (path: string) => {
  if (path.startsWith("http")) return path;
  return `${config.public.apiBase.replace("/api", "")}${path}`;
};

const statusClass = (status: string) => {
  const map: Record<string, string> = {
    approved: "badge-green",
    pending: "badge-blue",
    sold: "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400",
    rejected: "badge-red",
    removed: "badge-red",
  };
  return map[status] || "badge-blue";
};
</script>
