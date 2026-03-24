import { useCallback, useEffect, useRef } from 'react';
import { AppState, Linking } from 'react-native';

type BrowserFlowFailureReason = 'timeout' | 'open-failed';

type UseExternalBrowserFlowParams = {
  timeoutMs?: number;
  onReturn: () => void;
  onFailure: (reason: BrowserFlowFailureReason) => void;
};

export function useExternalBrowserFlow({
  timeoutMs = 90_000,
  onReturn,
  onFailure,
}: UseExternalBrowserFlowParams) {
  const waitingRef = useRef(false);
  const appStateRef = useRef(AppState.currentState);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (!timeoutRef.current) return;
    clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
  }, []);

  const stopWaiting = useCallback(() => {
    waitingRef.current = false;
    clearTimer();
  }, [clearTimer]);

  const startWaiting = useCallback(() => {
    waitingRef.current = true;
    clearTimer();
    timeoutRef.current = setTimeout(() => {
      if (!waitingRef.current) return;
      waitingRef.current = false;
      onFailure('timeout');
    }, timeoutMs);
  }, [clearTimer, onFailure, timeoutMs]);

  const failFlow = useCallback(() => {
    stopWaiting();
    onFailure('open-failed');
  }, [onFailure, stopWaiting]);

  const openExternalUrls = useCallback(async (urls: string[]): Promise<boolean> => {
    for (const url of urls) {
      try {
        const isSupported = await Linking.canOpenURL(url);
        if (!isSupported) continue;
        await Linking.openURL(url);
        return true;
      } catch {
        // Try next candidate URL.
      }
    }

    return false;
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      const wasBackground = appStateRef.current.match(/inactive|background/);
      appStateRef.current = nextState;

      if (!waitingRef.current) return;
      if (!wasBackground || nextState !== 'active') return;

      stopWaiting();
      onReturn();
    });

    return () => {
      stopWaiting();
      subscription.remove();
    };
  }, [onReturn, stopWaiting]);

  return {
    startWaiting,
    stopWaiting,
    failFlow,
    openExternalUrls,
  };
}
