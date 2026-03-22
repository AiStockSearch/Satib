/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { ScrollView } from 'react-native';

import { MarketingFeaturesBlock } from './MarketingFeaturesBlock';

const scroll = (child: React.ReactElement) => <ScrollView style={{ flex: 1 }}>{child}</ScrollView>;

export default {
  Default: () =>
    scroll(
      <MarketingFeaturesBlock
        title="Все, что нужно для удобной и эффективной работы"
        items={[
          {
            title: 'Интуитивный интерфейс',
            description: 'Удобный дизайн позволяет быстро находить и размещать объявления',
          },
          {
            title: 'Широкий ассортимент',
            description: 'Много категорий: от авто и недвижимости до услуг',
          },
          {
            title: 'Профессиональная поддержка',
            description: 'Команда поддержки готова помочь',
          },
        ]}
      />
    ),
  /** Только заголовок секции — список фич пустой. */
  EmptyItems: () =>
    scroll(<MarketingFeaturesBlock title="Пока нет пунктов" items={[]} />),
  SingleItem: () =>
    scroll(
      <MarketingFeaturesBlock
        title="Одна карточка"
        items={[
          {
            title: 'Единственная фича',
            description: 'Минимальный контент для проверки фона и типографики.',
          },
        ]}
      />
    ),
  ManyItems: () =>
    scroll(
      <MarketingFeaturesBlock
        title="Все, что нужно"
        items={Array.from({ length: 7 }).map((_, i) => ({
          title: `T${i}`,
          description: `D${i}`,
        }))}
      />
    ),
  LongText: () =>
    scroll(
      <MarketingFeaturesBlock
        title="Очень длинный заголовок, чтобы проверить переносы, выравнивание и устойчивость верстки"
        items={[
          {
            title: 'Очень длинный title карточки',
            description:
              'Очень длинное описание карточки, чтобы проверить переносы, lineHeight и поведение текста в несколько строк без обрезки.',
          },
        ]}
      />
    ),
  LongTextAllCards: () =>
    scroll(
      <MarketingFeaturesBlock
        title="Несколько карточек с длинным текстом"
        items={[
          {
            title: 'Первая карточка с очень длинным заголовком для переноса в центре изображения',
            description: 'Описание первой. '.repeat(8),
          },
          {
            title: 'Вторая карточка — другой длины заголовок и другой ритм строк',
            description: 'Описание второй. '.repeat(6) + 'Контакты: +998 71 120 55 00.',
          },
          {
            title: 'Третья',
            description: 'Коротко.',
          },
        ]}
      />
    ),
};

