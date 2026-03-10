<template>
  <form @submit.prevent="emit('search', query)" class="relative">
    <input
      v-model="query"
      type="text"
      :placeholder="placeholder"
      class="input !pl-12 !pr-4"
    />
    <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  </form>
</template>

<script setup lang="ts">
defineProps<{
  placeholder?: string;
}>();

const emit = defineEmits<{
  search: [query: string];
}>();

const query = ref("");
</script>
