import React from 'react';

import { MarketingAboutBlock } from './MarketingAboutBlock';

export default {
  Default: () => (
    <MarketingAboutBlock
      pill="О компании"
      title={'Ваша надежная платформа\nдля размещения и поиска\nобъявлений!'}
      description="Satib — это место, где вы можете найти все, что вам нужно, и предложить свои товары и услуги другим."
      ctaLabel="К покупкам"
      onPressCta={() => undefined}
    />
  ),
  LongText: () => (
    <MarketingAboutBlock
      pill="Очень длинный заголовок плашки для проверки переноса"
      title="Очень длинный заголовок, чтобы проверить переносы, выравнивание и устойчивость верстки на маленьких экранах"
      description="Очень длинное описание, чтобы проверить переносы, lineHeight и поведение текста в несколько строк без обрезки."
      ctaLabel="Очень длинная CTA"
      onPressCta={() => undefined}
    />
  ),
};

