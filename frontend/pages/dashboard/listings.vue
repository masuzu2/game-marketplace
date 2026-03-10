<template>
  <div>
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">My Listings</h1>
      <NuxtLink to="/sell" class="btn-primary text-sm">New Listing</NuxtLink>
    </div>

    <div v-if="loading" class="space-y-4">
      <div v-for="i in 3" :key="i" class="card p-4 animate-pulse">
        <div class="flex gap-4">
          <div class="w-24 h-16 rounded-lg bg-gray-200 dark:bg-gray-700"></div>
          <div class="flex-1 space-y-2">
            <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
          </div>
        </div>
      </div>
    </div>

    <div v-else-if="listings.length" class="space-y-4">
      <div v-for="listing in listings" :key="listing._id" class="card p-4">
        <div class="flex items-center gap-4">
          <div class="w-24 h-16 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700 flex-shrink-0">
            <img v-if="listing.images?.length" :src="imageUrl(listing.images[0])" class="w-full h-full object-cover" />
            <GamePlaceholder v-else :game="listing.game" size="sm" />
          </div>
          <div class="flex-1 min-w-0">
            <NuxtLink :to="`/listing/${listing._id}`" class="font-semibold text-gray-900 dark:text-white hover:text-primary-600 truncate block">
              {{ listing.title }}
            </NuxtLink>
            <div class="flex items-center gap-2 mt-1">
              <span class="text-sm text-gray-500">{{ listing.game }}</span>
              <span class="text-gray-300">|</span>
              <span class="text-sm text-gray-500">{{ listing.views }} views</span>
            </div>
          </div>
          <span :class="statusClass(listing.status)" class="badge text-xs hidden sm:inline-flex">{{ listing.status }}</span>
          <span class="font-bold text-primary-600">${{ listing.price.toFixed(2) }}</span>
          <button @click="deleteListing(listing._id)" class="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-600 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
          </button>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-20">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">No listings yet</h3>
      <p class="text-gray-500 mb-4">Start selling by creating your first listing</p>
      <NuxtLink to="/sell" class="btn-primary">Create Listing</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "dashboard", middleware: "auth" });
useHead({ title: "My Listings - GameVault" });

const authStore = useAuthStore();
const uiStore = useUiStore();
const config = useRuntimeConfig();
const listings = ref<any[]>([]);
const loading = ref(true);

onMounted(async () => {
  try {
    const { apiFetch } = useApi();
    listings.value = await apiFetch(`/users/${authStore.user?._id}/listings`);
  } finally {
    loading.value = false;
  }
});

const imageUrl = (path: string) => {
  if (path.startsWith("http")) return path;
  return `${config.public.apiBase.replace("/api", "")}${path}`;
};

const statusClass = (status: string) => {
  const map: Record<string, string> = {
    approved: "badge-green", pending: "badge-blue", sold: "bg-gray-100 text-gray-600", rejected: "badge-red", removed: "badge-red",
  };
  return map[status] || "badge-blue";
};

const deleteListing = async (id: string) => {
  if (!confirm("Are you sure you want to remove this listing?")) return;
  try {
    const { apiFetch } = useApi();
    await apiFetch(`/listings/${id}`, { method: "DELETE" });
    listings.value = listings.value.filter((l) => l._id !== id);
    uiStore.notify("success", "Listing removed");
  } catch {
    uiStore.notify("error", "Failed to remove listing");
  }
};
</script>
