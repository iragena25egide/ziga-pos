import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export const getSocket = (): Socket => {
  if (!socket) {
    let baseUrl = process.env.NEXT_PUBLIC_SOCKET_URL || process.env.NEXT_PUBLIC_API_URL || "https://api.zigga.io";
    
    // Normalize: remove trailing slash and '/api'
    baseUrl = baseUrl.replace(/\/api\/?$/, "").replace(/\/$/, "");

    socket = io(baseUrl, {
      transports: ["websocket", "polling"],
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 2000,
    });

    socket.on("connect", () => {
    });

    socket.on("disconnect", (reason) => {
    });

    socket.on("connect_error", (err) => {
    });
  }

  return socket;
};
