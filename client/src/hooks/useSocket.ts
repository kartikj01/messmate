import { useContext, useEffect } from 'react';
import { SocketContext } from '@/context/SocketContext';

export const useSocket = (event?: string, handler?: (data: any) => void) => {
  const { socket, isConnected } = useContext(SocketContext);

  useEffect(() => {
    if (!socket || !event || !handler) return;

    socket.on(event, handler);
    return () => {
      socket.off(event, handler);
    };
  }, [socket, event, handler]);

  return { socket, isConnected };
};
