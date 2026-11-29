import { io, type Socket } from 'socket.io-client';

function resolveSocketUrl(): string | undefined {
  if (import.meta.env.VITE_SOCKET_URL) return import.meta.env.VITE_SOCKET_URL;
  if (import.meta.env.VITE_API_URL) return import.meta.env.VITE_API_URL;
  if (typeof window !== 'undefined') {
    const isCapacitor =
      Boolean((window as any).Capacitor?.isNativePlatform?.()) ||
      window.location.protocol === 'capacitor:' ||
      (window.location.hostname === 'localhost' && window.location.port !== '5173');
    if (isCapacitor) {
      return 'https://gotogther.onrender.com';
    }
  }
  return undefined;
}

const SOCKET_URL = resolveSocketUrl();

let socket: Socket | null = null;

/**
 * Returns the shared Socket.IO client, creating it on first use. Reused across
 * every chat drawer instance so re-opening the drawer doesn't reconnect.
 */
export function getSocket(): Socket {
  if (!socket) {
    socket = io(SOCKET_URL, {
      autoConnect: true,
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 5,
    });
  }
  return socket;
}
