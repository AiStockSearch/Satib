/* eslint-disable lingui/no-unlocalized-strings */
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
  MinimalShort: () => (
    <MarketingAboutBlock
      pill="О нас"
      title={'Короткий\nзаголовок'}
      description="Минимальный текст."
      ctaLabel="ОК"
      onPressCta={() => undefined}
    />
  ),
  HeavyMultiline: () => (
    <MarketingAboutBlock
      pill="Satib"
      title={'Строка 1\nСтрока 2\nСтрока 3'}
      description={
        'Абзац один. Проверка многострочного описания.\n\nАбзац два с переносом строки и длинным текстом для Cosmos.'
      }
      ctaLabel="Перейти в каталог объявлений и продолжить"
      onPressCta={() => undefined}
    />
  ),
};

