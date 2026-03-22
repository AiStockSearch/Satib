/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { ScrollView } from 'react-native';

import { MarketingValuesBlock } from './MarketingValuesBlock';

const wrap = (node: React.ReactElement) => <ScrollView style={{ flex: 1 }}>{node}</ScrollView>;

export default {
  Default: () =>
    wrap(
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
  EmptyItems: () =>
    wrap(
      <MarketingValuesBlock
        title="Наши ценности"
        subtitle="Пустой список — проверка IllustratedEmptyState"
        items={[]}
        testID="cosmos-values-empty"
      />
    ),
  EmptyCustomCopy: () =>
    wrap(
      <MarketingValuesBlock
        title="Секция"
        subtitle="Кастомные тексты пустого состояния"
        items={[]}
        testID="cosmos-values-empty-custom"
        emptyStateTitle="Нет карточек"
        emptyStateSubtitle="Подставьте свои строки из Connected-слоя или оставьте дефолт из компонента."
      />
    ),
  SingleItem: () =>
    wrap(
      <MarketingValuesBlock
        title="Одна карточка"
        subtitle="Минимальный набор"
        items={[
          {
            title: 'Единственная ценность',
            description: 'Короткое описание.',
          },
        ]}
      />
    ),
  LongSectionHeader: () =>
    wrap(
      <MarketingValuesBlock
        title="Очень длинный заголовок секции ценностей, который должен переноситься на несколько строк без выхода за пределы экрана и без визуальных артефактов"
        subtitle="Очень длинный подзаголовок секции: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
        items={[
          { title: 'A', description: 'Коротко' },
          { title: 'B', description: 'Коротко' },
        ]}
      />
    ),
  ManyItems: () =>
    wrap(
      <MarketingValuesBlock
        title="Наши ценности"
        subtitle="Проверка длинного списка"
        items={Array.from({ length: 7 }).map((_, i) => ({
          title: `Title ${i}`,
          description: `Desc ${i}`,
        }))}
      />
    ),
  LongText: () =>
    wrap(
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
  LongCardFields: () =>
    wrap(
      <MarketingValuesBlock
        title="Длинные поля карточки"
        subtitle="Две карточки с максимально длинным текстом"
        items={[
          {
            title:
              'Заголовок карточки номер один: очень длинная строка для проверки переносов и выравнивания внутри цветного блока',
            description:
              'Описание номер один. '.repeat(12) +
              'Проверяем многострочный текст, opacity и отступы снизу у абсолютно позиционированного контента.',
          },
          {
            title:
              'Заголовок карточки номер два с другим набором слов для визуальной регрессии в Cosmos',
            description:
              'Описание номер два. '.repeat(10) +
              'Дополнительные символы: +998 (71) 120-55-00, support@example.com, https://example.com/path?query=1',
          },
        ]}
      />
    ),
};

