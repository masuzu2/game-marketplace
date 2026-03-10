<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8">
    <!-- Loading -->
    <div v-if="listingsStore.loading" class="animate-pulse space-y-6">
      <div class="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
      <div class="aspect-video bg-gray-200 dark:bg-gray-700 rounded-2xl"></div>
    </div>

    <!-- Content -->
    <div v-else-if="listing" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Left: Images + Description -->
      <div class="lg:col-span-2 space-y-6">
        <ImageGallery :images="listing.images || []" :game="listing.game" :rank="listing.rank" />

        <!-- Info -->
        <div class="card p-6 space-y-6">
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-3">
              <span class="badge-blue text-sm">{{ listing.game }}</span>
              <span v-if="listing.rank" class="badge bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">{{ listing.rank }}</span>
              <span class="badge bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400">Level {{ listing.level }}</span>
            </div>
            <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{{ listing.title }}</h1>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl">
            <div class="text-center">
              <div class="text-sm text-gray-500 dark:text-gray-400">Views</div>
              <div class="text-lg font-bold text-gray-900 dark:text-white">{{ listing.views }}</div>
            </div>
            <div class="text-center">
              <div class="text-sm text-gray-500 dark:text-gray-400">Favorites</div>
              <div class="text-lg font-bold text-gray-900 dark:text-white">{{ listing.favorites }}</div>
            </div>
            <div class="text-center">
              <div class="text-sm text-gray-500 dark:text-gray-400">Posted</div>
              <div class="text-lg font-bold text-gray-900 dark:text-white">{{ formatDate(listing.createdAt) }}</div>
            </div>
          </div>

          <!-- Description -->
          <div>
            <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-3">Description</h2>
            <p class="text-gray-600 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">{{ listing.description }}</p>
          </div>

          <!-- Skins/Items -->
          <div v-if="listing.skins?.length">
            <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-3">Skins / Items</h2>
            <div class="flex flex-wrap gap-2">
              <span v-for="skin in listing.skins" :key="skin" class="badge-blue">{{ skin }}</span>
            </div>
          </div>
        </div>

        <!-- Reviews section -->
        <div class="card p-6">
          <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Seller Reviews</h2>
          <div v-if="reviews.length" class="space-y-4">
            <div v-for="review in reviews" :key="review._id" class="flex gap-4 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl">
              <UserAvatar :src="review.userId?.avatar" :name="review.userId?.username || ''" size="md" />
              <div class="flex-1">
                <div class="flex items-center gap-2 mb-1">
                  <span class="font-semibold text-gray-900 dark:text-white text-sm">{{ review.userId?.username }}</span>
                  <RatingStars :rating="review.rating" />
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-300">{{ review.comment }}</p>
              </div>
            </div>
          </div>
          <p v-else class="text-gray-500 dark:text-gray-400 text-sm">No reviews yet.</p>
        </div>
      </div>

      <!-- Right sidebar -->
      <div class="space-y-6">
        <!-- Purchase card -->
        <div class="card p-6 sticky top-24">
          <div class="text-3xl font-bold text-primary-600 mb-6">${{ listing.price.toFixed(2) }}</div>

          <div class="space-y-3 mb-6">
            <button
              v-if="authStore.isAuthenticated && listing.sellerId?._id !== authStore.user?._id"
              @click="handleBuy"
              :disabled="buying"
              class="btn-primary w-full text-lg"
            >
              {{ buying ? 'Processing...' : 'Buy Now' }}
            </button>
            <NuxtLink v-else-if="!authStore.isAuthenticated" to="/auth/login" class="btn-primary w-full text-center text-lg">
              Login to Purchase
            </NuxtLink>

            <div class="flex gap-3">
              <button @click="toggleFavorite" class="btn-secondary flex-1 !py-2.5">
                <svg class="w-5 h-5 mr-1" :class="isFavorite ? 'text-red-500' : ''" :fill="isFavorite ? 'currentColor' : 'none'" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {{ isFavorite ? 'Saved' : 'Save' }}
              </button>
              <button @click="showReport = true" class="btn-secondary !py-2.5 !px-4">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </button>
            </div>
          </div>

          <!-- Seller info -->
          <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
            <h3 class="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wider">Seller</h3>
            <div class="flex items-center gap-3 mb-4">
              <UserAvatar :src="listing.sellerId?.avatar" :name="listing.sellerId?.username || ''" size="lg" />
              <div>
                <div class="flex items-center gap-1">
                  <span class="font-semibold text-gray-900 dark:text-white">{{ listing.sellerId?.username }}</span>
                  <svg v-if="listing.sellerId?.isVerified" class="w-5 h-5 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                </div>
                <RatingStars :rating="listing.sellerId?.rating || 0" :count="listing.sellerId?.totalReviews || 0" show-count />
                <p class="text-xs text-gray-500 mt-1">{{ listing.sellerId?.totalSales || 0 }} sales</p>
              </div>
            </div>

            <NuxtLink
              v-if="authStore.isAuthenticated && listing.sellerId?._id !== authStore.user?._id"
              :to="`/dashboard/messages?user=${listing.sellerId?._id}`"
              class="btn-secondary w-full text-sm"
            >
              Message Seller
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Report modal -->
    <Teleport to="body">
      <Transition name="page">
        <div v-if="showReport" class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div class="absolute inset-0 bg-black/50" @click="showReport = false"></div>
          <div class="relative card p-6 w-full max-w-md">
            <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Report Listing</h2>
            <textarea v-model="reportReason" class="input h-32 resize-none" placeholder="Describe the issue..." maxlength="500"></textarea>
            <div class="flex gap-3 mt-4">
              <button @click="showReport = false" class="btn-secondary flex-1">Cancel</button>
              <button @click="submitReport" :disabled="!reportReason.trim()" class="btn-danger flex-1">Submit Report</button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "default" });

const route = useRoute();
const listingsStore = useListingsStore();
const authStore = useAuthStore();
const uiStore = useUiStore();

const buying = ref(false);
const reviews = ref<any[]>([]);
const showReport = ref(false);
const reportReason = ref("");

const listing = computed(() => listingsStore.current);

const isFavorite = computed(() =>
  authStore.user?.favorites?.includes(listing.value?._id || "")
);

useHead(() => ({
  title: listing.value ? `${listing.value.title} - GameVault` : "Loading...",
}));

onMounted(async () => {
  await listingsStore.fetchListing(route.params.id as string);
  if (listing.value?.sellerId?._id) {
    try {
      const { apiFetch } = useApi();
      reviews.value = await apiFetch(`/users/${listing.value.sellerId._id}/reviews`);
    } catch {}
  }
});

const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

const handleBuy = async () => {
  if (!confirm("Are you sure you want to purchase this account?")) return;
  buying.value = true;
  try {
    const { apiFetch } = useApi();
    await apiFetch("/transactions/buy", {
      method: "POST",
      body: { listingId: listing.value?._id },
    });
    uiStore.notify("success", "Purchase successful! Check your dashboard for details.");
    navigateTo("/dashboard/purchases");
  } catch (err: any) {
    uiStore.notify("error", err?.data?.error || "Purchase failed");
  } finally {
    buying.value = false;
  }
};

const toggleFavorite = async () => {
  if (!authStore.isAuthenticated) {
    navigateTo("/auth/login");
    return;
  }
  try {
    const { apiFetch } = useApi();
    const data = await apiFetch(`/users/favorites/${listing.value?._id}`, { method: "POST" });
    authStore.user!.favorites = data.favorites;
  } catch {}
};

const submitReport = async () => {
  try {
    const { apiFetch } = useApi();
    await apiFetch("/users/report", {
      method: "POST",
      body: {
        targetType: "listing",
        targetId: listing.value?._id,
        reason: reportReason.value,
      },
    });
    showReport.value = false;
    reportReason.value = "";
    uiStore.notify("success", "Report submitted. We'll review it shortly.");
  } catch {
    uiStore.notify("error", "Failed to submit report");
  }
};
</script>
