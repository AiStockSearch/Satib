import React, { createContext, useCallback, useMemo, useState } from 'react';

export type AppMarket = 'UZ' | 'KZ';

export const DEFAULT_MARKET: AppMarket = 'UZ';

type MarketContextValue = {
  market: AppMarket;
  setMarket: (market: AppMarket) => void;
};

const MarketContext = createContext<MarketContextValue | null>(null);

export function MarketProvider({ children }: { children: React.ReactNode }) {
  const [market, setMarketState] = useState<AppMarket>(DEFAULT_MARKET);

  const setMarket = useCallback((next: AppMarket) => {
    setMarketState(next);
  }, []);

  const value = useMemo<MarketContextValue>(() => ({ market, setMarket }), [market, setMarket]);

  return <MarketContext.Provider value={value}>{children}</MarketContext.Provider>;
}

export function useMarket(): MarketContextValue {
  const ctx = React.useContext(MarketContext);
  if (!ctx) throw new Error('MarketProvider is missing');
  return ctx;
}

