import { useLingui } from '@lingui/react';

import {
  normalizeSatibApiLocale,
  normalizeSatibApiMarket,
  SATIB_API_VERSION_BY_ID,
  SATIB_API_VERSION_TREE,
} from '@/api/config';
import { useMarket } from '@/core/react/contexts/MarketContext';

export type HomeRuntimeSettings = {
  market: string;
  locale: string;
  versionTree: string;
  versionById: number;
};

export function useHomeRuntimeSettings(): HomeRuntimeSettings {
  const { i18n } = useLingui();
  const { market } = useMarket();

  return {
    market: normalizeSatibApiMarket(market),
    locale: normalizeSatibApiLocale(i18n.locale),
    versionTree: SATIB_API_VERSION_TREE,
    versionById: SATIB_API_VERSION_BY_ID,
  };
}

