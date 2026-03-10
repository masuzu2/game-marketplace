<template>
  <div class="min-h-[80vh] flex items-center justify-center py-12 px-4">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <NuxtLink to="/" class="inline-flex items-center gap-2 mb-6">
          <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
            <span class="text-white font-bold text-xl">G</span>
          </div>
        </NuxtLink>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Create Account</h1>
        <p class="text-gray-500 dark:text-gray-400 mt-2">Join the GameVault community</p>
      </div>

      <div class="card p-8">
        <form @submit.prevent="handleRegister" class="space-y-5">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Username</label>
            <input v-model="form.username" type="text" required class="input" placeholder="Choose a username" minlength="3" maxlength="30" pattern="[a-zA-Z0-9_]+" />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
            <input v-model="form.email" type="email" required class="input" placeholder="you@example.com" />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Password</label>
            <input v-model="form.password" type="password" required class="input" placeholder="Min 6 characters" minlength="6" />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Confirm Password</label>
            <input v-model="form.confirmPassword" type="password" required class="input" placeholder="Repeat password" />
          </div>

          <p v-if="error" class="text-sm text-red-600 bg-red-50 dark:bg-red-900/20 rounded-lg p-3">{{ error }}</p>

          <button type="submit" :disabled="authStore.loading" class="btn-primary w-full">
            <span v-if="authStore.loading">Creating account...</span>
            <span v-else>Create Account</span>
          </button>
        </form>

        <p class="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          Already have an account?
          <NuxtLink to="/auth/login" class="text-primary-600 hover:text-primary-700 font-semibold">Sign In</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "default" });

useHead({ title: "Register - GameVault" });

const authStore = useAuthStore();
const uiStore = useUiStore();

const form = reactive({ username: "", email: "", password: "", confirmPassword: "" });
const error = ref("");

const handleRegister = async () => {
  error.value = "";
  if (form.password !== form.confirmPassword) {
    error.value = "Passwords do not match";
    return;
  }
  try {
    await authStore.register(form.username, form.email, form.password);
    uiStore.notify("success", "Account created! Welcome to GameVault.");
    navigateTo("/dashboard");
  } catch (err: any) {
    error.value = err?.data?.error || "Registration failed. Please try again.";
  }
};
</script>
