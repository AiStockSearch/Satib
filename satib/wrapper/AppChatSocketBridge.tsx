import NetInfo, { type NetInfoState } from '@react-native-community/netinfo';
import { useQueryClient } from '@tanstack/react-query';
import React, { useEffect, useState } from 'react';

import { syncChatSocketFromAppState } from '@/api/chats/chatSocketService';
import { useAuth } from '@/navigation/auth/AuthContext';

function computeOnline(state: NetInfoState): boolean {
  if (state.isConnected !== true) return false;
  if (state.isInternetReachable === false) return false;
  return true;
}

/**
 * Единая точка жизненного цикла Socket.IO чата: сессия, NetInfo (offline → disconnect),
 * флаг `EXPO_PUBLIC_SATIB_CHAT_REALTIME`.
 */
export function AppChatSocketBridge(): null {
  const queryClient = useQueryClient();
  const { isSignedIn } = useAuth();
  const [networkOnline, setNetworkOnline] = useState(true);

  useEffect(() => {
    let alive = true;
    void NetInfo.fetch().then((s) => {
      if (alive) setNetworkOnline(computeOnline(s));
    });
    const unsubscribe = NetInfo.addEventListener((s) => {
      if (alive) setNetworkOnline(computeOnline(s));
    });
    return () => {
      alive = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    const enabled = String(process.env.EXPO_PUBLIC_SATIB_CHAT_REALTIME ?? '').trim() === '1';
    syncChatSocketFromAppState({
      queryClient,
      isSignedIn,
      networkOnline,
      enabled,
    });
  }, [queryClient, isSignedIn, networkOnline]);

  return null;
}
