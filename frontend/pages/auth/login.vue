<template>
  <div class="min-h-[80vh] flex items-center justify-center py-12 px-4">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <NuxtLink to="/" class="inline-flex items-center gap-2 mb-6">
          <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
            <span class="text-white font-bold text-xl">G</span>
          </div>
        </NuxtLink>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Welcome back</h1>
        <p class="text-gray-500 dark:text-gray-400 mt-2">Sign in to your GameVault account</p>
      </div>

      <div class="card p-8">
        <form @submit.prevent="handleLogin" class="space-y-5">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
            <input v-model="form.email" type="email" required class="input" placeholder="you@example.com" />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Password</label>
            <input v-model="form.password" type="password" required class="input" placeholder="Enter your password" minlength="6" />
          </div>

          <p v-if="error" class="text-sm text-red-600 bg-red-50 dark:bg-red-900/20 rounded-lg p-3">{{ error }}</p>

          <button type="submit" :disabled="authStore.loading" class="btn-primary w-full">
            <span v-if="authStore.loading">Signing in...</span>
            <span v-else>Sign In</span>
          </button>
        </form>

        <p class="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          Don't have an account?
          <NuxtLink to="/auth/register" class="text-primary-600 hover:text-primary-700 font-semibold">Sign Up</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "default" });

useHead({ title: "Login - GameVault" });

const authStore = useAuthStore();
const route = useRoute();
const uiStore = useUiStore();

const form = reactive({ email: "", password: "" });
const error = ref("");

const handleLogin = async () => {
  error.value = "";
  try {
    await authStore.login(form.email, form.password);
    uiStore.notify("success", "Welcome back!");
    const redirect = route.query.redirect as string;
    navigateTo(redirect || "/dashboard");
  } catch (err: any) {
    error.value = err?.data?.error || "Login failed. Please try again.";
  }
};
</script>
