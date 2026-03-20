import React from 'react';

import { MarketingFeaturesBlock } from './MarketingFeaturesBlock';

export default {
  Default: () => (
    <MarketingFeaturesBlock
      title="Все, что нужно для удобной и эффективной работы"
      items={[
        { title: 'Интуитивный интерфейс', description: 'Удобный дизайн позволяет быстро находить и размещать объявления' },
        { title: 'Широкий ассортимент', description: 'Много категорий: от авто и недвижимости до услуг' },
        { title: 'Профессиональная поддержка', description: 'Команда поддержки готова помочь' },
      ]}
    />
  ),
  ManyItems: () => (
    <MarketingFeaturesBlock
      title="Все, что нужно"
      items={Array.from({ length: 7 }).map((_, i) => ({ title: `T${i}`, description: `D${i}` }))}
    />
  ),
  LongText: () => (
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
};

