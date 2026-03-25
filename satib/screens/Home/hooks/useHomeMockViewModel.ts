import { useLingui } from '@lingui/react';
import { useMemo } from 'react';

import type { HomeViewModel } from '../Home.types';
import { HomeSectionListMockBuilder } from './HomeSectionListMockBuilder';
const imgRealEstate = require('@/assets/images/values/image.png');
const imgTransport = require('@/assets/images/values/image-1.png');
const imgBuilding = require('@/assets/images/values/image-2.png');
const imgRecommendation = require('@/assets/images/interface.png');

export function useHomeMockViewModel(): HomeViewModel {
  const { i18n } = useLingui();

  return useMemo<HomeViewModel>(() => {
    const builder = new HomeSectionListMockBuilder(
      (message) => i18n._(message),
      {
        realEstate: imgRealEstate,
        transport: imgTransport,
        building: imgBuilding,
        recommendation: imgRecommendation,
      }
    );
    return builder.build();
  }, [i18n]);
}
