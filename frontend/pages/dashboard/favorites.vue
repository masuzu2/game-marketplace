<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-8">Favorites</h1>

    <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div v-for="i in 4" :key="i" class="card animate-pulse">
        <div class="aspect-video bg-gray-200 dark:bg-gray-700"></div>
        <div class="p-4 space-y-2">
          <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
          <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
        </div>
      </div>
    </div>

    <div v-else-if="favorites.length" class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <ListingCard v-for="listing in favorites" :key="listing._id" :listing="listing" />
    </div>

    <div v-else class="text-center py-20">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">No favorites yet</h3>
      <p class="text-gray-500 mb-4">Save listings you like for quick access</p>
      <NuxtLink to="/marketplace" class="btn-primary">Browse Marketplace</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "dashboard", middleware: "auth" });
useHead({ title: "Favorites - GameVault" });

const favorites = ref<any[]>([]);
const loading = ref(true);

onMounted(async () => {
  try {
    const { apiFetch } = useApi();
    favorites.value = await apiFetch("/users/me/favorites");
  } finally {
    loading.value = false;
  }
});
</script>
