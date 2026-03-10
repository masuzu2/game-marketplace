<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-8">Manage Listings</h1>

    <!-- Status filter -->
    <div class="flex gap-2 mb-6">
      <button
        v-for="s in statusOptions"
        :key="s.value"
        @click="statusFilter = s.value; fetchListings(1)"
        :class="['px-4 py-2 rounded-lg text-sm font-medium transition-colors', statusFilter === s.value ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700']"
      >
        {{ s.label }}
      </button>
    </div>

    <div class="card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 dark:bg-gray-900/50">
            <tr>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Listing</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Game</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Seller</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
            <tr v-for="listing in listings" :key="listing._id" class="hover:bg-gray-50 dark:hover:bg-gray-800/50">
              <td class="px-6 py-4">
                <span class="font-medium text-gray-900 dark:text-white text-sm">{{ listing.title }}</span>
              </td>
              <td class="px-6 py-4 text-sm text-gray-500">{{ listing.game }}</td>
              <td class="px-6 py-4 text-sm text-gray-500">{{ listing.sellerId?.username }}</td>
              <td class="px-6 py-4 text-sm font-semibold text-primary-600">${{ listing.price.toFixed(2) }}</td>
              <td class="px-6 py-4">
                <span :class="statusClass(listing.status)" class="text-xs">{{ listing.status }}</span>
              </td>
              <td class="px-6 py-4">
                <div class="flex gap-2">
                  <button v-if="listing.status === 'pending'" @click="updateStatus(listing, 'approved')" class="text-sm text-green-600 font-medium hover:text-green-700">Approve</button>
                  <button v-if="listing.status === 'pending'" @click="updateStatus(listing, 'rejected')" class="text-sm text-red-600 font-medium hover:text-red-700">Reject</button>
                  <button v-if="listing.status !== 'removed'" @click="removeListing(listing)" class="text-sm text-red-600 font-medium hover:text-red-700">Remove</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-if="totalPages > 1" class="flex justify-center gap-2 mt-6">
      <button v-for="p in totalPages" :key="p" @click="fetchListings(p)" :class="['w-10 h-10 rounded-lg text-sm font-medium', p === page ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 border border-gray-200 dark:border-gray-700']">
        {{ p }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "admin", middleware: "admin" });
useHead({ title: "Listings - Admin" });

const uiStore = useUiStore();
const listings = ref<any[]>([]);
const statusFilter = ref("pending");
const page = ref(1);
const totalPages = ref(1);

const statusOptions = [
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "sold", label: "Sold" },
  { value: "rejected", label: "Rejected" },
  { value: "removed", label: "Removed" },
];

const statusClass = (status: string) => {
  const map: Record<string, string> = {
    approved: "badge-green", pending: "badge-blue", sold: "badge bg-gray-100 text-gray-600", rejected: "badge-red", removed: "badge-red",
  };
  return map[status] || "badge-blue";
};

const fetchListings = async (p = 1) => {
  page.value = p;
  try {
    const { apiFetch } = useApi();
    const data = await apiFetch(`/admin/listings?page=${p}&status=${statusFilter.value}`);
    listings.value = data.listings;
    totalPages.value = data.pages;
  } catch {}
};

const updateStatus = async (listing: any, status: string) => {
  try {
    const { apiFetch } = useApi();
    await apiFetch(`/admin/listings/${listing._id}/approve`, { method: "PUT", body: { status } });
    listing.status = status;
    uiStore.notify("success", `Listing ${status}`);
  } catch {
    uiStore.notify("error", "Failed to update listing");
  }
};

const removeListing = async (listing: any) => {
  if (!confirm("Remove this listing?")) return;
  try {
    const { apiFetch } = useApi();
    await apiFetch(`/admin/listings/${listing._id}`, { method: "DELETE" });
    listing.status = "removed";
    uiStore.notify("success", "Listing removed");
  } catch {
    uiStore.notify("error", "Failed to remove listing");
  }
};

onMounted(() => fetchListings());
</script>
