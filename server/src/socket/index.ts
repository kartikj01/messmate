import { Server as SocketIOServer } from 'socket.io';
import { Server as HttpServer } from 'http';
import { env } from '../config/env';
import { SOCKET_EVENTS } from '../constants';

export const initializeSocket = (httpServer: HttpServer): SocketIOServer => {
  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: env.CLIENT_URL,
      methods: ['GET', 'POST'],
      credentials: true,
    },
  });

  io.on(SOCKET_EVENTS.CONNECTION, (socket) => {
    console.log(`🔌 Client connected: ${socket.id}`);

    socket.on(SOCKET_EVENTS.DISCONNECT, () => {
      console.log(`🔌 Client disconnected: ${socket.id}`);
    });
  });

  return io;
};
