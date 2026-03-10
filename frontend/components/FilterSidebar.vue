<template>
  <div class="space-y-6">
    <div>
      <h3 class="text-sm font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wider">Game</h3>
      <select v-model="filters.game" @change="emit('filter')" class="input">
        <option value="">All Games</option>
        <option v-for="game in games" :key="game" :value="game">{{ game }}</option>
      </select>
    </div>

    <div>
      <h3 class="text-sm font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wider">Price Range</h3>
      <div class="flex gap-2">
        <input v-model="filters.minPrice" @change="emit('filter')" type="number" placeholder="Min" class="input" min="0" />
        <input v-model="filters.maxPrice" @change="emit('filter')" type="number" placeholder="Max" class="input" min="0" />
      </div>
    </div>

    <div>
      <h3 class="text-sm font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wider">Rank</h3>
      <select v-model="filters.rank" @change="emit('filter')" class="input">
        <option value="">Any Rank</option>
        <option v-for="rank in ranks" :key="rank" :value="rank">{{ rank }}</option>
      </select>
    </div>

    <div>
      <h3 class="text-sm font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wider">Min Level</h3>
      <input v-model="filters.level" @change="emit('filter')" type="number" placeholder="Min level" class="input" min="1" />
    </div>

    <div>
      <h3 class="text-sm font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wider">Sort By</h3>
      <select v-model="filters.sort" @change="emit('filter')" class="input">
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
        <option value="popular">Most Popular</option>
      </select>
    </div>

    <button @click="handleReset" class="btn-secondary w-full text-sm">
      Reset Filters
    </button>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  filters: {
    game: string;
    minPrice: string;
    maxPrice: string;
    rank: string;
    level: string;
    sort: string;
  };
  games: string[];
}>();

const emit = defineEmits<{
  filter: [];
  reset: [];
}>();

const ranks = [
  'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond',
  'Master', 'Grandmaster', 'Challenger', 'Radiant',
  'Immortal', 'Global Elite', 'Predator', 'Champion',
];

const handleReset = () => {
  emit('reset');
};
</script>
