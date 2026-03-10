<template>
  <NuxtLink :to="`/listing/${listing._id}`" class="card-hover group">
    <!-- Image -->
    <div class="relative aspect-video bg-gray-100 dark:bg-gray-700 overflow-hidden">
      <img
        v-if="listing.images?.length"
        :src="imageUrl(listing.images[0])"
        :alt="listing.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
        @error="imgError = true"
      />
      <GamePlaceholder
        v-if="!listing.images?.length || imgError"
        :game="listing.game"
        :rank="listing.rank"
        size="md"
        class="group-hover:scale-105 transition-transform duration-500"
      />

      <!-- Status badge -->
      <div v-if="listing.featured" class="absolute top-3 left-3 z-10">
        <span class="badge bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg">Featured</span>
      </div>

      <!-- Price -->
      <div class="absolute bottom-3 right-3 z-10">
        <span class="px-3 py-1.5 bg-primary-600 text-white text-sm font-bold rounded-lg shadow-lg">
          ${{ listing.price.toFixed(2) }}
        </span>
      </div>
    </div>

    <!-- Info -->
    <div class="p-4">
      <div class="flex items-center gap-2 mb-2">
        <span class="badge-blue">{{ listing.game }}</span>
        <span v-if="listing.rank" class="badge bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">{{ listing.rank }}</span>
      </div>

      <h3 class="font-semibold text-gray-900 dark:text-white line-clamp-1 mb-2 group-hover:text-primary-600 transition-colors">
        {{ listing.title }}
      </h3>

      <div class="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
        <div class="flex items-center gap-2">
          <UserAvatar :src="listing.sellerId?.avatar" :name="listing.sellerId?.username || ''" size="xs" />
          <span class="truncate max-w-[100px]">{{ listing.sellerId?.username }}</span>
          <svg v-if="listing.sellerId?.isVerified" class="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
          </svg>
        </div>
        <div class="flex items-center gap-1.5">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
          <span>{{ listing.views }}</span>
          <span class="mx-1">|</span>
          <span>Lv. {{ listing.level }}</span>
        </div>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{
  listing: any;
}>();

const config = useRuntimeConfig();
const imgError = ref(false);

const imageUrl = (path: string) => {
  if (path.startsWith('http')) return path;
  return `${config.public.apiBase.replace('/api', '')}${path}`;
};
</script>
