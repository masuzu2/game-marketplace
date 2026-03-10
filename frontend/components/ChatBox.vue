<template>
  <div class="flex flex-col h-full">
    <!-- Header -->
    <div class="flex items-center gap-3 p-4 border-b border-gray-200 dark:border-gray-700">
      <UserAvatar :src="otherUser?.avatar" :name="otherUser?.username || ''" size="md" />
      <div>
        <h3 class="font-semibold text-gray-900 dark:text-white">{{ otherUser?.username }}</h3>
        <p v-if="isTyping" class="text-xs text-primary-500">typing...</p>
      </div>
    </div>

    <!-- Messages -->
    <div ref="messagesContainer" class="flex-1 overflow-y-auto p-4 space-y-3">
      <div
        v-for="msg in messages"
        :key="msg._id"
        :class="[
          'max-w-[75%] p-3 rounded-2xl text-sm',
          msg.senderId === currentUserId
            ? 'ml-auto bg-primary-600 text-white rounded-br-md'
            : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-md',
        ]"
      >
        <p>{{ msg.text }}</p>
        <p :class="[
          'text-xs mt-1',
          msg.senderId === currentUserId ? 'text-primary-200' : 'text-gray-400'
        ]">
          {{ formatTime(msg.createdAt) }}
        </p>
      </div>
    </div>

    <!-- Input -->
    <form @submit.prevent="handleSend" class="p-4 border-t border-gray-200 dark:border-gray-700">
      <div class="flex gap-2">
        <input
          v-model="newMessage"
          type="text"
          placeholder="Type a message..."
          class="input flex-1"
          maxlength="2000"
          @input="handleTyping"
        />
        <button type="submit" :disabled="!newMessage.trim()" class="btn-primary !px-4">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  messages: any[];
  otherUser: any;
  currentUserId: string;
  isTyping?: boolean;
}>();

const emit = defineEmits<{
  send: [text: string];
  typing: [];
}>();

const newMessage = ref("");
const messagesContainer = ref<HTMLElement>();

const handleSend = () => {
  if (!newMessage.value.trim()) return;
  emit("send", newMessage.value.trim());
  newMessage.value = "";
};

let typingTimeout: ReturnType<typeof setTimeout>;
const handleTyping = () => {
  clearTimeout(typingTimeout);
  emit("typing");
  typingTimeout = setTimeout(() => {}, 2000);
};

const formatTime = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

// Auto-scroll on new messages
watch(
  () => props.messages.length,
  () => {
    nextTick(() => {
      if (messagesContainer.value) {
        messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
      }
    });
  }
);
</script>
