import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as SecureStore from 'expo-secure-store';

import { i18n } from './i18nInstance';
import type { AppLocale } from './i18nInstance';
import { DEFAULT_LOCALE } from './i18nInstance';

// Expo SecureStore keys ограничены [a-zA-Z0-9._-]
const LOCALE_STORAGE_KEY = 'carelink.locale';

type LanguageContextValue = {
  locale: AppLocale;
  setLocale: (locale: AppLocale) => void;
  toggleLocale: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: React.PropsWithChildren) {
  const [locale, setLocaleState] = useState<AppLocale>(DEFAULT_LOCALE);

  useEffect(() => {
    let mounted = true;
    void (async () => {
      try {
        const stored = await SecureStore.getItemAsync(LOCALE_STORAGE_KEY);
        const next = stored as AppLocale | null;
        if (!mounted || !next) return;

        if (next === 'ru' || next === 'en' || next === 'uz' || next === 'kk' || next === 'tg') {
          setLocaleState(next);
          i18n.activate(next);
        }
      } catch {
        // ignore storage failures, keep DEFAULT_LOCALE
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const setLocale = useCallback((next: AppLocale) => {
    setLocaleState(next);
    i18n.activate(next);
    void SecureStore.setItemAsync(LOCALE_STORAGE_KEY, next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next = prev === 'ru' ? 'uz' : prev === 'uz' ? 'kk' : prev === 'kk' ? 'tg' : 'ru';
      i18n.activate(next);
      void SecureStore.setItemAsync(LOCALE_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
    }),
    [locale, setLocale, toggleLocale]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within <LanguageProvider />');
  return ctx;
}
