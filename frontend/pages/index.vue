<template>
  <div>
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-br from-gaming-dark via-primary-900 to-gaming-darker min-h-[600px] flex items-center">
      <!-- Animated background -->
      <div class="absolute inset-0 opacity-20">
        <div class="absolute top-20 left-10 w-72 h-72 bg-primary-500 rounded-full blur-[128px] animate-float"></div>
        <div class="absolute bottom-20 right-10 w-96 h-96 bg-gaming-accent rounded-full blur-[128px] animate-float" style="animation-delay: 1s"></div>
        <div class="absolute top-1/2 left-1/2 w-64 h-64 bg-gaming-purple rounded-full blur-[128px] animate-float" style="animation-delay: 2s"></div>
      </div>

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
        <div class="animate-fade-in">
          <span class="badge bg-primary-500/20 text-primary-300 border border-primary-500/30 mb-6 inline-flex">
            #1 Game Account Marketplace
          </span>
          <h1 class="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
            Buy & Sell Game
            <span class="bg-gradient-to-r from-gaming-accent to-primary-400 bg-clip-text text-transparent"> Accounts</span>
            <br />Securely
          </h1>
          <p class="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            The most trusted marketplace for gaming accounts. Trade with confidence using our secure platform with verified sellers and buyer protection.
          </p>

          <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <NuxtLink to="/marketplace" class="btn-primary text-lg !px-8 !py-4">
              Browse Marketplace
              <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </NuxtLink>
            <NuxtLink to="/sell" class="btn-secondary !border-white/20 !text-white hover:!bg-white/10 text-lg !px-8 !py-4">
              Start Selling
            </NuxtLink>
          </div>

          <!-- Stats -->
          <div class="flex items-center justify-center gap-8 sm:gap-16">
            <div v-for="stat in heroStats" :key="stat.label" class="text-center">
              <div class="text-2xl sm:text-3xl font-bold text-white">{{ stat.value }}</div>
              <div class="text-sm text-gray-400">{{ stat.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Search Section -->
    <section class="relative -mt-8 z-10 max-w-3xl mx-auto px-4">
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-4 border border-gray-100 dark:border-gray-700">
        <form @submit.prevent="handleSearch" class="flex gap-3">
          <div class="flex-1 relative">
            <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input v-model="searchQuery" type="text" placeholder="Search for game accounts..." class="input !pl-12 !border-0 !ring-0 !shadow-none bg-gray-50 dark:bg-gray-900" />
          </div>
          <button type="submit" class="btn-primary">Search</button>
        </form>
      </div>
    </section>

    <!-- Game Categories -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 py-20">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-3">Popular Games</h2>
        <p class="text-gray-500 dark:text-gray-400">Browse accounts from your favorite games</p>
      </div>
      <div class="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4">
        <GameCard v-for="game in popularGames" :key="game.name" :game="game" />
      </div>
    </section>

    <!-- Featured Accounts -->
    <section class="bg-gray-50 dark:bg-gray-900/50 py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">
        <div class="flex items-center justify-between mb-12">
          <div>
            <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-3">Featured Accounts</h2>
            <p class="text-gray-500 dark:text-gray-400">Hand-picked premium game accounts</p>
          </div>
          <NuxtLink to="/marketplace" class="btn-secondary text-sm">View All</NuxtLink>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ListingCard v-for="listing in featuredListings" :key="listing._id" :listing="listing" />
        </div>
        <div v-if="!featuredListings.length" class="text-center py-12 text-gray-400">
          No featured listings yet. Check back soon!
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 py-20">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-3">How It Works</h2>
        <p class="text-gray-500 dark:text-gray-400">Simple, secure, and fast</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div v-for="(step, i) in steps" :key="i" class="text-center p-8 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
          <div class="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-primary-500/25">
            {{ i + 1 }}
          </div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ step.title }}</h3>
          <p class="text-gray-500 dark:text-gray-400">{{ step.description }}</p>
        </div>
      </div>
    </section>

    <!-- Trust Indicators -->
    <section class="bg-gradient-to-r from-primary-600 to-primary-800 py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          <div v-for="trust in trustIndicators" :key="trust.label">
            <div class="text-3xl sm:text-4xl font-bold mb-2">{{ trust.value }}</div>
            <div class="text-primary-200 text-sm">{{ trust.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 py-20">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-3">What Our Users Say</h2>
        <p class="text-gray-500 dark:text-gray-400">Trusted by thousands of gamers worldwide</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div v-for="(testimonial, i) in testimonials" :key="i" class="card p-6">
          <div class="flex items-center gap-1 mb-4">
            <svg v-for="s in 5" :key="s" class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <p class="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">"{{ testimonial.text }}"</p>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-semibold">
              {{ testimonial.name.charAt(0) }}
            </div>
            <div>
              <p class="font-semibold text-gray-900 dark:text-white text-sm">{{ testimonial.name }}</p>
              <p class="text-xs text-gray-500">{{ testimonial.role }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Latest Listings -->
    <section class="bg-gray-50 dark:bg-gray-900/50 py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">
        <div class="flex items-center justify-between mb-12">
          <div>
            <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-3">Latest Listings</h2>
            <p class="text-gray-500 dark:text-gray-400">Fresh accounts just added to the marketplace</p>
          </div>
          <NuxtLink to="/marketplace?sort=newest" class="btn-secondary text-sm">View All</NuxtLink>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ListingCard v-for="listing in latestListings" :key="listing._id" :listing="listing" />
        </div>
        <div v-if="!latestListings.length" class="text-center py-12 text-gray-400">
          Loading latest listings...
        </div>
      </div>
    </section>

    <!-- Top Sellers -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 py-20">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-3">Top Sellers</h2>
        <p class="text-gray-500 dark:text-gray-400">Most trusted and active sellers on the platform</p>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
        <div v-for="seller in topSellers" :key="seller.name" class="card p-6 text-center">
          <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-xl font-bold" :class="seller.gradient">
            {{ seller.name.charAt(0) }}
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white text-sm mb-1">{{ seller.name }}</h3>
          <div class="flex items-center justify-center gap-1 mb-1">
            <svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span class="text-sm font-medium text-gray-600 dark:text-gray-400">{{ seller.rating }}</span>
          </div>
          <p class="text-xs text-gray-500">{{ seller.sales }}+ sales</p>
          <span v-if="seller.verified" class="badge-blue text-xs mt-2">Verified</span>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-gradient-to-br from-gaming-dark to-primary-900 py-20">
      <div class="max-w-3xl mx-auto px-4 text-center">
        <h2 class="text-3xl sm:text-4xl font-bold text-white mb-6">Ready to Start Trading?</h2>
        <p class="text-lg text-gray-300 mb-10">Join thousands of gamers buying and selling accounts on GameVault.</p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <NuxtLink to="/auth/register" class="btn-primary text-lg !px-8 !py-4">Create Free Account</NuxtLink>
          <NuxtLink to="/marketplace" class="btn-secondary !border-white/20 !text-white hover:!bg-white/10 text-lg !px-8 !py-4">Browse Listings</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: "GameVault - #1 Game Account Marketplace",
  meta: [
    { name: "description", content: "Buy and sell game accounts securely on GameVault. The most trusted marketplace for gaming accounts with verified sellers and buyer protection." },
  ],
});

const listingsStore = useListingsStore();
const searchQuery = ref("");
const latestListings = ref<any[]>([]);

onMounted(async () => {
  listingsStore.fetchFeatured();

  // Fetch latest listings
  try {
    const { apiFetch } = useApi();
    const data = await apiFetch<any>("/listings?sort=newest&limit=8");
    latestListings.value = data.listings || [];
  } catch {}
});

const featuredListings = computed(() => listingsStore.featured);

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    navigateTo(`/marketplace?search=${encodeURIComponent(searchQuery.value)}`);
  }
};

const heroStats = [
  { value: "50K+", label: "Accounts Sold" },
  { value: "10K+", label: "Active Sellers" },
  { value: "99%", label: "Satisfaction" },
  { value: "24/7", label: "Support" },
];

const popularGames = [
  { name: "Valorant", icon: "V", count: 2340, gradient: "from-red-500 to-red-700" },
  { name: "League of Legends", icon: "L", count: 5120, gradient: "from-blue-500 to-blue-700" },
  { name: "CS2", icon: "C", count: 4210, gradient: "from-yellow-500 to-orange-600" },
  { name: "Fortnite", icon: "F", count: 3890, gradient: "from-purple-500 to-purple-700" },
  { name: "Genshin Impact", icon: "G", count: 1850, gradient: "from-cyan-500 to-teal-600" },
  { name: "Apex Legends", icon: "A", count: 1560, gradient: "from-red-600 to-red-800" },
  { name: "Roblox", icon: "R", count: 4800, gradient: "from-rose-500 to-pink-700" },
  { name: "GTA V Online", icon: "5", count: 3200, gradient: "from-green-500 to-emerald-700" },
  { name: "Minecraft", icon: "M", count: 2700, gradient: "from-lime-500 to-green-700" },
  { name: "Overwatch 2", icon: "O", count: 1400, gradient: "from-orange-400 to-orange-600" },
  { name: "Honkai Star Rail", icon: "H", count: 2100, gradient: "from-indigo-500 to-violet-700" },
  { name: "Call of Duty", icon: "W", count: 3100, gradient: "from-gray-600 to-gray-800" },
];

const steps = [
  { title: "Find Your Account", description: "Browse thousands of game accounts with detailed filters, screenshots, and verified seller ratings." },
  { title: "Secure Purchase", description: "Complete your purchase through our secure platform with buyer protection and escrow system." },
  { title: "Start Playing", description: "Receive your account details instantly and start playing your new game account right away." },
];

const trustIndicators = [
  { value: "50,000+", label: "Successful Trades" },
  { value: "256-bit", label: "SSL Encryption" },
  { value: "24/7", label: "Customer Support" },
  { value: "100%", label: "Buyer Protection" },
];

const topSellers = [
  { name: "ShadowTrader", rating: "4.9", sales: 580, verified: true, gradient: "from-red-500 to-orange-600" },
  { name: "NexusGaming", rating: "4.7", sales: 320, verified: true, gradient: "from-blue-500 to-indigo-600" },
  { name: "PhoenixSells", rating: "4.8", sales: 210, verified: true, gradient: "from-purple-500 to-pink-600" },
  { name: "CyberElite", rating: "4.5", sales: 275, verified: true, gradient: "from-cyan-500 to-teal-600" },
  { name: "VortexAccounts", rating: "4.6", sales: 145, verified: true, gradient: "from-green-500 to-emerald-600" },
];

const testimonials = [
  { name: "Alex R.", role: "Buyer - Valorant", text: "Found an amazing Radiant Valorant account with rare Champions skins at a great price. The seller delivered instantly and everything was exactly as described!" },
  { name: "Sarah M.", role: "Seller - League of Legends", text: "Sold my Challenger League account within 2 hours of listing. The platform makes it super easy to list and manage your accounts. Already made $500+!" },
  { name: "Mike T.", role: "Buyer - CS2", text: "The verification system gives me confidence. I've bought 3 CS2 accounts so far and every transaction was perfect. The escrow system is amazing." },
];
</script>
