<template>
  <Teleport to="body">
    <div class="fixed top-20 right-4 z-[100] space-y-3 w-80">
      <TransitionGroup name="notif">
        <div
          v-for="notif in uiStore.notifications"
          :key="notif.id"
          :class="[
            'p-4 rounded-xl shadow-lg border backdrop-blur-sm flex items-start gap-3',
            typeClasses[notif.type],
          ]"
        >
          <div class="flex-1 text-sm font-medium">{{ notif.message }}</div>
          <button @click="uiStore.removeNotification(notif.id)" class="text-current opacity-60 hover:opacity-100">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
const uiStore = useUiStore();

const typeClasses: Record<string, string> = {
  success: 'bg-green-50/90 border-green-200 text-green-800 dark:bg-green-900/80 dark:border-green-700 dark:text-green-200',
  error: 'bg-red-50/90 border-red-200 text-red-800 dark:bg-red-900/80 dark:border-red-700 dark:text-red-200',
  info: 'bg-blue-50/90 border-blue-200 text-blue-800 dark:bg-blue-900/80 dark:border-blue-700 dark:text-blue-200',
  warning: 'bg-yellow-50/90 border-yellow-200 text-yellow-800 dark:bg-yellow-900/80 dark:border-yellow-700 dark:text-yellow-200',
};
</script>

<style scoped>
.notif-enter-active {
  transition: all 0.3s ease;
}
.notif-leave-active {
  transition: all 0.3s ease;
}
.notif-enter-from {
  opacity: 0;
  transform: translateX(100px);
}
.notif-leave-to {
  opacity: 0;
  transform: translateX(100px);
}
</style>
