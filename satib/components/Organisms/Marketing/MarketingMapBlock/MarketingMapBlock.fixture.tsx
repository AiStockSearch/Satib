/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { MarketingMapBlock } from './MarketingMapBlock';

export default {
  Default: () => <MarketingMapBlock caption="Ташкент • Узбекистан" />,
  ShortCaption: () => <MarketingMapBlock caption="Ташкент" />,
  EmptyCaption: () => <MarketingMapBlock caption="" />,
  LongText: () => (
    <MarketingMapBlock caption="Очень длинная подпись локации, чтобы проверить переносы и стабильность в ограниченной ширине" />
  ),
  LongTextMultiline: () => (
    <MarketingMapBlock caption="Ташкент, Узбекистан • Центральный офис • Проспект Мустакиллик, д. 00 — строка для проверки переносов под картой" />
  ),
};

