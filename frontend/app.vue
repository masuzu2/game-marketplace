<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <Notifications />
  </div>
</template>

<script setup lang="ts">
const authStore = useAuthStore();

onMounted(() => {
  authStore.initAuth();
});
</script>
