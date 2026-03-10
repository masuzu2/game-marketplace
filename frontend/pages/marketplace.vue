<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">Marketplace</h1>
      <p class="text-gray-500 dark:text-gray-400">
        {{ listingsStore.pagination?.total || 0 }} accounts available
      </p>
    </div>

    <!-- Search -->
    <div class="mb-8">
      <SearchBar placeholder="Search accounts by game, title, rank..." @search="handleSearch" />
    </div>

    <div class="flex gap-8">
      <!-- Filter sidebar (desktop) -->
      <aside class="hidden lg:block w-64 flex-shrink-0">
        <div class="sticky top-24">
          <FilterSidebar
            :filters="listingsStore.filters"
            :games="listingsStore.games"
            @filter="fetchListings"
            @reset="handleReset"
          />
        </div>
      </aside>

      <!-- Mobile filter toggle -->
      <div class="lg:hidden fixed bottom-6 right-6 z-40">
        <button @click="showFilters = !showFilters" class="btn-primary !rounded-full !p-4 shadow-2xl">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
        </button>
      </div>

      <!-- Mobile filter modal -->
      <Teleport to="body">
        <Transition name="page">
          <div v-if="showFilters" class="fixed inset-0 z-50 lg:hidden">
            <div class="absolute inset-0 bg-black/50" @click="showFilters = false"></div>
            <div class="absolute right-0 top-0 bottom-0 w-80 bg-white dark:bg-gray-800 p-6 overflow-y-auto">
              <div class="flex items-center justify-between mb-6">
                <h2 class="text-lg font-bold text-gray-900 dark:text-white">Filters</h2>
                <button @click="showFilters = false" class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <FilterSidebar
                :filters="listingsStore.filters"
                :games="listingsStore.games"
                @filter="() => { fetchListings(); showFilters = false; }"
                @reset="handleReset"
              />
            </div>
          </div>
        </Transition>
      </Teleport>

      <!-- Listings grid -->
      <div class="flex-1">
        <!-- Loading -->
        <div v-if="listingsStore.loading" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          <div v-for="i in 6" :key="i" class="card animate-pulse">
            <div class="aspect-video bg-gray-200 dark:bg-gray-700"></div>
            <div class="p-4 space-y-3">
              <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
              <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            </div>
          </div>
        </div>

        <!-- Results -->
        <div v-else-if="listingsStore.listings.length" class="space-y-8">
          <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            <ListingCard v-for="listing in listingsStore.listings" :key="listing._id" :listing="listing" />
          </div>

          <!-- Pagination -->
          <div v-if="listingsStore.pagination && listingsStore.pagination.pages > 1" class="flex items-center justify-center gap-2">
            <button
              v-for="page in listingsStore.pagination.pages"
              :key="page"
              @click="goToPage(page)"
              :class="[
                'w-10 h-10 rounded-lg text-sm font-medium transition-colors',
                page === listingsStore.pagination.page
                  ? 'bg-primary-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700',
              ]"
            >
              {{ page }}
            </button>
          </div>
        </div>

        <!-- Empty state -->
        <div v-else class="text-center py-20">
          <svg class="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">No listings found</h3>
          <p class="text-gray-500 dark:text-gray-400">Try adjusting your filters or search terms</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "default" });

useHead({ title: "Marketplace - GameVault" });

const route = useRoute();
const listingsStore = useListingsStore();
const showFilters = ref(false);

// Initialize filters from query params
onMounted(() => {
  if (route.query.game) listingsStore.filters.game = route.query.game as string;
  if (route.query.search) listingsStore.filters.search = route.query.search as string;
  if (route.query.sort) listingsStore.filters.sort = route.query.sort as string;
  fetchListings();
  listingsStore.fetchGames();
});

const fetchListings = (page = 1) => {
  listingsStore.fetchListings(page);
};

const handleSearch = (query: string) => {
  listingsStore.filters.search = query;
  fetchListings();
};

const handleReset = () => {
  listingsStore.resetFilters();
  fetchListings();
};

const goToPage = (page: number) => {
  fetchListings(page);
  window.scrollTo({ top: 0, behavior: "smooth" });
};
</script>
