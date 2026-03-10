<template>
  <div class="space-y-4">
    <!-- Main image -->
    <div class="relative aspect-video rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-700">
      <img
        v-if="images.length"
        :src="imageUrl(images[selectedIndex])"
        :alt="`Image ${selectedIndex + 1}`"
        class="w-full h-full object-cover"
        @error="imgError = true"
      />
      <GamePlaceholder
        v-if="!images.length || imgError"
        :game="game"
        :rank="rank"
        size="lg"
      />

      <!-- Nav arrows -->
      <template v-if="images.length > 1">
        <button @click="prev" class="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors z-10">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
        </button>
        <button @click="next" class="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors z-10">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
        </button>
      </template>
    </div>

    <!-- Thumbnails -->
    <div v-if="images.length > 1" class="flex gap-2 overflow-x-auto pb-2">
      <button
        v-for="(img, i) in images"
        :key="i"
        @click="selectedIndex = i"
        :class="[
          'w-20 h-14 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all',
          i === selectedIndex ? 'border-primary-500 ring-2 ring-primary-200' : 'border-transparent opacity-70 hover:opacity-100',
        ]"
      >
        <img :src="imageUrl(img)" :alt="`Thumbnail ${i + 1}`" class="w-full h-full object-cover" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  images: string[];
  game?: string;
  rank?: string;
}>();

const config = useRuntimeConfig();
const selectedIndex = ref(0);
const imgError = ref(false);

const imageUrl = (path: string) => {
  if (path.startsWith('http')) return path;
  return `${config.public.apiBase.replace('/api', '')}${path}`;
};

const prev = () => {
  selectedIndex.value = selectedIndex.value === 0 ? props.images.length - 1 : selectedIndex.value - 1;
};

const next = () => {
  selectedIndex.value = selectedIndex.value === props.images.length - 1 ? 0 : selectedIndex.value + 1;
};
</script>
