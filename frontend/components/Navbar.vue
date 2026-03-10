<template>
  <header class="sticky top-0 z-50 glass border-b border-gray-200/50 dark:border-gray-700/50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2">
          <div class="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
            <span class="text-white font-bold text-lg">G</span>
          </div>
          <span class="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
            GameVault
          </span>
        </NuxtLink>

        <!-- Desktop Nav -->
        <nav class="hidden md:flex items-center gap-1">
          <NuxtLink to="/marketplace" class="nav-link">Marketplace</NuxtLink>
          <NuxtLink to="/sell" class="nav-link" v-if="authStore.isAuthenticated">Sell Account</NuxtLink>
        </nav>

        <!-- Right side -->
        <div class="flex items-center gap-3">
          <!-- Search toggle -->
          <button @click="uiStore.searchOpen = !uiStore.searchOpen" class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          <!-- Dark mode toggle -->
          <button @click="toggleDark" class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <svg v-if="colorMode.value === 'dark'" class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" />
            </svg>
            <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          </button>

          <!-- Auth buttons -->
          <template v-if="authStore.isAuthenticated">
            <!-- Messages -->
            <NuxtLink to="/dashboard/messages" class="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              <span v-if="messagesStore.unreadCount > 0" class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {{ messagesStore.unreadCount > 9 ? '9+' : messagesStore.unreadCount }}
              </span>
            </NuxtLink>

            <!-- User menu -->
            <div class="relative" ref="menuRef">
              <button @click="showMenu = !showMenu" class="flex items-center gap-2 p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <UserAvatar :src="authStore.user?.avatar" :name="authStore.user?.username || ''" size="sm" />
                <span class="hidden sm:block text-sm font-medium">{{ authStore.user?.username }}</span>
                <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <!-- Dropdown -->
              <Transition name="dropdown">
                <div v-if="showMenu" class="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 py-2 animate-slide-down">
                  <NuxtLink to="/dashboard" class="dropdown-item" @click="showMenu = false">Dashboard</NuxtLink>
                  <NuxtLink to="/dashboard/listings" class="dropdown-item" @click="showMenu = false">My Listings</NuxtLink>
                  <NuxtLink to="/dashboard/purchases" class="dropdown-item" @click="showMenu = false">Purchases</NuxtLink>
                  <NuxtLink to="/dashboard/settings" class="dropdown-item" @click="showMenu = false">Settings</NuxtLink>
                  <NuxtLink v-if="authStore.isAdmin" to="/admin" class="dropdown-item text-primary-600" @click="showMenu = false">Admin Panel</NuxtLink>
                  <hr class="my-2 border-gray-200 dark:border-gray-700" />
                  <button @click="handleLogout" class="dropdown-item w-full text-left text-red-600">Logout</button>
                </div>
              </Transition>
            </div>
          </template>

          <template v-else>
            <NuxtLink to="/auth/login" class="btn-secondary !py-2 !px-4 text-sm">Login</NuxtLink>
            <NuxtLink to="/auth/register" class="btn-primary !py-2 !px-4 text-sm hidden sm:inline-flex">Sign Up</NuxtLink>
          </template>

          <!-- Mobile menu -->
          <button @click="uiStore.toggleMobileMenu()" class="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Search bar overlay -->
      <Transition name="dropdown">
        <div v-if="uiStore.searchOpen" class="pb-4">
          <SearchBar @search="handleSearch" />
        </div>
      </Transition>

      <!-- Mobile menu -->
      <Transition name="dropdown">
        <div v-if="uiStore.mobileMenuOpen" class="md:hidden pb-4 space-y-2">
          <NuxtLink to="/marketplace" class="block px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800" @click="uiStore.mobileMenuOpen = false">Marketplace</NuxtLink>
          <NuxtLink v-if="authStore.isAuthenticated" to="/sell" class="block px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800" @click="uiStore.mobileMenuOpen = false">Sell Account</NuxtLink>
        </div>
      </Transition>
    </div>
  </header>
</template>

<script setup lang="ts">
import { onClickOutside } from "@vueuse/core";

const authStore = useAuthStore();
const uiStore = useUiStore();
const messagesStore = useMessagesStore();
const colorMode = useColorMode();

const showMenu = ref(false);
const menuRef = ref<HTMLElement>();

onClickOutside(menuRef, () => (showMenu.value = false));

const toggleDark = () => {
  colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
};

const handleLogout = () => {
  showMenu.value = false;
  authStore.logout();
};

const handleSearch = (query: string) => {
  uiStore.searchOpen = false;
  navigateTo(`/marketplace?search=${encodeURIComponent(query)}`);
};

// Fetch unread count when authenticated
if (authStore.isAuthenticated) {
  messagesStore.fetchConversations();
}
</script>

<style scoped>
.nav-link {
  @apply px-4 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300
         hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary-600 dark:hover:text-primary-400
         transition-colors;
}
.nav-link.router-link-active {
  @apply text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20;
}
.dropdown-item {
  @apply block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors;
}
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
