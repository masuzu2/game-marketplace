<template>
  <div class="h-[calc(100vh-200px)] flex">
    <!-- Conversations list -->
    <div :class="['w-full sm:w-80 border-r border-gray-200 dark:border-gray-700 flex flex-col', selectedUser ? 'hidden sm:flex' : 'flex']">
      <div class="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 class="font-bold text-gray-900 dark:text-white">Messages</h2>
      </div>
      <div class="flex-1 overflow-y-auto">
        <div v-if="messagesStore.loading" class="p-4 space-y-3">
          <div v-for="i in 5" :key="i" class="flex gap-3 animate-pulse">
            <div class="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700"></div>
            <div class="flex-1 space-y-2">
              <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
              <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
            </div>
          </div>
        </div>

        <div v-else-if="messagesStore.conversations.length">
          <button
            v-for="conv in messagesStore.conversations"
            :key="conv.conversationId"
            @click="selectConversation(conv)"
            :class="[
              'w-full flex items-center gap-3 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left',
              selectedUser?._id === conv.otherUser._id ? 'bg-primary-50 dark:bg-primary-900/20' : '',
            ]"
          >
            <UserAvatar :src="conv.otherUser.avatar" :name="conv.otherUser.username" size="md" />
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between">
                <span class="font-semibold text-gray-900 dark:text-white text-sm truncate">{{ conv.otherUser.username }}</span>
                <span class="text-xs text-gray-400">{{ formatTime(conv.lastMessage.createdAt) }}</span>
              </div>
              <p class="text-sm text-gray-500 truncate">{{ conv.lastMessage.text }}</p>
            </div>
            <span v-if="conv.unread > 0" class="w-5 h-5 bg-primary-600 text-white text-xs rounded-full flex items-center justify-center flex-shrink-0">
              {{ conv.unread }}
            </span>
          </button>
        </div>

        <div v-else class="p-8 text-center text-gray-400 text-sm">
          No conversations yet
        </div>
      </div>
    </div>

    <!-- Chat area -->
    <div :class="['flex-1 flex flex-col', selectedUser ? 'flex' : 'hidden sm:flex']">
      <template v-if="selectedUser">
        <!-- Back button (mobile) -->
        <button @click="selectedUser = null" class="sm:hidden p-3 border-b border-gray-200 dark:border-gray-700 text-sm text-primary-600">
          &larr; Back to conversations
        </button>
        <ChatBox
          :messages="messagesStore.currentMessages"
          :other-user="selectedUser"
          :current-user-id="authStore.user?._id || ''"
          :is-typing="isTyping"
          @send="handleSend"
          @typing="handleTyping"
          class="flex-1"
        />
      </template>
      <div v-else class="flex-1 flex items-center justify-center text-gray-400">
        Select a conversation to start chatting
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "dashboard", middleware: "auth" });
useHead({ title: "Messages - GameVault" });

const route = useRoute();
const authStore = useAuthStore();
const messagesStore = useMessagesStore();

const selectedUser = ref<any>(null);
const isTyping = ref(false);

onMounted(async () => {
  await messagesStore.fetchConversations();

  // Open conversation from query param
  if (route.query.user) {
    try {
      const { apiFetch } = useApi();
      const user = await apiFetch(`/users/${route.query.user}`);
      selectConversation({ otherUser: user });
    } catch {}
  }

  // Socket listeners
  if (import.meta.client) {
    const { connect, getSocket } = useSocket();
    const socket = connect();

    socket?.on("newMessage", (message: any) => {
      if (selectedUser.value?._id === message.senderId) {
        messagesStore.addMessage(message);
      }
      messagesStore.fetchConversations();
    });

    socket?.on("userTyping", (data: any) => {
      if (selectedUser.value?._id === data.senderId) {
        isTyping.value = true;
        setTimeout(() => (isTyping.value = false), 2000);
      }
    });
  }
});

const selectConversation = async (conv: any) => {
  selectedUser.value = conv.otherUser;
  await messagesStore.fetchMessages(conv.otherUser._id);
};

const handleSend = async (text: string) => {
  if (!selectedUser.value) return;
  const message = await messagesStore.sendMessage(selectedUser.value._id, text);

  // Send via socket
  if (import.meta.client) {
    const { getSocket } = useSocket();
    getSocket()?.emit("sendMessage", {
      ...message,
      receiverId: selectedUser.value._id,
    });
  }
};

const handleTyping = () => {
  if (import.meta.client && selectedUser.value) {
    const { getSocket } = useSocket();
    getSocket()?.emit("typing", {
      senderId: authStore.user?._id,
      receiverId: selectedUser.value._id,
    });
  }
};

const formatTime = (dateStr: string) => {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  if (diff < 86400000) return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  if (diff < 604800000) return date.toLocaleDateString([], { weekday: "short" });
  return date.toLocaleDateString([], { month: "short", day: "numeric" });
};
</script>
