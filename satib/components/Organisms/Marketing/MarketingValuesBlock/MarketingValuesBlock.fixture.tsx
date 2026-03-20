import React from 'react';

import { MarketingValuesBlock } from './MarketingValuesBlock';

export default {
  Default: () => (
    <MarketingValuesBlock
      title="Наши ценности"
      subtitle="Мы стремимся создать пространство, где каждый может легко и безопасно найти нужное предложение"
      items={[
        {
          title: 'Простота и удобство',
          description: 'Процесс размещения и поиска объявлений прост и интуитивно понятен',
        },
        {
          title: 'Безопасность',
          description: 'Высокий уровень защиты данных и инструменты для безопасных сделок',
        },
        {
          title: 'Доверие и честность',
          description: 'Прозрачность и доверительное сообщество — наш приоритет',
        },
      ]}
    />
  ),
  ManyItems: () => (
    <MarketingValuesBlock
      title="Наши ценности"
      subtitle="Проверка длинного списка"
      items={Array.from({ length: 7 }).map((_, i) => ({
        title: `Title ${i}`,
        description: `Desc ${i}`,
      }))}
    />
  ),
  LongText: () => (
    <MarketingValuesBlock
      title="Очень длинный заголовок, чтобы проверить переносы и центрирование"
      subtitle="Очень длинный подзаголовок, чтобы проверить переносы и поведение типографики"
      items={[
        {
          title: 'Очень длинный title карточки',
          description:
            'Очень длинное описание карточки, чтобы проверить переносы, lineHeight и отсутствие обрезки текста в несколько строк.',
        },
      ]}
    />
  ),
};

