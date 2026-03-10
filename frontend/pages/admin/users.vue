<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-8">Manage Users</h1>

    <!-- Search -->
    <div class="mb-6">
      <input v-model="search" @input="debouncedFetch" type="text" placeholder="Search users..." class="input max-w-md" />
    </div>

    <!-- Table -->
    <div class="card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 dark:bg-gray-900/50">
            <tr>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">User</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Role</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Joined</th>
              <th class="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
            <tr v-for="user in users" :key="user._id" class="hover:bg-gray-50 dark:hover:bg-gray-800/50">
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <UserAvatar :src="user.avatar" :name="user.username" size="sm" />
                  <span class="font-medium text-gray-900 dark:text-white">{{ user.username }}</span>
                </div>
              </td>
              <td class="px-6 py-4 text-sm text-gray-500">{{ user.email }}</td>
              <td class="px-6 py-4">
                <span :class="user.role === 'admin' ? 'badge-blue' : 'badge bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'">{{ user.role }}</span>
              </td>
              <td class="px-6 py-4">
                <span :class="user.isBanned ? 'badge-red' : 'badge-green'">{{ user.isBanned ? 'Banned' : 'Active' }}</span>
              </td>
              <td class="px-6 py-4 text-sm text-gray-500">{{ new Date(user.createdAt).toLocaleDateString() }}</td>
              <td class="px-6 py-4">
                <button
                  @click="toggleBan(user)"
                  :class="user.isBanned ? 'text-green-600 hover:text-green-700' : 'text-red-600 hover:text-red-700'"
                  class="text-sm font-medium"
                >
                  {{ user.isBanned ? 'Unban' : 'Ban' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="totalPages > 1" class="flex justify-center gap-2 mt-6">
      <button v-for="p in totalPages" :key="p" @click="fetchUsers(p)" :class="['w-10 h-10 rounded-lg text-sm font-medium', p === page ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 border border-gray-200 dark:border-gray-700']">
        {{ p }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "admin", middleware: "admin" });
useHead({ title: "Users - Admin" });

const uiStore = useUiStore();
const users = ref<any[]>([]);
const search = ref("");
const page = ref(1);
const totalPages = ref(1);

let debounceTimer: ReturnType<typeof setTimeout>;
const debouncedFetch = () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => fetchUsers(1), 300);
};

const fetchUsers = async (p = 1) => {
  page.value = p;
  try {
    const { apiFetch } = useApi();
    const params = new URLSearchParams({ page: String(p), limit: "20" });
    if (search.value) params.set("search", search.value);
    const data = await apiFetch(`/admin/users?${params.toString()}`);
    users.value = data.users;
    totalPages.value = data.pages;
  } catch {}
};

const toggleBan = async (user: any) => {
  const action = user.isBanned ? "unban" : "ban";
  if (!confirm(`Are you sure you want to ${action} ${user.username}?`)) return;
  try {
    const { apiFetch } = useApi();
    await apiFetch(`/admin/users/${user._id}/ban`, {
      method: "PUT",
      body: { ban: !user.isBanned },
    });
    user.isBanned = !user.isBanned;
    uiStore.notify("success", `User ${action}ned`);
  } catch {
    uiStore.notify("error", `Failed to ${action} user`);
  }
};

onMounted(() => fetchUsers());
</script>
