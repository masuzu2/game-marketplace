<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-8">My Purchases</h1>

    <div v-if="loading" class="space-y-4">
      <div v-for="i in 3" :key="i" class="card p-4 animate-pulse">
        <div class="h-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
      </div>
    </div>

    <div v-else-if="purchases.length" class="space-y-4">
      <div v-for="tx in purchases" :key="tx._id" class="card p-5">
        <div class="flex items-center gap-4">
          <div class="flex-1">
            <NuxtLink :to="`/listing/${tx.listingId?._id}`" class="font-semibold text-gray-900 dark:text-white hover:text-primary-600">
              {{ tx.listingId?.title || 'Listing removed' }}
            </NuxtLink>
            <div class="flex items-center gap-3 mt-1 text-sm text-gray-500">
              <span>Seller: {{ tx.sellerId?.username }}</span>
              <span>{{ new Date(tx.createdAt).toLocaleDateString() }}</span>
            </div>
          </div>
          <span :class="tx.status === 'completed' ? 'badge-green' : 'badge-blue'" class="text-xs">{{ tx.status }}</span>
          <span class="font-bold text-primary-600">${{ tx.price.toFixed(2) }}</span>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-20">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">No purchases yet</h3>
      <p class="text-gray-500 mb-4">Browse the marketplace to find great accounts</p>
      <NuxtLink to="/marketplace" class="btn-primary">Browse Marketplace</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "dashboard", middleware: "auth" });
useHead({ title: "Purchases - GameVault" });

const purchases = ref<any[]>([]);
const loading = ref(true);

onMounted(async () => {
  try {
    const { apiFetch } = useApi();
    purchases.value = await apiFetch("/transactions/purchases");
  } finally {
    loading.value = false;
  }
});
</script>
