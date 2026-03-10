<template>
  <div class="max-w-3xl mx-auto px-4 sm:px-6 py-8">
    <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">Sell Your Account</h1>
    <p class="text-gray-500 dark:text-gray-400 mb-8">List your game account and reach thousands of buyers</p>

    <form @submit.prevent="handleSubmit" class="space-y-6">
      <div class="card p-6 space-y-6">
        <h2 class="text-lg font-semibold text-gray-900 dark:text-white">Account Details</h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Game *</label>
            <select v-model="form.game" required class="input">
              <option value="">Select a game</option>
              <option v-for="game in gameOptions" :key="game" :value="game">{{ game }}</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Price ($) *</label>
            <input v-model="form.price" type="number" required min="0.01" step="0.01" class="input" placeholder="0.00" />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Title *</label>
          <input v-model="form.title" type="text" required maxlength="120" class="input" placeholder="e.g. Radiant Valorant Account with 50+ Skins" />
          <p class="text-xs text-gray-400 mt-1">{{ form.title.length }}/120 characters</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Rank</label>
            <input v-model="form.rank" type="text" class="input" placeholder="e.g. Diamond, Immortal" />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Level</label>
            <input v-model="form.level" type="number" min="1" class="input" placeholder="Account level" />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description *</label>
          <textarea v-model="form.description" required maxlength="5000" rows="6" class="input resize-none" placeholder="Describe your account in detail - what makes it special?"></textarea>
          <p class="text-xs text-gray-400 mt-1">{{ form.description.length }}/5000 characters</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Skins / Items</label>
          <div class="flex gap-2 mb-2">
            <input v-model="skinInput" type="text" class="input flex-1" placeholder="Add skin or item name" @keydown.enter.prevent="addSkin" />
            <button type="button" @click="addSkin" class="btn-secondary !py-2">Add</button>
          </div>
          <div class="flex flex-wrap gap-2">
            <span v-for="(skin, i) in form.skins" :key="i" class="badge-blue flex items-center gap-1">
              {{ skin }}
              <button type="button" @click="form.skins.splice(i, 1)" class="hover:text-red-500">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </span>
          </div>
        </div>
      </div>

      <!-- Images -->
      <div class="card p-6">
        <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Screenshots</h2>
        <div class="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center">
          <input ref="fileInput" type="file" accept="image/jpeg,image/png,image/webp" multiple class="hidden" @change="handleFiles" />
          <button type="button" @click="$refs.fileInput.click()" class="btn-secondary">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            Upload Screenshots
          </button>
          <p class="text-sm text-gray-400 mt-2">Max 6 images, 5MB each (JPEG, PNG, WebP)</p>
        </div>

        <!-- Preview -->
        <div v-if="previews.length" class="grid grid-cols-3 gap-3 mt-4">
          <div v-for="(preview, i) in previews" :key="i" class="relative aspect-video rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
            <img :src="preview" class="w-full h-full object-cover" />
            <button type="button" @click="removeImage(i)" class="absolute top-2 right-2 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center text-xs hover:bg-red-600">
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        </div>
      </div>

      <p v-if="error" class="text-sm text-red-600 bg-red-50 dark:bg-red-900/20 rounded-lg p-3">{{ error }}</p>

      <button type="submit" :disabled="submitting" class="btn-primary w-full text-lg">
        {{ submitting ? 'Creating Listing...' : 'Create Listing' }}
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "default", middleware: "auth" });

useHead({ title: "Sell Account - GameVault" });

const uiStore = useUiStore();
const submitting = ref(false);
const error = ref("");
const skinInput = ref("");
const fileInput = ref<HTMLInputElement>();
const previews = ref<string[]>([]);
const files = ref<File[]>([]);

const form = reactive({
  game: "",
  title: "",
  rank: "",
  level: "",
  price: "",
  description: "",
  skins: [] as string[],
});

const gameOptions = [
  "Valorant", "League of Legends", "CS2", "Fortnite", "Genshin Impact",
  "Apex Legends", "Overwatch 2", "Roblox", "Minecraft", "GTA V Online",
  "Call of Duty", "PUBG", "Dota 2", "Rocket League", "EA FC 25",
  "Mobile Legends", "Honkai Star Rail", "Clash of Clans", "Clash Royale",
  "Diablo 4", "World of Warcraft", "Final Fantasy XIV", "Destiny 2",
  "Rainbow Six Siege", "Dead by Daylight", "Brawl Stars", "Free Fire",
  "Naraka Bladepoint", "Lost Ark", "Path of Exile",
];

const addSkin = () => {
  const val = skinInput.value.trim();
  if (val && !form.skins.includes(val)) {
    form.skins.push(val);
    skinInput.value = "";
  }
};

const handleFiles = (e: Event) => {
  const input = e.target as HTMLInputElement;
  if (!input.files) return;

  const newFiles = Array.from(input.files);
  const remaining = 6 - files.value.length;

  for (const file of newFiles.slice(0, remaining)) {
    if (file.size > 5 * 1024 * 1024) {
      uiStore.notify("error", `${file.name} exceeds 5MB limit`);
      continue;
    }
    files.value.push(file);
    const reader = new FileReader();
    reader.onload = (e) => previews.value.push(e.target?.result as string);
    reader.readAsDataURL(file);
  }
};

const removeImage = (index: number) => {
  files.value.splice(index, 1);
  previews.value.splice(index, 1);
};

const handleSubmit = async () => {
  error.value = "";
  if (!form.game || !form.title || !form.price || !form.description) {
    error.value = "Please fill in all required fields";
    return;
  }

  submitting.value = true;
  try {
    const formData = new FormData();
    formData.append("game", form.game);
    formData.append("title", form.title);
    formData.append("price", form.price);
    formData.append("description", form.description);
    if (form.rank) formData.append("rank", form.rank);
    if (form.level) formData.append("level", form.level);
    if (form.skins.length) formData.append("skins", JSON.stringify(form.skins));
    for (const file of files.value) {
      formData.append("images", file);
    }

    const { apiFetch } = useApi();
    const listing = await apiFetch("/listings", {
      method: "POST",
      body: formData,
    });

    uiStore.notify("success", "Listing created! It will be reviewed shortly.");
    navigateTo("/dashboard/listings");
  } catch (err: any) {
    error.value = err?.data?.error || "Failed to create listing";
  } finally {
    submitting.value = false;
  }
};
</script>
