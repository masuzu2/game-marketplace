<template>
  <NuxtLink
    :to="`/marketplace?game=${encodeURIComponent(game.name)}`"
    class="card-hover group p-6 text-center"
  >
    <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300"
      :class="game.gradient"
    >
      {{ game.icon }}
    </div>
    <h3 class="font-semibold text-gray-900 dark:text-white mb-1">{{ game.name }}</h3>
    <p class="text-sm text-gray-500 dark:text-gray-400">{{ game.count }} listings</p>
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{
  game: {
    name: string;
    icon: string;
    count: number;
    gradient: string;
  };
}>();
</script>
