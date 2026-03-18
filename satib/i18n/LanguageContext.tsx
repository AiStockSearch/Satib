import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { i18n } from './i18nInstance';
import type { AppLocale } from './i18nInstance';
import { DEFAULT_LOCALE } from './i18nInstance';

type LanguageContextValue = {
  locale: AppLocale;
  setLocale: (locale: AppLocale) => void;
  toggleLocale: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: React.PropsWithChildren) {
  const [locale, setLocaleState] = useState<AppLocale>(DEFAULT_LOCALE);

  const setLocale = useCallback((next: AppLocale) => {
    setLocaleState(next);
    i18n.activate(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next = prev === 'ru' ? 'en' : 'ru';
      i18n.activate(next);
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
