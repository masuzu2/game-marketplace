export const useApi = () => {
  const config = useRuntimeConfig();
  const authStore = useAuthStore();

  const baseURL = config.public.apiBase;

  const apiFetch = async <T = any>(
    endpoint: string,
    options: Record<string, any> = {}
  ): Promise<T> => {
    const headers: Record<string, string> = {
      ...(options.headers || {}),
    };

    if (authStore.token) {
      headers.Authorization = `Bearer ${authStore.token}`;
    }

    // Don't set Content-Type for FormData
    if (!(options.body instanceof FormData)) {
      headers["Content-Type"] = "application/json";
    }

    const response = await $fetch<T>(`${baseURL}${endpoint}`, {
      ...options,
      headers,
    });

    return response;
  };

  return { apiFetch, baseURL };
};
