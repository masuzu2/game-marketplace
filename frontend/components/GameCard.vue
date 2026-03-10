<template>
  <NuxtLink
    :to="`/marketplace?game=${encodeURIComponent(game.name)}`"
    class="card-hover group p-5 text-center relative overflow-hidden"
  >
    <!-- Background glow on hover -->
    <div
      class="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br"
      :class="game.gradient"
    ></div>

    <div class="relative z-10">
      <div
        class="w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br flex items-center justify-center text-2xl font-bold text-white shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300"
        :class="game.gradient"
      >
        {{ game.icon }}
      </div>
      <h3 class="font-semibold text-gray-900 dark:text-white mb-0.5 text-sm group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{{ game.name }}</h3>
      <p class="text-xs text-gray-500 dark:text-gray-400">{{ game.count.toLocaleString() }} listings</p>
    </div>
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
