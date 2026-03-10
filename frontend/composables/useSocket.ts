import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export const useSocket = () => {
  const config = useRuntimeConfig();
  const authStore = useAuthStore();

  const connect = () => {
    if (socket?.connected) return socket;

    socket = io(config.public.wsBase, {
      autoConnect: true,
    });

    socket.on("connect", () => {
      if (authStore.user?._id) {
        socket!.emit("register", authStore.user._id);
      }
    });

    return socket;
  };

  const disconnect = () => {
    if (socket) {
      socket.disconnect();
      socket = null;
    }
  };

  const getSocket = () => socket;

  return { connect, disconnect, getSocket };
};
