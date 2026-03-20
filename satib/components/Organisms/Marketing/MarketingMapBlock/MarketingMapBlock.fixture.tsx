import React from 'react';

import { MarketingMapBlock } from './MarketingMapBlock';

export default {
  Default: () => <MarketingMapBlock caption="Ташкент • Узбекистан" />,
  LongText: () => (
    <MarketingMapBlock caption="Очень длинная подпись локации, чтобы проверить переносы и стабильность в ограниченной ширине" />
  ),
};

