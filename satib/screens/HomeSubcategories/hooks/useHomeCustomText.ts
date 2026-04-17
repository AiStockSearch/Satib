import React from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { buildHomeSubcategoriesSortChoiceOptions } from '@/components/Feature/sort';

import type { HomeCustomText } from '../HomeSubcategories.types';

export function useHomeCustomText(): HomeCustomText {
  const { i18n } = useLingui();

  return React.useMemo(
    () => ({
      headerCopy: {
        searchTitle: i18n._(t`Поиск`),
        searchPlaceholder: i18n._(t`Поиск...`),
      },
      screenCopy: {
        initialLoadingTitle: i18n._(t`Загрузка...`),
        initialLoadingSubtitle: i18n._(
          t`Не надо печалиться, мы уже работаем над этим делом и готовим списки для отображения`
        ),
        emptyTitle: i18n._(t`Добавьте объявление`),
        emptySubtitle: i18n._(t`Новые объявления появятся позже в этом разделе после модерации и утверждения`),
        emptyBackLabel: i18n._(t`Назад`),
        recommendationsEmptyText: i18n._(t`Пока нет объявлений в этой категории`),
        recommendationsEmptyDescription: i18n._(
          t`Попробуйте изменить фильтры или вернитесь позже — новые объявления появятся после модерации.`
        ),
      },
      subcategoriesToolbarCopy: {
        sort: i18n._(t`Сортировать`),
        filters: i18n._(t`Фильтры`),
      },
      vmCopy: {
        title: i18n._(t`Главная`),
        subtitle: i18n._(t`Подборки по категориям и рекомендации`),
        accordionTitle: i18n._(t`Популярные предложения`),
        featuredTitle: i18n._(t`Для вас`),
        recommendationsTitle: i18n._(t`Рекомендации для вас`),
      },
      adsCopy: {
        fallbackTitle: i18n._(t`Объявление`),
        urgentBadge: i18n._(t`Срочноe`),
        highlightedBadge: i18n._(t`Топ`),
        negotiablePriceLabel: i18n._(t`Договорная`),
        exchangePriceLabel: i18n._(t`Обмен`),
        freePriceLabel: i18n._(t`Бесплатно`),
      },
      favoritesChrome: {
        addFavoriteAccessibilityLabel: i18n._(t`Добавить в избранное`),
        removeFavoriteAccessibilityLabel: i18n._(t`Убрать из избранного`),
      },
      pushPromptCopy: {
        fallbackTitle: i18n._(t`Новое уведомление`),
        fallbackDescription: i18n._(t`Откройте список уведомлений, чтобы увидеть детали.`),
        loadingTitle: i18n._(t`Загрузка…`),
        loadingDescription: i18n._(t`Получаем текст уведомления…`),
        primaryGoToFeed: i18n._(t`Перейти в ленту`),
        secondaryLabel: i18n._(t`Закрыть`),
      },
      pushPromptA11yCopy: {
        prevNotificationLabel: i18n._(t`Предыдущее уведомление`),
        nextNotificationLabel: i18n._(t`Следующее уведомление`),
      },
      sortModalOptions: buildHomeSubcategoriesSortChoiceOptions({
        dateDesc: i18n._(t`Сначала новые`),
        dateAsc: i18n._(t`Сначала старые`),
        priceAsc: i18n._(t`Сначала дешёвые`),
        priceDesc: i18n._(t`Сначала дорогие`),
        popular: i18n._(t`Популярные`),
        reset: i18n._(t`Сбросить`),
      }),
    }),
    [i18n, i18n.locale]
  );
}

