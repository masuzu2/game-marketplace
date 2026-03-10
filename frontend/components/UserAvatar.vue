<template>
  <div
    :class="[sizeClasses, 'rounded-full overflow-hidden bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center flex-shrink-0']"
  >
    <img v-if="src" :src="avatarUrl" :alt="name" class="w-full h-full object-cover" @error="imgError = true" />
    <span v-else :class="textClasses" class="text-white font-semibold uppercase">
      {{ name?.charAt(0) || '?' }}
    </span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  src?: string;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}>();

const config = useRuntimeConfig();
const imgError = ref(false);

const avatarUrl = computed(() => {
  if (!props.src || imgError.value) return '';
  if (props.src.startsWith('http')) return props.src;
  return `${config.public.apiBase.replace('/api', '')}${props.src}`;
});

const sizeClasses = computed(() => {
  const map: Record<string, string> = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
  };
  return map[props.size || 'md'];
});

const textClasses = computed(() => {
  const map: Record<string, string> = {
    xs: 'text-xs',
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-lg',
    xl: 'text-2xl',
  };
  return map[props.size || 'md'];
});
</script>
