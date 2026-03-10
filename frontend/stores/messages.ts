import { defineStore } from "pinia";

interface Message {
  _id: string;
  senderId: string;
  receiverId: string;
  text: string;
  read: boolean;
  conversationId: string;
  createdAt: string;
}

interface Conversation {
  conversationId: string;
  lastMessage: Message;
  unread: number;
  otherUser: {
    _id: string;
    username: string;
    avatar: string;
    isVerified: boolean;
  };
}

export const useMessagesStore = defineStore("messages", {
  state: () => ({
    conversations: [] as Conversation[],
    currentMessages: [] as Message[],
    loading: false,
    unreadCount: 0,
  }),

  actions: {
    async fetchConversations() {
      this.loading = true;
      try {
        const { apiFetch } = useApi();
        this.conversations = await apiFetch<Conversation[]>("/messages/conversations");
        this.unreadCount = this.conversations.reduce((sum, c) => sum + c.unread, 0);
      } finally {
        this.loading = false;
      }
    },

    async fetchMessages(userId: string) {
      this.loading = true;
      try {
        const { apiFetch } = useApi();
        this.currentMessages = await apiFetch<Message[]>(`/messages/${userId}`);
      } finally {
        this.loading = false;
      }
    },

    async sendMessage(receiverId: string, text: string) {
      const { apiFetch } = useApi();
      const message = await apiFetch<Message>("/messages", {
        method: "POST",
        body: { receiverId, text },
      });
      this.currentMessages.push(message);
      return message;
    },

    addMessage(message: Message) {
      this.currentMessages.push(message);
      this.unreadCount++;
    },
  },
});
