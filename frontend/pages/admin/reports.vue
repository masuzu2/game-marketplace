<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-8">Reports</h1>

    <div class="card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 dark:bg-gray-900/50">
            <tr>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Reporter</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Reason</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
              <th class="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
            <tr v-for="report in reports" :key="report._id" class="hover:bg-gray-50 dark:hover:bg-gray-800/50">
              <td class="px-6 py-4 text-sm text-gray-900 dark:text-white">{{ report.reporterId?.username }}</td>
              <td class="px-6 py-4"><span class="badge-blue text-xs">{{ report.targetType }}</span></td>
              <td class="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{{ report.reason }}</td>
              <td class="px-6 py-4 text-sm text-gray-500">{{ new Date(report.createdAt).toLocaleDateString() }}</td>
              <td class="px-6 py-4">
                <div class="flex gap-2">
                  <button @click="resolveReport(report, 'resolved')" class="text-sm text-green-600 font-medium">Resolve</button>
                  <button @click="resolveReport(report, 'dismissed')" class="text-sm text-gray-500 font-medium">Dismiss</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-if="!reports.length" class="text-center py-12 text-gray-400">
      No pending reports
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "admin", middleware: "admin" });
useHead({ title: "Reports - Admin" });

const uiStore = useUiStore();
const reports = ref<any[]>([]);

onMounted(async () => {
  try {
    const { apiFetch } = useApi();
    const data = await apiFetch("/admin/reports");
    reports.value = data.reports;
  } catch {}
});

const resolveReport = async (report: any, status: string) => {
  try {
    const { apiFetch } = useApi();
    await apiFetch(`/admin/reports/${report._id}`, { method: "PUT", body: { status } });
    reports.value = reports.value.filter((r) => r._id !== report._id);
    uiStore.notify("success", `Report ${status}`);
  } catch {
    uiStore.notify("error", "Failed to update report");
  }
};
</script>
