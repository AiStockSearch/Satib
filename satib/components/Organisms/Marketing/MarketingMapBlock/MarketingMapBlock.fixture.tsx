/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { MarketingMapBlock } from './MarketingMapBlock';

export default {
  Default: () => <MarketingMapBlock caption="Москва • Россия" />,
  CustomBubble: () => (
    <MarketingMapBlock caption="Москва • Россия" markerLabel="от 1 200 000 ₽" />
  ),
  ShortCaption: () => <MarketingMapBlock caption="Москва" />,
  EmptyCaption: () => <MarketingMapBlock caption="" />,
  LongText: () => (
    <MarketingMapBlock caption="Очень длинная подпись локации, чтобы проверить переносы и стабильность в ограниченной ширине" />
  ),
  LongTextMultiline: () => (
    <MarketingMapBlock caption="Москва, Россия • Центральный офис • Пример длинной подписи под картой" />
  ),
  YandexPreview: () => (
    <MarketingMapBlock
      caption="Москва • Россия"
      testID="cosmos-marketing-map-yandex"
      useYandexMap
      latitude={55.755826}
      longitude={37.6172968}
    />
  ),
};

