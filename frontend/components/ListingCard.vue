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
      />
      <div v-else class="w-full h-full flex items-center justify-center">
        <svg class="w-12 h-12 text-gray-300 dark:text-gray-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
        </svg>
      </div>

      <!-- Status badge -->
      <div v-if="listing.featured" class="absolute top-3 left-3">
        <span class="badge bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg">Featured</span>
      </div>

      <!-- Price -->
      <div class="absolute bottom-3 right-3">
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
        <span>Lv. {{ listing.level }}</span>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{
  listing: any;
}>();

const config = useRuntimeConfig();

const imageUrl = (path: string) => {
  if (path.startsWith('http')) return path;
  return `${config.public.apiBase.replace('/api', '')}${path}`;
};
</script>
