<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-8">Settings</h1>

    <form @submit.prevent="handleSave" class="space-y-6 max-w-xl">
      <div class="card p-6 space-y-6">
        <h2 class="text-lg font-semibold text-gray-900 dark:text-white">Profile</h2>

        <!-- Avatar -->
        <div class="flex items-center gap-4">
          <UserAvatar :src="authStore.user?.avatar" :name="authStore.user?.username || ''" size="xl" />
          <div>
            <input ref="avatarInput" type="file" accept="image/*" class="hidden" @change="handleAvatar" />
            <button type="button" @click="$refs.avatarInput.click()" class="btn-secondary text-sm">Change Avatar</button>
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Username</label>
          <input v-model="form.username" type="text" class="input" minlength="3" maxlength="30" />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Bio</label>
          <textarea v-model="form.bio" rows="3" maxlength="500" class="input resize-none" placeholder="Tell others about yourself..."></textarea>
        </div>
      </div>

      <p v-if="error" class="text-sm text-red-600">{{ error }}</p>

      <button type="submit" :disabled="saving" class="btn-primary">
        {{ saving ? 'Saving...' : 'Save Changes' }}
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "dashboard", middleware: "auth" });
useHead({ title: "Settings - GameVault" });

const authStore = useAuthStore();
const uiStore = useUiStore();
const saving = ref(false);
const error = ref("");
const avatarFile = ref<File | null>(null);

const form = reactive({
  username: authStore.user?.username || "",
  bio: authStore.user?.bio || "",
});

const handleAvatar = (e: Event) => {
  const input = e.target as HTMLInputElement;
  if (input.files?.[0]) avatarFile.value = input.files[0];
};

const handleSave = async () => {
  saving.value = true;
  error.value = "";
  try {
    const formData = new FormData();
    formData.append("username", form.username);
    formData.append("bio", form.bio);
    if (avatarFile.value) formData.append("avatar", avatarFile.value);

    const { apiFetch } = useApi();
    const user = await apiFetch("/users/me", { method: "PUT", body: formData });
    authStore.user = user;
    uiStore.notify("success", "Profile updated");
  } catch (err: any) {
    error.value = err?.data?.error || "Failed to update profile";
  } finally {
    saving.value = false;
  }
};
</script>
