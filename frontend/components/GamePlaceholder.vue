<template>
  <div
    :class="[
      'w-full h-full bg-gradient-to-br flex flex-col items-center justify-center relative overflow-hidden',
      style.gradient,
    ]"
  >
    <!-- Background pattern -->
    <div class="absolute inset-0 opacity-10">
      <div class="absolute top-2 left-2 w-20 h-20 border-2 border-white rounded-full"></div>
      <div class="absolute bottom-4 right-4 w-32 h-32 border-2 border-white rounded-full"></div>
      <div class="absolute top-1/2 left-1/4 w-16 h-16 border border-white rotate-45"></div>
      <div class="absolute bottom-1/3 left-2/3 w-12 h-12 border border-white rounded-lg rotate-12"></div>
    </div>

    <!-- Glow effect -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>

    <!-- Game icon -->
    <div class="relative z-10 flex flex-col items-center gap-2">
      <div :class="[
        'font-extrabold text-white drop-shadow-lg',
        size === 'lg' ? 'text-5xl' : size === 'md' ? 'text-3xl' : 'text-2xl'
      ]">
        {{ style.icon }}
      </div>
      <div :class="[
        'text-white/80 font-semibold text-center px-4 drop-shadow',
        size === 'lg' ? 'text-sm' : 'text-xs'
      ]">
        {{ game }}
      </div>
      <div v-if="rank && size !== 'sm'" class="mt-1 px-3 py-0.5 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-medium">
        {{ rank }}
      </div>
    </div>

    <!-- Bottom gradient overlay -->
    <div class="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent"></div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  game: string;
  rank?: string;
  size?: 'sm' | 'md' | 'lg';
}>();

const { getGameStyle } = useGameImage();
const style = computed(() => getGameStyle(props.game));
</script>
