<template>
  <div class="min-h-screen flex flex-col">
    <Navbar />
    <div class="flex-1 flex">
      <!-- Sidebar -->
      <aside class="hidden lg:flex w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex-col">
        <nav class="flex-1 p-4 space-y-1">
          <NuxtLink
            v-for="item in sidebarItems"
            :key="item.path"
            :to="item.path"
            class="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-primary-50 dark:hover:bg-gray-700 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            active-class="!bg-primary-50 dark:!bg-primary-900/30 !text-primary-600 dark:!text-primary-400 font-semibold"
          >
            <span class="text-lg" v-html="item.icon"></span>
            <span>{{ item.label }}</span>
          </NuxtLink>
        </nav>
      </aside>

      <!-- Mobile nav -->
      <div class="lg:hidden flex overflow-x-auto border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 gap-1">
        <NuxtLink
          v-for="item in sidebarItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center gap-2 px-4 py-3 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400 border-b-2 border-transparent hover:text-primary-600 transition-colors"
          active-class="!text-primary-600 !border-primary-600 font-semibold"
        >
          {{ item.label }}
        </NuxtLink>
      </div>

      <!-- Content -->
      <div class="flex-1 p-6 lg:p-8 bg-gray-50 dark:bg-gaming-darker">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const sidebarItems = [
  { path: "/dashboard", label: "Overview", icon: "&#9776;" },
  { path: "/dashboard/listings", label: "My Listings", icon: "&#128196;" },
  { path: "/dashboard/purchases", label: "Purchases", icon: "&#128722;" },
  { path: "/dashboard/favorites", label: "Favorites", icon: "&#9829;" },
  { path: "/dashboard/messages", label: "Messages", icon: "&#9993;" },
  { path: "/dashboard/settings", label: "Settings", icon: "&#9881;" },
];
</script>
