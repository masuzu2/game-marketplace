<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-8">Transactions</h1>

    <div class="card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 dark:bg-gray-900/50">
            <tr>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Listing</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Buyer</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Seller</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
            <tr v-for="tx in transactions" :key="tx._id" class="hover:bg-gray-50 dark:hover:bg-gray-800/50">
              <td class="px-6 py-4 text-sm text-gray-900 dark:text-white">{{ tx.listingId?.title || 'N/A' }}</td>
              <td class="px-6 py-4 text-sm text-gray-500">{{ tx.buyerId?.username }}</td>
              <td class="px-6 py-4 text-sm text-gray-500">{{ tx.sellerId?.username }}</td>
              <td class="px-6 py-4 text-sm font-semibold text-primary-600">${{ tx.price.toFixed(2) }}</td>
              <td class="px-6 py-4">
                <span :class="tx.status === 'completed' ? 'badge-green' : tx.status === 'cancelled' ? 'badge-red' : 'badge-blue'" class="text-xs">{{ tx.status }}</span>
              </td>
              <td class="px-6 py-4 text-sm text-gray-500">{{ new Date(tx.createdAt).toLocaleDateString() }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-if="totalPages > 1" class="flex justify-center gap-2 mt-6">
      <button v-for="p in totalPages" :key="p" @click="fetchTransactions(p)" :class="['w-10 h-10 rounded-lg text-sm font-medium', p === page ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 border border-gray-200 dark:border-gray-700']">
        {{ p }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "admin", middleware: "admin" });
useHead({ title: "Transactions - Admin" });

const transactions = ref<any[]>([]);
const page = ref(1);
const totalPages = ref(1);

const fetchTransactions = async (p = 1) => {
  page.value = p;
  try {
    const { apiFetch } = useApi();
    const data = await apiFetch(`/admin/transactions?page=${p}`);
    transactions.value = data.transactions;
    totalPages.value = data.pages;
  } catch {}
};

onMounted(() => fetchTransactions());
</script>
